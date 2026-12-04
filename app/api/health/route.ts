import { NextResponse } from "next/server";
import { corsHeaders } from "@/lib/http";
import { NICHES, PILLAR_COUNT } from "@/lib/niches";

export async function GET(request: Request) {
  return NextResponse.json(
    { status: "ok", service: "nicheforge", niches: NICHES.length, pillars: PILLAR_COUNT },
    { headers: corsHeaders(request.headers.get("origin")) },
  );
}

export async function OPTIONS(request: Request) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request.headers.get("origin")) });
}
