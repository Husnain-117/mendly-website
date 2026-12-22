import { NextResponse } from "next/server";
import {
  getSupabaseServer,
  isSupabaseConfigured,
  mapDemoRow,
  PUBLIC_FORM_ERROR,
} from "@/lib/cms";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: PUBLIC_FORM_ERROR, demos: [] },
      { status: 500 }
    );
  }

  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("demo_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[API /api/demos GET]", error.message);
      return NextResponse.json(
        { error: PUBLIC_FORM_ERROR, demos: [] },
        { status: 500 }
      );
    }

    return NextResponse.json({ demos: (data || []).map(mapDemoRow) });
  } catch (err) {
    console.error("[API /api/demos GET]", err);
    return NextResponse.json(
      { error: PUBLIC_FORM_ERROR, demos: [] },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: PUBLIC_FORM_ERROR }, { status: 500 });
  }

  try {
    const body = await request.json();
    const fullName = String(body.full_name ?? body.name ?? "").trim();
    const workEmail = String(body.work_email ?? body.email ?? "").trim();
    const role = String(body.role || "Founder / Executive").trim();
    const preferredSlot = String(
      body.preferred_slot ?? body.preferredSlot ?? "Tomorrow, 11:00 AM"
    ).trim();
    const bottleneck = String(body.bottleneck || "").trim();

    if (!fullName || !workEmail || !bottleneck) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and biggest bottleneck." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("demo_requests")
      .insert({
        full_name: fullName,
        work_email: workEmail,
        role,
        bottleneck,
        preferred_slot: preferredSlot,
        status: "New",
      })
      .select("*")
      .single();

    if (error || !data) {
      console.error("[API /api/demos POST]", error?.message || "No row returned");
      return NextResponse.json({ error: PUBLIC_FORM_ERROR }, { status: 500 });
    }

    return NextResponse.json({ demo: mapDemoRow(data) }, { status: 201 });
  } catch (err) {
    console.error("[API /api/demos POST]", err);
    return NextResponse.json({ error: PUBLIC_FORM_ERROR }, { status: 500 });
  }
}