import { createClient, SupabaseClient } from "@supabase/supabase-js";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  published: boolean;
  summary: string;
  content: string;
}

export interface DemoRequest {
  id: string;
  name: string;
  email: string;
  role: string;
  preferredSlot: string;
  bottleneck: string;
  status: "New" | "Contacted" | "Scheduled" | "Closed";
  createdAt: string;
}

interface BlogRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  read_time: string;
  author: string;
  date: string;
  published: boolean;
  summary: string;
  content: string;
}

interface DemoRow {
  id: string;
  name: string;
  email: string;
  role: string;
  preferred_slot: string;
  bottleneck: string;
  status: DemoRequest["status"];
  created_at: string;
}

const FALLBACK_BLOGS: BlogPost[] = [
  {
    id: "fallback-1",
    slug: "ai-workflow-guide-from-raw-profile-to-reviewed-opener",
    title: "AI Workflow Guide: From Raw Profile to Reviewed Opener",
    category: "AI Workflows",
    readTime: "5 min read",
    author: "Husnain Akram",
    date: "2026-04-10",
    published: true,
    summary:
      "How AI extracts verified public context, scores lead fit, and prepares a consultative draft while keeping a human in full control.",
    content:
      "Most outbound teams fail not because they lack tools, but because they skip research.\n\nWhen reps rush straight into sending templates, prospects immediately spot the lack of context. Mendly solves this by breaking outbound into research, qualification, and human-reviewed drafting.",
  },
];

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

export function getSupabaseServer(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Supabase environment variables are missing. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local."
    );
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function mapBlogRow(row: BlogRow): BlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    readTime: row.read_time,
    author: row.author,
    date: row.date,
    published: row.published,
    summary: row.summary,
    content: row.content,
  };
}

export function mapDemoRow(row: DemoRow): DemoRequest {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    preferredSlot: row.preferred_slot,
    bottleneck: row.bottleneck,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  if (!isSupabaseConfigured()) return FALLBACK_BLOGS;

  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error || !data) return FALLBACK_BLOGS;
    return (data as BlogRow[]).map(mapBlogRow);
  } catch {
    return FALLBACK_BLOGS;
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  if (!isSupabaseConfigured()) {
    return FALLBACK_BLOGS.find((b) => b.slug === slug);
  }

  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !data) return undefined;
    return mapBlogRow(data as BlogRow);
  } catch {
    return undefined;
  }
}