import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/local/config";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "laporkota",
      mode: isSupabaseConfigured() ? "supabase" : "local",
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
