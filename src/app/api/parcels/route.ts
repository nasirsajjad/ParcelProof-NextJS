import { NextResponse } from "next/server";
import { parcelData } from "@/lib/parcels";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      count: parcelData.length,
      parcels: parcelData,
    },
    { status: 200 }
  );
}
