import { createHash, timingSafeEqual } from "node:crypto";
import { and, asc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { leadWhatsApp } from "@/lib/db/schema";

const changeSchema = z.discriminatedUnion("action", [
  z.object({ id: z.number().int().positive(), action: z.literal("claim") }),
  z.object({ id: z.number().int().positive(), action: z.literal("skip") }),
  z.object({ id: z.number().int().positive(), action: z.literal("sent"), messageId: z.string().min(1).max(500) }),
]);

function authorized(request: Request) {
  const secret = process.env.NIFS_WHATSAPP_BRIDGE_SECRET;
  if (!secret) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(
    digest(request.headers.get("authorization") ?? ""),
    digest(`Bearer ${secret}`),
  );
}

const pending = eq(leadWhatsApp.state, "pending");

export async function GET(request: Request) {
  if (!authorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const leads = await db
    .select({
      id: leadWhatsApp.id, phone: leadWhatsApp.phone, name: leadWhatsApp.name, course: leadWhatsApp.course,
      optedInAt: leadWhatsApp.optedInAt, source: leadWhatsApp.source, sourceId: leadWhatsApp.sourceId,
    })
    .from(leadWhatsApp)
    .where(pending)
    .orderBy(asc(leadWhatsApp.optedInAt), asc(leadWhatsApp.id))
    .limit(10);
  return Response.json({ leads }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!authorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = changeSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
  const action = parsed.data;
  const byId = eq(leadWhatsApp.id, action.id);
  const eligible = and(byId, pending);

  if (action.action === "claim") {
    const claimed = await db.transaction(async (tx) => {
      const [lead] = await tx.select({ phone: leadWhatsApp.phone }).from(leadWhatsApp).where(eligible);
      if (!lead) return false;

      // Serialise claims for the same number, including two separate form submissions.
      await tx.execute(sql`select pg_advisory_xact_lock(192058115, hashtext(${lead.phone}))`);
      const [recent] = await tx.select({ id: leadWhatsApp.id }).from(leadWhatsApp).where(and(
        eq(leadWhatsApp.phone, lead.phone),
        sql`${leadWhatsApp.attemptedAt} >= now() - interval '24 hours'`,
      )).limit(1);

      if (recent) {
        await tx.update(leadWhatsApp).set({ state: "skipped" }).where(eligible);
        return false;
      }

      // A lost response after this point could hide a Meta send. Leave it for review.
      const rows = await tx.update(leadWhatsApp)
        .set({ state: "uncertain", attemptedAt: sql`now()` })
        .where(eligible)
        .returning({ id: leadWhatsApp.id });
      return rows.length === 1;
    });
    return Response.json({ claimed });
  }

  if (action.action === "skip") {
    await db.update(leadWhatsApp).set({ state: "skipped" }).where(eligible);
  } else {
    const rows = await db.update(leadWhatsApp)
      .set({ state: "sent", messageId: action.messageId })
      .where(and(byId, eq(leadWhatsApp.state, "uncertain")))
      .returning({ id: leadWhatsApp.id });
    if (!rows.length) return Response.json({ error: "Enquiry has no active send" }, { status: 409 });
  }
  return Response.json({ ok: true });
}
