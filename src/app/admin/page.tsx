"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  Plus,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Users,
  LogOut,
  ExternalLink,
  CheckCircle2,
  ArrowLeft,
  Mail,
} from "lucide-react";
import type { BlogPost, DemoRequest } from "@/lib/cms";
import { SITE_INFO } from "@/data/mendly";

const CATEGORIES = ["AI Workflows", "Outbound Strategy", "Operations & CRM"];

export default  function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<"blogs" | "demos">("blogs");

  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [demos, setDemos] = useState<DemoRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  // Blog Editor State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AI Workflows");
  const [readTime, setReadTime] = useState("4 min read");
  const [author, setAuthor] = useState("Husnain Akram");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [blogsRes, demosRes] = await Promise.all([
        fetch("/api/blogs?all=true"),
        fetch("/api/demos"),
      ]);
      const blogsJson = await blogsRes.json();
      const demosJson = await demosRes.json();
      if (Array.isArray(blogsJson.blogs)) setBlogs(blogsJson.blogs);
      if (Array.isArray(demosJson.demos)) setDemos(demosJson.demos);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("mendly_admin_auth") === "1") {
      setAuthenticated(true);
      loadData();
    }
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      sessionStorage.setItem("mendly_admin_auth", "1");
      setAuthenticated(true);
      setPassword("");
      setShowForgot(false);
      loadData();
    } else {
      setAuthError("Incorrect admin password. Try again or use Forgot password.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("mendly_admin_auth");
    setAuthenticated(false);
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setCategory("AI Workflows");
    setReadTime("4 min read");
    setAuthor("Husnain Akram");
    setSummary("");
    setContent("");
    setPublished(true);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice("");

    const payload = {
      title,
      category,
      readTime,
      author,
      summary,
      content,
      published,
    };

    const res = editingId
      ? await fetch(`/api/blogs/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await fetch("/api/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (res.ok) {
      setNotice(editingId ? "Blog post updated!" : "New blog post published!");
      resetForm();
      loadData();
    } else {
      const err = await res.json();
      setNotice(err.error || "Failed to save blog.");
    }
  };

  const startEdit = (post: BlogPost) => {
    setEditingId(post.id);
    setTitle(post.title);
    setCategory(post.category);
    setReadTime(post.readTime);
    setAuthor(post.author);
    setSummary(post.summary);
    setContent(post.content);
    setPublished(post.published);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const togglePublish = async (post: BlogPost) => {
    await fetch(`/api/blogs/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    loadData();
  };

  const deleteBlog = async (id: string) => {
    if (!confirm("Delete this blog post?")) return;
    await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    loadData();
  };

  const updateDemoStatus = async (
    id: string,
    status: DemoRequest["status"]
  ) => {
    await fetch(`/api/demos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadData();
  };

  const deleteDemo = async (id: string) => {
    if (!confirm("Delete this demo request?")) return;
    await fetch(`/api/demos/${id}`, { method: "DELETE" });
    loadData();
  };

  if (!authenticated) {
    return (
      <section className="flex min-h-[75vh] items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-mendly-green/15 bg-white p-8 shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mendly-green text-mendly-gold shadow-sm">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-mendly-green">
                Mendly Admin
              </h1>
              <p className="text-xs text-mendly-muted">
                Sign in to manage content & demo requests
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-mendly-ink">
                  Admin Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgot(!showForgot)}
                  className="text-xs font-semibold text-mendly-green hover:underline"
                >
                  {showForgot ? "Hide help" : "Forgot password?"}
                </button>
              </div>

              <div className="relative mt-1.5">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-mendly-green/20 py-2.5 pl-4 pr-10 text-sm outline-none transition focus:border-mendly-green"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-2.5 text-mendly-muted hover:text-mendly-green"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
            <div className="rounded-2xl border border-mendly-green/15 bg-white p-8 text-center text-sm text-mendly-muted">
                  No blog posts yet. Add your first post using the form.
                </div>

            {showForgot && (
              <div className="rounded-xl border border-mendly-green/15 bg-mendly-mint/70 p-4 text-xs leading-relaxed text-mendly-ink">
                <p className="font-semibold text-mendly-green">
                  Reset Admin Password
                </p>
                <p className="mt-1 text-mendly-muted">
                  The admin password is stored securely in your hosting{" "}
                  <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                    ADMIN_PASSWORD
                  </code>{" "}
                  environment variable (Vercel → Settings → Environment Variables).
                </p>
                <a
                  href={`mailto:${SITE_INFO.founderEmail}?subject=Mendly%20Admin%20Password%20Reset`}
                  className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-mendly-green hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Request reset via {SITE_INFO.founderEmail}
                </a>
              </div>
            )}

            {authError && (
              <p className="text-xs font-medium text-red-600">{authError}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-mendly-green py-3 text-sm font-semibold text-white transition hover:bg-mendly-green-dark"
            >
              Unlock Admin Dashboard
            </button>
          </form>

          <div className="mt-6 border-t border-mendly-green/10 pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-mendly-muted hover:text-mendly-green"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const publishedCount = blogs.filter((b) => b.published).length;
  const newDemosCount = demos.filter((d) => d.status === "New").length;
 

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mendly-green/10 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Mendly Control Center
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-mendly-green">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-lg border border-mendly-green/20 bg-white px-3.5 py-2 text-xs font-semibold text-mendly-green hover:bg-mendly-mint"
            >
              View Live Blog <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-mendly-green px-3.5 py-2 text-xs font-semibold text-white hover:bg-mendly-green-dark"
            >
              <LogOut className="h-3.5 w-3.5" /> Log out
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-mendly-green/12 bg-white p-5">
            <p className="text-xs font-medium text-mendly-muted">Total Blogs</p>
            <p className="mt-1 font-serif text-3xl font-bold text-mendly-green">
              {blogs.length}
            </p>
          </div>
          <div className="rounded-2xl border border-mendly-green/12 bg-white p-5">
            <p className="text-xs font-medium text-mendly-muted">Published</p>
            <p className="mt-1 font-serif text-3xl font-bold text-mendly-green">
              {publishedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-mendly-green/12 bg-white p-5">
            <p className="text-xs font-medium text-mendly-muted">Demo Requests</p>
            <p className="mt-1 font-serif text-3xl font-bold text-mendly-green">
              {demos.length}
            </p>
          </div>
          <div className="rounded-2xl border border-mendly-green/12 bg-white p-5">
            <p className="text-xs font-medium text-mendly-muted">New Leads</p>
            <p className="mt-1 font-serif text-3xl font-bold text-mendly-gold">
              {newDemosCount}
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={() => setTab("blogs")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              tab === "blogs"
                ? "bg-mendly-green text-white"
                : "border border-mendly-green/15 bg-white text-mendly-ink hover:bg-mendly-mint"
            }`}
          >
            <FileText className="h-4 w-4" />
            Manage Blogs ({blogs.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("demos")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              tab === "demos"
                ? "bg-mendly-green text-white"
                : "border border-mendly-green/15 bg-white text-mendly-ink hover:bg-mendly-mint"
            }`}
          >
            <Users className="h-4 w-4" />
            Demo Requests ({demos.length})
          </button>
        </div>

        {notice && (
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-mendly-mint px-4 py-3 text-sm font-medium text-mendly-green">
            <CheckCircle2 className="h-4 w-4" />
            {notice}
          </div>
        )}

        {tab === "blogs" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-5">
            <form
              onSubmit={handleSaveBlog}
              className="space-y-4 rounded-2xl border border-mendly-green/15 bg-white p-6 lg:col-span-2"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-mendly-green">
                  {editingId ? "Edit Blog Post" : "Create New Blog Post"}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs font-semibold text-mendly-muted underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-mendly-ink">
                  Title
                </label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Article headline..."
                  className="mt-1 w-full rounded-lg border border-mendly-green/20 px-3 py-2 text-sm outline-none focus:border-mendly-green"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-mendly-ink">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-mendly-green/20 px-3 py-2 text-sm outline-none focus:border-mendly-green"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-mendly-ink">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    placeholder="4 min read"
                    className="mt-1 w-full rounded-lg border border-mendly-green/20 px-3 py-2 text-sm outline-none focus:border-mendly-green"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-mendly-ink">
                  Author
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-mendly-green/20 px-3 py-2 text-sm outline-none focus:border-mendly-green"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-mendly-ink">
                  Short Summary
                </label>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="1-2 sentence overview..."
                  className="mt-1 w-full rounded-lg border border-mendly-green/20 px-3 py-2 text-sm outline-none focus:border-mendly-green"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-mendly-ink">
                  Full Article Content
                </label>
                <textarea
                  required
                  rows={6}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write full article paragraphs (separate paragraphs with a blank line)..."
                  className="mt-1 w-full rounded-lg border border-mendly-green/20 px-3 py-2 text-sm outline-none focus:border-mendly-green"
                />
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-mendly-ink">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-mendly-green"
                />
                Publish immediately on website
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-mendly-green py-2.5 text-sm font-semibold text-white transition hover:bg-mendly-green-dark"
              >
                <Plus className="h-4 w-4" />
                {editingId ? "Save Changes" : "Publish Blog Post"}
              </button>
            </form>

            <div className="space-y-4 lg:col-span-3">
              {loading ? (
                <p className="text-sm text-mendly-muted">Loading posts...</p>
              ) : blogs.length === 0 ? (
                <div className="rounded-2xl border border-mendly-green/15 bg-white p-8 text-center text-sm text-mendly-muted">
                  No blog posts yet. Create your first post on the left!
                </div>
              ) : (
                blogs.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-2xl border border-mendly-green/15 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded bg-mendly-mint px-2 py-0.5 font-semibold text-mendly-green">
                            {post.category}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 font-semibold ${
                              post.published
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {post.published ? "Published" : "Draft"}
                          </span>
                          <span className="text-mendly-muted">{post.date}</span>
                        </div>
                        <h3 className="mt-2 font-serif text-lg font-bold text-mendly-green">
                          {post.title}
                        </h3>
                        <p className="mt-1 text-xs text-mendly-muted">
                          {post.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => togglePublish(post)}
                          title={post.published ? "Move to Draft" : "Publish"}
                          className="rounded-lg border border-mendly-green/15 p-2 text-mendly-green hover:bg-mendly-mint"
                        >
                          {post.published ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(post)}
                          title="Edit"
                          className="rounded-lg border border-mendly-green/15 p-2 text-mendly-green hover:bg-mendly-mint"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteBlog(post.id)}
                          title="Delete"
                          className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === "demos" && (
          <div className="mt-6 space-y-4">
            {demos.length === 0 ? (
              <div className="rounded-2xl border border-mendly-green/15 bg-white p-10 text-center text-sm text-mendly-muted">
                No demo requests yet. Submissions from{" "}
                <Link href="/book-demo" className="font-semibold underline">
                  /book-demo
                </Link>{" "}
                will appear here automatically.
              </div>
            ) : (
              demos.map((demo) => (
                <div
                  key={demo.id}
                  className="rounded-2xl border border-mendly-green/15 bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-lg font-bold text-mendly-green">
                          {demo.name}
                        </h3>
                        <span className="rounded bg-mendly-mint px-2 py-0.5 text-xs font-semibold text-mendly-green">
                          {demo.role}
                        </span>
                        <span className="text-xs text-mendly-muted">
                          Slot: {demo.preferredSlot}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-mendly-green">
                        {demo.email}
                      </p>
                      <p className="pt-1 text-sm text-mendly-ink">
                        <strong>Bottleneck:</strong> {demo.bottleneck}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={demo.status}
                        onChange={(e) =>
                          updateDemoStatus(
                            demo.id,
                            e.target.value as DemoRequest["status"]
                          )
                        }
                        className="rounded-lg border border-mendly-green/20 bg-mendly-cream px-3 py-1.5 text-xs font-semibold text-mendly-green outline-none"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Closed">Closed</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => deleteDemo(demo.id)}
                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}