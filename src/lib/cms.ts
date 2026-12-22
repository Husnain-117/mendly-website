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
  created_at: string;
  full_name: string;
  work_email: string;
  role: string;
  bottleneck: string;
  preferred_slot: string;
  status: DemoRequest["status"];
}

export const PUBLIC_FORM_ERROR =
  "Something went wrong. Please email info@getmendlyai.com.";

export function getMissingServerEnvVars(): string[] {
  const missing: string[] = [];
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    missing.push("NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    missing.push("SUPABASE_SERVICE_ROLE_KEY");
  }
  return missing;
}

export function isSupabaseConfigured(): boolean {
  const missing = getMissingServerEnvVars();
  if (missing.length > 0) {
    console.error(
      `[Supabase] Missing required server environment variable(s): ${missing.join(", ")}`
    );
    return false;
  }
  return true;
}

export function getSupabaseServer(): SupabaseClient {
  const missing = getMissingServerEnvVars();
  if (missing.length > 0) {
    console.error(
      `[Supabase] Missing required server environment variable(s): ${missing.join(", ")}`
    );
    throw new Error(`Missing server env var(s): ${missing.join(", ")}`);
  }

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.SUPABASE_SERVICE_ROLE_KEY as string,
    {
      auth: { persistSession: false, autoRefreshToken: false },
    }
  );
}

export function getSupabasePublic(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    const missing: string[] = [];
    if (!url) missing.push("NEXT_PUBLIC_SUPABASE_URL");
    if (!anonKey) missing.push("NEXT_PUBLIC_SUPABASE_ANON_KEY");
    console.error(
      `[Supabase] Missing public environment variable(s): ${missing.join(", ")}`
    );
    return null;
  }

  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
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
    name: row.full_name,
    email: row.work_email,
    role: row.role,
    preferredSlot: row.preferred_slot,
    bottleneck: row.bottleneck,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  const supabase = getSupabasePublic();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error || !data) {
      if (error) console.error("[Supabase] Failed to fetch blogs:", error.message);
      return [];
    }
    return (data as BlogRow[]).map(mapBlogRow);
  } catch (err) {
    console.error("[Supabase] Unexpected error fetching blogs:", err);
    return [];
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  const supabase = getSupabasePublic();
  if (!supabase) return undefined;

  try {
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