import { NextResponse } from "next/server";
import { assertAuthorizedWorktreeAccess, cleanupWorktree } from "@/lib/agent/worktree";

export async function POST(request: Request) {
  // Any production server (Vercel or the VPS) refuses; only local dev may run git here.
  if (process.env.VERCEL || process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Code Fixer only works on your own PC, not on the live site." }, { status: 400 });
  }
  const { worktreePath, branch } = await request.json();
  if (typeof worktreePath !== "string" || typeof branch !== "string") {
    return NextResponse.json({ error: "Missing worktreePath or branch." }, { status: 400 });
  }

  try {
    await assertAuthorizedWorktreeAccess(worktreePath);
    await cleanupWorktree(worktreePath, branch);
    return NextResponse.json({ discarded: true });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Failed to discard." }, { status: 500 });
  }
}
