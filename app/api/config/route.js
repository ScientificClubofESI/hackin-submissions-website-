import { NextResponse } from "next/server";
import { getSubmissionConfig } from "@/lib/submission-config";

export async function GET() {
  const config = await getSubmissionConfig();
  return NextResponse.json(config, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
