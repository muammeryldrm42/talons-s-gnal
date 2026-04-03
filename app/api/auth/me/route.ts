import { NextResponse } from "next/server";
import { demoUser } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    ok: true,
    user: demoUser,
    note: "Placeholder endpoint for future Quick Auth integration."
  });
}
