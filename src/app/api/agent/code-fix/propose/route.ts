import { NextResponse } from "next/server";
import { proposeFix } from "@/lib/agent/code-fix";

export async function POST(request: Request) {
  // Any production server (Vercel or the VPS) refuses; only local dev may run it.
  if (process.env.VERCEL || process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Code Fixer only works when the dashboard runs locally on your own PC, not on the live site." },
      { status: 400 }
    );
  }

  const { description } = await request.json();
  if (typeof description !== "string" || !description.trim()) {
    return NextResponse.json({ error: "Describe the bug first." }, { status: 400 });
  }

  try {
    const result = await proposeFix(description);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Failed to propose a fix." }, { status: 500 });
  }
}
