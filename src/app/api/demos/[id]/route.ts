import { NextResponse } from "next/server";
import { getSupabaseServer, mapDemoRow, DemoRequest } from "@/lib/cms";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const allowed: DemoRequest["status"][] = [
      "New",
      "Contacted",
      "Scheduled",
      "Closed",
    ];

    if (!allowed.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("demo_requests")
      .update({ status: body.status })
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Demo request not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ demo: mapDemoRow(data) });
  } catch {
    return NextResponse.json(
      { error: "Failed to update demo status." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const supabase = getSupabaseServer();

    const { error } = await supabase.from("demo_requests").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete demo request." },
      { status: 500 }
    );
  }
}