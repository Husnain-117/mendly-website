import { NextResponse } from "next/server";
import {
  getSupabaseServer,
  isSupabaseConfigured,
  mapBlogRow,
  slugify,
} from "@/lib/cms";

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured in .env.local", blogs: [] },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const includeDrafts = searchParams.get("all") === "true";

  const supabase = getSupabaseServer();
  let query = supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: false });

  if (!includeDrafts) {
    query = query.eq("published", true);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ blogs: (data || []).map(mapBlogRow) });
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
    const title = String(body.title || "").trim();
    const summary = String(body.summary || "").trim();
    const content = String(body.content || "").trim();

    if (!title || !summary) {
      return NextResponse.json(
        { error: "Title and summary are required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(title) || `post-${Date.now()}`;
    const supabase = getSupabaseServer();

    const { data: existing } = await supabase
      .from("blogs")
      .select("id")
      .eq("slug", baseSlug)
      .maybeSingle();

    const finalSlug = existing
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const { data, error } = await supabase
      .from("blogs")
      .insert({
        slug: finalSlug,
        title,
        category: String(body.category || "AI Workflows").trim(),
        read_time: String(body.readTime || "4 min read").trim(),
        author: String(body.author || "Mendly Team").trim(),
        date: new Date().toISOString().split("T")[0],
        published: body.published !== false,
        summary,
        content: content || summary,
      })
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Failed to create blog post." },
        { status: 500 }
      );
    }

    return NextResponse.json({ blog: mapBlogRow(data) }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create blog post." },
      { status: 500 }
    );
  }
}