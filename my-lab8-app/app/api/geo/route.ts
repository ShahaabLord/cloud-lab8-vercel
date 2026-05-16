import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const country = req.geo?.country ?? "Unknown";
  const city = req.geo?.city ?? "Unknown";

  return NextResponse.json({
    country,
    city,
  });
}
