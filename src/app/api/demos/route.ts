import { NextResponse } from "next/server";
import { getSupabaseServer, isSupabaseConfigured, mapDemoRow } from "@/lib/cms";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured in .env.local", demos: [] },
      { status: 500 }
    );
  }

  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("demo_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ demos: (data || []).map(mapDemoRow) });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured in .env.local" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const bottleneck = String(body.bottleneck || "").trim();

    if (!name || !email || !bottleneck) {
      return NextResponse.json(
        { error: "Name, email, and bottleneck are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("demo_requests")
      .insert({
        name,
        email,
        role: String(body.role || "Founder / Executive").trim(),
        preferred_slot: String(body.preferredSlot || "Tomorrow, 11:00 AM").trim(),
        bottleneck,
        status: "New",
      })
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Failed to save demo request." },
        { status: 500 }
      );
    }

    return NextResponse.json({ demo: mapDemoRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save demo request." },
      { status: 500 }
    );
  }
}