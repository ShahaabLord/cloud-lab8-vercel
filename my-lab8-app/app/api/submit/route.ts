import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, roll } = body;

  if (!name || !roll) {
    return NextResponse.json(
      { error: "Missing required fields: name and roll" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    message: `Received from ${name} (${roll})`,
  });
}
