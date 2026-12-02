import { sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { abroadEnquiries } from "@/lib/db/schema";
import { getRequestLocation } from "@/lib/geo";
import { queueLeadWhatsApp, wakeVachas } from "@/lib/lead-whatsapp";
import { isAbroadCountryCode, isTestEnquiryEmail, normalizeInternationalPhone } from "@/lib/abroad-enquiry-validation";

const ALLOWED_ABROAD_COURSES = [
  "Diploma - Advance Diploma in Industrial Safety",
  "B.Sc. - Honors (Fire and Industrial Safety)",
] as const;

const abroadEnquirySchema = z.object({
  website: z.literal("").optional(),
  whatsappOptIn: z.boolean().optional(),
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters)")
    .max(100, "Keep your name under 100 characters"),
  contactNo: z
    .string()
    .trim()
    .min(7, "Enter a valid international contact number")
    .max(35, "Contact number is too long")
    .refine((value) => normalizeInternationalPhone(value) !== null, "Enter your phone with the international country code"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(200, "Email is too long")
    .pipe(z.email("Enter a valid email address"))
    .refine((email) => !isTestEnquiryEmail(email), "Enter your personal or work email address"),
  country: z
    .string()
    .trim()
    .refine(isAbroadCountryCode, "Select your current country of residence outside India"),
  state: z
    .string()
    .trim()
    .max(100, "Keep state name under 100 characters")
    .default(""),
  city: z
    .string()
    .trim()
    .max(100, "Keep city name under 100 characters")
    .optional(),
  course: z.enum(ALLOWED_ABROAD_COURSES, {
    error: "Select one of the two sanctioned courses",
  }),
});

// Acharya Nagarjuna University's listing on the Study in India portal (checked live 2026-12-02).
const SII_PORTAL_URL =
  "https://studyinindia.gov.in/CourseSearchResult?courseType=&courseName=&stateid=&instituteName=Acharya-Nagarjuna-University";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as unknown;
  const parsed = abroadEnquirySchema.safeParse(body);

  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Invalid submission data";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const { name, contactNo, email, country, state, city, course } = parsed.data;
  const edgeGeo = getRequestLocation(request);
  const locationCombined = [city, state, country].filter(Boolean).join(", ");

  const save = () => db.transaction(async (tx) => {
    const [lead] = await tx.insert(abroadEnquiries).values({
      name,
      phone: contactNo,
      email,
      country,
      state,
      city: city || edgeGeo.city || "",
      location: locationCombined,
      course,
    }).returning({ id: abroadEnquiries.id });
    await queueLeadWhatsApp(tx, {
      source: "international", sourceId: lead.id, phone: contactNo, name, course,
    });
  });

  try {
    await save();
  } catch (err: unknown) {
    try {
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS nifs.abroad_enquiries (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          phone VARCHAR(35) NOT NULL,
          email TEXT NOT NULL,
          country TEXT NOT NULL DEFAULT '',
          state TEXT NOT NULL DEFAULT '',
          city TEXT DEFAULT '',
          location TEXT DEFAULT '',
          course TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `);

      await db.execute(sql`
        ALTER TABLE nifs.abroad_enquiries ADD COLUMN IF NOT EXISTS country TEXT DEFAULT '';
        ALTER TABLE nifs.abroad_enquiries ADD COLUMN IF NOT EXISTS state TEXT DEFAULT '';
        ALTER TABLE nifs.abroad_enquiries ADD COLUMN IF NOT EXISTS city TEXT DEFAULT '';
        ALTER TABLE nifs.abroad_enquiries ADD COLUMN IF NOT EXISTS location TEXT DEFAULT '';
      `);

      await save();
    } catch (fallbackErr) {
      console.error("[abroad-enquiry] Failed to persist to database:", fallbackErr || err);
      return NextResponse.json(
        { error: "We couldn’t save your enquiry. Please try again in a moment." },
        { status: 503 },
      );
    }
  }

  wakeVachas();
  return NextResponse.json({
    ok: true,
    redirectUrl: SII_PORTAL_URL,
  });
}

