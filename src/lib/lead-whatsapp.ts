import { after } from "next/server";
import type { db } from "@/lib/db/client";
import { leadWhatsApp } from "@/lib/db/schema";
import { enquirySchema } from "@/lib/enquiry";
import { normalizeInternationalPhone } from "@/lib/abroad-enquiry-validation";

export function leadWhatsAppPhone(phone: string): string | null {
  const domestic = enquirySchema.shape.phone.safeParse(phone.replace(/\./g, ""));
  return domestic.success ? `+91${domestic.data}` : normalizeInternationalPhone(phone);
}

export async function queueLeadWhatsApp(tx: Pick<typeof db, "insert">, lead: {
  source: "callback" | "free-course" | "international" | "placement" | "job" | "centre";
  sourceId: number;
  phone: string;
  name: string;
  course: string;
}) {
  // Every completed form is queued: each form states that NIFS may contact the person on WhatsApp.
  const phone = leadWhatsAppPhone(lead.phone);
  if (!phone) return;
  await tx.insert(leadWhatsApp).values({
    source: lead.source, sourceId: lead.sourceId, phone,
    name: lead.name.slice(0, 100), course: lead.course.slice(0, 200),
  }).onConflictDoNothing();
}

export function wakeVachas() {
  const url = process.env.NIFS_VACHAS_LEAD_WAKE_URL;
  const secret = process.env.NIFS_WHATSAPP_BRIDGE_SECRET;
  if (!url || !secret) return;
  after(async () => {
    try {
      const response = await fetch(url, {
        method: "POST", headers: { Authorization: `Bearer ${secret}` },
        redirect: "error", signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) throw new Error("Wake-up rejected");
    } catch {
      console.warn("[NIFS WhatsApp] Immediate wake-up failed; scheduled processing will check the queue");
    }
  });
}
