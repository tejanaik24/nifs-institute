import { createHash, timingSafeEqual } from "node:crypto";
import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { leadWhatsApp } from "@/lib/db/schema";

const changeSchema = z.discriminatedUnion("action", [
  z.object({ id: z.number().int().positive(), action: z.literal("claim"), confirmedUnsent: z.literal(true).optional() }),
  z.object({ id: z.number().int().positive(), action: z.literal("skip") }),
  z.object({ id: z.number().int().positive(), action: z.literal("release"), attempt: z.number().int().min(1).max(5).optional() }),
  z.object({ id: z.number().int().positive(), action: z.literal("sent"), attempt: z.number().int().min(0).max(5).optional(), messageId: z.string().min(1).max(500) }),
  z.object({
    action: z.literal("lookup"),
    source: z.enum(["callback", "free-course", "international", "placement", "job", "centre"]),
    sourceId: z.number().int().positive(),
    phone: z.string().regex(/^\+[1-9]\d{6,14}$/),
  }),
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
const leadFields = {
  id: leadWhatsApp.id, phone: leadWhatsApp.phone, name: leadWhatsApp.name, course: leadWhatsApp.course,
  optedInAt: leadWhatsApp.optedInAt, source: leadWhatsApp.source, sourceId: leadWhatsApp.sourceId,
};

export async function GET(request: Request) {
  if (!authorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const leads = await db
    .select(leadFields)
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
  if (action.action === "lookup") {
    const [lead] = await db.select({
      ...leadFields, state: leadWhatsApp.state, attempts: leadWhatsApp.attempts,
      attemptedAt: leadWhatsApp.attemptedAt, messageId: leadWhatsApp.messageId,
    }).from(leadWhatsApp).where(and(
      eq(leadWhatsApp.source, action.source), eq(leadWhatsApp.sourceId, action.sourceId),
      eq(leadWhatsApp.phone, action.phone),
    ));
    return Response.json({ lead: lead ?? null }, { headers: { "Cache-Control": "no-store" } });
  }
  const byId = eq(leadWhatsApp.id, action.id);
  const eligible = and(byId, pending);
  const uncertain = and(byId, eq(leadWhatsApp.state, "uncertain"));

  if (action.action === "claim") {
    const claimable = action.confirmedUnsent
      ? and(uncertain, eq(leadWhatsApp.attempts, 0), isNull(leadWhatsApp.messageId),
        sql`${leadWhatsApp.attemptedAt} < now() - interval '15 minutes'`)
      : eligible;
    const attempt = await db.transaction(async (tx) => {
      const [lead] = await tx.select({ phone: leadWhatsApp.phone, attempts: leadWhatsApp.attempts })
        .from(leadWhatsApp).where(claimable);
      if (!lead) return null;

      // Serialise claims for the same number, including two separate form submissions.
      await tx.execute(sql`select pg_advisory_xact_lock(192058115, hashtext(${lead.phone}))`);
      const currentClaim = and(claimable, eq(leadWhatsApp.attempts, lead.attempts));
      const [recent] = await tx.select({ id: leadWhatsApp.id }).from(leadWhatsApp).where(and(
        eq(leadWhatsApp.phone, lead.phone),
        sql`${leadWhatsApp.id} <> ${action.id}`,
        sql`${leadWhatsApp.attemptedAt} >= now() - interval '24 hours'`,
      )).limit(1);

      if (recent) {
        if (!action.confirmedUnsent) await tx.update(leadWhatsApp).set({ state: "skipped" }).where(currentClaim);
        return null;
      }

      // A lost response after this point could hide a Meta send. Leave it for review.
      const rows = await tx.update(leadWhatsApp)
        .set({ state: "uncertain", attemptedAt: sql`now()`, attempts: sql`${leadWhatsApp.attempts} + 1` })
        .where(currentClaim)
        .returning({ attempts: leadWhatsApp.attempts });
      return rows[0]?.attempts ?? null;
    });
    return Response.json(attempt === null ? { claimed: false } : { claimed: true, attempt });
  }

  if (action.action === "skip") {
    await db.update(leadWhatsApp).set({ state: "skipped" }).where(eligible);
  } else if (action.action === "release") {
    const rows = await db.update(leadWhatsApp)
      .set({
        state: sql`case when ${leadWhatsApp.attempts} >= 5 then 'failed' else 'pending' end`,
        attemptedAt: null,
      })
      .where(and(uncertain, isNull(leadWhatsApp.messageId),
        sql`${leadWhatsApp.attempts} > 0`,
        action.attempt === undefined ? undefined : eq(leadWhatsApp.attempts, action.attempt)))
      .returning({ id: leadWhatsApp.id });
    if (!rows.length) return Response.json({ error: "Enquiry has no active send" }, { status: 409 });
  } else {
    const rows = await db.update(leadWhatsApp)
      .set({ state: "sent", messageId: action.messageId })
      .where(and(uncertain, action.attempt === undefined ? undefined : eq(leadWhatsApp.attempts, action.attempt)))
      .returning({ id: leadWhatsApp.id });
    if (!rows.length) return Response.json({ error: "Enquiry has no active send" }, { status: 409 });
  }
  return Response.json({ ok: true });
}
