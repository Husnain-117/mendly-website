import { NextResponse } from "next/server";
import { getSupabaseServer, mapBlogRow, slugify } from "@/lib/cms";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const supabase = getSupabaseServer();

    const updates: Record<string, unknown> = {};
    if (body.title !== undefined) {
      const title = String(body.title).trim();
      updates.title = title;
      if (title) updates.slug = slugify(title);
    }
    if (body.category !== undefined) updates.category = String(body.category).trim();
    if (body.readTime !== undefined) updates.read_time = String(body.readTime).trim();
    if (body.author !== undefined) updates.author = String(body.author).trim();
    if (body.summary !== undefined) updates.summary = String(body.summary).trim();
    if (body.content !== undefined) updates.content = String(body.content).trim();
    if (body.published !== undefined) updates.published = Boolean(body.published);

    const { data, error } = await supabase
      .from("blogs")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Blog not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ blog: mapBlogRow(data) });
  } catch {
    return NextResponse.json(
      { error: "Failed to update blog post." },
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

    const { error } = await supabase.from("blogs").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete blog post." },
      { status: 500 }
    );
  }
}