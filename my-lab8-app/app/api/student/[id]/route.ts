import { NextResponse } from "next/server";

const students: Record<string, { id: string; name: string; lab: string }> = {
  "001": { id: "001", name: "Ali Ahmed", lab: "lab 8" },
  "002": { id: "002", name: "Sara Khan", lab: "lab 8" },
};

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const student = students[id];

  if (!student) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(student);
}
