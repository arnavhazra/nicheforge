import { NextResponse } from "next/server";
import { NICHES, PILLAR_COUNT } from "@/lib/niches";

export function GET() {
  const ready = NICHES.length > 0 && PILLAR_COUNT === 4;
  return NextResponse.json(
    { status: ready ? "ready" : "not_ready", checks: { niches: NICHES.length, pillars: PILLAR_COUNT } },
    { status: ready ? 200 : 503 },
  );
}
