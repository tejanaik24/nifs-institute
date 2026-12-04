import { PgDialect } from "drizzle-orm/pg-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({
  select: vi.fn(),
  update: vi.fn(),
  execute: vi.fn(),
  transaction: vi.fn(),
}));
vi.mock("@/lib/db/client", () => ({ db }));

import { POST } from "./route";

const dialect = new PgDialect();
const post = (body: object, secret = "local-secret") => POST(new Request("http://localhost/api/enquiry/whatsapp/", {
  method: "POST",
  headers: { authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
  body: JSON.stringify(body),
}));

function mockUpdate(rows: object[]) {
  const returning = vi.fn().mockResolvedValue(rows);
  const where = vi.fn().mockReturnValue({ returning });
  const set = vi.fn().mockReturnValue({ where });
  db.update.mockReturnValue({ set });
  return { set, where };
}

describe("website welcome bridge", () => {
  beforeEach(() => vi.stubEnv("NIFS_WHATSAPP_BRIDGE_SECRET", "local-secret"));
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetAllMocks();
  });

  it("authenticates and validates release before writing", async () => {
    expect((await post({ action: "release", id: 42 }, "wrong")).status).toBe(401);
    expect((await post({ action: "release", id: 42, attempt: 6 })).status).toBe(400);
    expect(db.update).not.toHaveBeenCalled();
  });

  it("releases only the active attempt and stops requeueing on failure five", async () => {
    const { set, where } = mockUpdate([{ id: 42 }]);
    expect(await (await post({ action: "release", id: 42, attempt: 5 })).json()).toEqual({ ok: true });
    const update = set.mock.calls[0][0];
    expect(update.attemptedAt).toBeNull();
    expect(dialect.sqlToQuery(update.state).sql).toContain(">= 5 then 'failed' else 'pending'");
    const predicate = dialect.sqlToQuery(where.mock.calls[0][0]);
    expect(predicate.params).toEqual([42, "uncertain", 5]);
    expect(predicate.sql).toContain('"message_id" is null');
  });

  it("rejects release when the attempt is no longer active", async () => {
    mockUpdate([]);
    expect((await post({ action: "release", id: 42, attempt: 1 })).status).toBe(409);
  });

  it("takes the same-phone advisory lock and checks the 24-hour guard before claiming", async () => {
    db.transaction.mockImplementation(callback => callback(db));
    const limit = vi.fn().mockResolvedValue([{ id: 120 }]);
    const recentWhere = vi.fn().mockReturnValue({ limit });
    db.select.mockReturnValueOnce({ from: () => ({ where: async () => [{ phone: "+919876543210", attempts: 2 }] }) })
      .mockReturnValueOnce({ from: () => ({ where: recentWhere }) });
    const { set } = mockUpdate([]);
    expect(await (await post({ action: "claim", id: 42 })).json()).toEqual({ claimed: false });
    expect(dialect.sqlToQuery(db.execute.mock.calls[0][0]).sql).toContain("pg_advisory_xact_lock");
    expect(dialect.sqlToQuery(recentWhere.mock.calls[0][0]).sql).toContain("interval '24 hours'");
    expect(db.execute.mock.invocationCallOrder[0]).toBeLessThan(recentWhere.mock.invocationCallOrder[0]);
    expect(set).toHaveBeenCalledWith({ state: "skipped" });
  });
});
