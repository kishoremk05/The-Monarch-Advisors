import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Database,
  FileText,
  Image as ImageIcon,
  Inbox,
  LayoutGrid,
  LogOut,
  Plus,
  Settings,
  Trash2,
  Upload,
} from "lucide-react";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import {
  defaultSiteSettings,
  seedInitialCmsData,
  type PageSectionRecord,
  type ResearchPostRecord,
  type SiteSettingsRecord,
} from "@/hooks/use-cms";
import {
  isCloudinaryConfigured,
  optimizeCloudinaryUrl,
  uploadToCloudinary,
} from "@/lib/cloudinary";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [{ title: "CMS Admin Panel — The Monarch Advisors" }],
  }),
  component: AdminDashboardPage,
});

type AdminTab = "sections" | "research" | "settings" | "media" | "leads";

type MediaItem = {
  id: string;
  label: string;
  cloudinary_url: string;
  public_id: string;
  created_at: string;
};

type InquiryItem = {
  id: string;
  inquiry_type: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  status: string;
  created_at: string;
};

type SubscriberItem = {
  id: string;
  email: string;
  created_at: string;
};

function AdminDashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>("sections");
  const [statusMsg, setStatusMsg] = useState("");

  // CMS Data States
  const [sections, setSections] = useState<PageSectionRecord[]>([]);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [sectionJsonText, setSectionJsonText] = useState("");
  const [sectionTitle, setSectionTitle] = useState("");
  const [sectionVisible, setSectionVisible] = useState(true);

  const [posts, setPosts] = useState<ResearchPostRecord[]>([]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("Technical Compliance");
  const [newPostRegion, setNewPostRegion] = useState("GLOBAL");
  const [newPostSummary, setNewPostSummary] = useState("");
  const [newPostCover, setNewPostCover] = useState("");

  const [settings, setSettings] = useState<SiteSettingsRecord>(defaultSiteSettings);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [uploadingMedia, setUploadingMedia] = useState(false);

  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberItem[]>([]);

  useEffect(() => {
    if (!supabase) {
      setCheckingAuth(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        navigate({ to: "/admin/login" });
      } else {
        setUserEmail(data.session.user.email ?? "Admin");
        loadAllAdminData();
      }
      setCheckingAuth(false);
    });
  }, [navigate]);

  async function loadAllAdminData() {
    if (!supabase) return;
    const [secRes, postRes, setRes, medRes, inqRes, subRes] = await Promise.all([
      supabase.from("page_sections").select("*").order("route").order("sort_order"),
      supabase.from("research_posts").select("*").order("published_at", { ascending: false }),
      supabase.from("site_settings").select("value").eq("key", "global").maybeSingle(),
      supabase.from("media_library").select("*").order("created_at", { ascending: false }),
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("newsletter_subscribers").select("*").order("created_at", { ascending: false }),
    ]);

    if (secRes.data) setSections(secRes.data as PageSectionRecord[]);
    if (postRes.data) setPosts(postRes.data as ResearchPostRecord[]);
    if (setRes.data?.value) {
      setSettings({
        ...defaultSiteSettings,
        ...(setRes.data.value as Partial<SiteSettingsRecord>),
      });
    }
    if (medRes.data) setMediaItems(medRes.data as MediaItem[]);
    if (inqRes.data) setInquiries(inqRes.data as InquiryItem[]);
    if (subRes.data) setSubscribers(subRes.data as SubscriberItem[]);
  }

  function flash(msg: string) {
    setStatusMsg(msg);
    queryClient.invalidateQueries({ queryKey: ["cms"] });
    setTimeout(() => setStatusMsg(""), 4000);
  }

  async function handleSeed() {
    try {
      await seedInitialCmsData();
      await loadAllAdminData();
      flash("Initial website content seeded to Supabase.");
    } catch (err) {
      flash(err instanceof Error ? err.message : "Failed to seed content.");
    }
  }

  function startEditSection(sec: PageSectionRecord) {
    setEditingSectionId(sec.id);
    setSectionTitle(sec.title);
    setSectionVisible(sec.is_visible);
    setSectionJsonText(JSON.stringify(sec.content, null, 2));
  }

  async function saveSection(e: FormEvent) {
    e.preventDefault();
    if (!supabase || !editingSectionId) return;
    try {
      const parsed = JSON.parse(sectionJsonText) as Record<string, unknown>;
      const { error } = await supabase
        .from("page_sections")
        .update({
          title: sectionTitle,
          is_visible: sectionVisible,
          content: parsed,
          updated_at: new Date().toISOString(),
        })
        .eq("id", editingSectionId);
      if (error) throw error;
      setEditingSectionId(null);
      await loadAllAdminData();
      flash("Section updated and published.");
    } catch (err) {
      flash(err instanceof Error ? err.message : "Invalid JSON or save error.");
    }
  }

  async function handleCreatePost(e: FormEvent) {
    e.preventDefault();
    if (!supabase || !newPostTitle.trim()) return;
    const slug = newPostTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const { error } = await supabase.from("research_posts").insert([
      {
        title: newPostTitle.trim(),
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        category: newPostCategory,
        region: newPostRegion,
        summary: newPostSummary.trim(),
        body: newPostSummary.trim(),
        cover_url: newPostCover.trim() || null,
        is_published: true,
      },
    ]);
    if (error) {
      flash(error.message);
      return;
    }
    setNewPostTitle("");
    setNewPostSummary("");
    setNewPostCover("");
    await loadAllAdminData();
    flash("Research brief published.");
  }

  async function togglePostPublish(post: ResearchPostRecord) {
    if (!supabase) return;
    await supabase
      .from("research_posts")
      .update({ is_published: !post.is_published })
      .eq("id", post.id);
    await loadAllAdminData();
    flash("Post visibility updated.");
  }

  async function deletePost(id: string) {
    if (!supabase) return;
    await supabase.from("research_posts").delete().eq("id", id);
    await loadAllAdminData();
    flash("Post deleted.");
  }

  async function saveGlobalSettings(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    const { error } = await supabase
      .from("site_settings")
      .upsert([{ key: "global", value: settings }], { onConflict: "key" });
    if (error) {
      flash(error.message);
      return;
    }
    await loadAllAdminData();
    flash("Global settings & SEO saved.");
  }

  async function handleMediaUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !supabase) return;
    setUploadingMedia(true);
    try {
      const uploaded = await uploadToCloudinary(file);
      const { error } = await supabase.from("media_library").insert([
        {
          label: file.name,
          cloudinary_url: uploaded.secure_url,
          public_id: uploaded.public_id,
        },
      ]);
      if (error) throw error;
      await loadAllAdminData();
      flash("Image uploaded to Cloudinary and registered.");
    } catch (err) {
      flash(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploadingMedia(false);
    }
  }

  async function updateInquiryStatus(id: string, status: string) {
    if (!supabase) return;
    await supabase.from("inquiries").update({ status }).eq("id", id);
    await loadAllAdminData();
  }

  async function handleSignOut() {
    if (supabase) await supabase.auth.signOut();
    navigate({ to: "/admin/login" });
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian text-sm text-zinc-400">
        Verifying session...
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-4 text-center text-zinc-100">
        <img alt="The Monarch Advisors" className="h-10 w-auto" src={monarchLogo} />
        <h1 className="mt-6 font-serif text-3xl text-gold-light">CMS Ready to Connect</h1>
        <p className="mt-3 max-w-lg text-sm text-zinc-400">
          Add <code>VITE_SUPABASE_URL</code>, <code>VITE_SUPABASE_ANON_KEY</code>,{" "}
          <code>VITE_CLOUDINARY_CLOUD_NAME</code>, and <code>VITE_CLOUDINARY_UPLOAD_PRESET</code> to
          your environment and run <code>docs/supabase-cms-schema.sql</code> in Supabase.
        </p>
        <Link className="mt-6 text-xs text-gold hover:underline" to="/">
          ← Back to Website
        </Link>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: typeof LayoutGrid }> = [
    { id: "sections", label: "Pages & Sections", icon: LayoutGrid },
    { id: "research", label: "Research & Briefs", icon: FileText },
    { id: "settings", label: "Global Settings & SEO", icon: Settings },
    { id: "media", label: "Media (Cloudinary)", icon: ImageIcon },
    { id: "leads", label: "Leads & Subscribers", icon: Inbox },
  ];

  return (
    <div className="min-h-screen bg-obsidian text-zinc-100">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-charcoal px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <img alt="The Monarch Advisors" className="h-8 w-auto" src={monarchLogo} />
            </Link>
            <span className="rounded border border-gold/40 bg-obsidian px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold-light">
              CMS Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-gold/40 bg-obsidian px-3 py-1.5 text-xs text-gold-light hover:border-gold"
              onClick={handleSeed}
              type="button"
            >
              <Database size={13} />
              <span>Seed Initial Content</span>
            </button>
            <span className="hidden text-xs text-zinc-400 sm:inline">{userEmail}</span>
            <button
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-red-400/50 hover:text-red-300"
              onClick={handleSignOut}
              type="button"
            >
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        {statusMsg && (
          <div className="mb-6 rounded border border-gold/40 bg-gold/10 px-4 py-3 text-xs text-gold-light">
            {statusMsg}
          </div>
        )}

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                className={`inline-flex cursor-pointer items-center gap-2 rounded px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "bg-gold text-obsidian"
                    : "border border-white/10 bg-[#111114] text-zinc-300 hover:border-gold/40"
                }`}
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                type="button"
              >
                <Icon size={14} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. PAGES & SECTIONS */}
        {activeTab === "sections" && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {sections.length === 0 ? (
                <p className="rounded border border-white/10 bg-[#111114] p-5 text-xs text-zinc-400">
                  No sections in database yet. Click <strong>Seed Initial Content</strong> above.
                </p>
              ) : (
                sections.map((sec) => (
                  <button
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg border p-4 text-left transition-colors ${
                      editingSectionId === sec.id
                        ? "border-gold bg-charcoal"
                        : "border-white/10 bg-[#111114] hover:border-gold/40"
                    }`}
                    key={sec.id}
                    onClick={() => startEditSection(sec)}
                    type="button"
                  >
                    <div>
                      <p className="font-mono text-[10px] text-gold">
                        {sec.route} · {sec.section_key}
                      </p>
                      <p className="mt-1 text-sm font-medium text-zinc-100">{sec.title}</p>
                    </div>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] ${
                        sec.is_visible
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-zinc-700/40 text-zinc-400"
                      }`}
                    >
                      {sec.is_visible ? "VISIBLE" : "HIDDEN"}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="rounded-lg border border-white/10 bg-[#111114] p-6 lg:col-span-7">
              {editingSectionId ? (
                <form className="space-y-4" onSubmit={saveSection}>
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl text-gold-light">Edit Section</h2>
                    <label className="flex items-center gap-2 text-xs text-zinc-300">
                      <input
                        checked={sectionVisible}
                        onChange={(e) => setSectionVisible(e.target.checked)}
                        type="checkbox"
                      />
                      Visible on Frontend
                    </label>
                  </div>
                  <input
                    className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2 text-sm text-zinc-100"
                    onChange={(e) => setSectionTitle(e.target.value)}
                    value={sectionTitle}
                  />
                  <textarea
                    className="min-h-80 w-full rounded border border-white/10 bg-obsidian p-3.5 font-mono text-xs text-zinc-200 focus:border-gold focus:outline-none"
                    onChange={(e) => setSectionJsonText(e.target.value)}
                    value={sectionJsonText}
                  />
                  <button
                    className="btn-gold-gradient cursor-pointer rounded px-5 py-2.5 text-xs font-semibold text-obsidian"
                    type="submit"
                  >
                    Save &amp; Publish Section
                  </button>
                </form>
              ) : (
                <p className="text-sm text-zinc-400">
                  Select a section on the left to edit its copy, CTAs, image URLs, or visibility.
                </p>
              )}
            </div>
          </div>
        )}

        {/* 2. RESEARCH & BRIEFS */}
        {activeTab === "research" && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              className="space-y-4 rounded-lg border border-white/10 bg-[#111114] p-6 lg:col-span-5"
              onSubmit={handleCreatePost}
            >
              <h2 className="flex items-center gap-2 font-serif text-xl text-gold-light">
                <Plus size={18} /> New Research Brief
              </h2>
              <input
                className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2 text-sm text-zinc-100"
                onChange={(e) => setNewPostTitle(e.target.value)}
                placeholder="Brief title"
                required
                value={newPostTitle}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="rounded border border-white/10 bg-obsidian px-3 py-2 text-xs text-zinc-100"
                  onChange={(e) => setNewPostCategory(e.target.value)}
                  placeholder="Category"
                  value={newPostCategory}
                />
                <select
                  className="rounded border border-white/10 bg-obsidian px-3 py-2 text-xs text-zinc-100"
                  onChange={(e) => setNewPostRegion(e.target.value)}
                  value={newPostRegion}
                >
                  <option value="GLOBAL">GLOBAL</option>
                  <option value="LATAM">LATAM</option>
                  <option value="EU">EU</option>
                  <option value="US">US</option>
                </select>
              </div>
              <input
                className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2 text-xs text-zinc-100"
                onChange={(e) => setNewPostCover(e.target.value)}
                placeholder="Cloudinary Cover URL (optional)"
                value={newPostCover}
              />
              <textarea
                className="min-h-28 w-full rounded border border-white/10 bg-obsidian p-3 text-xs text-zinc-100"
                onChange={(e) => setNewPostSummary(e.target.value)}
                placeholder="Executive summary..."
                required
                value={newPostSummary}
              />
              <button
                className="btn-gold-gradient w-full cursor-pointer rounded px-4 py-2.5 text-xs font-semibold text-obsidian"
                type="submit"
              >
                Publish Brief
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {posts.map((post) => (
                <div
                  className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-[#111114] p-5"
                  key={post.id}
                >
                  <div>
                    <p className="font-mono text-[10px] text-gold">
                      {post.category} · {post.region} · {post.published_at}
                    </p>
                    <h3 className="mt-1 font-serif text-base text-zinc-100">{post.title}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{post.summary}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      className="cursor-pointer rounded border border-white/10 px-2.5 py-1 text-[10px] text-zinc-300 hover:border-gold"
                      onClick={() => togglePostPublish(post)}
                      type="button"
                    >
                      {post.is_published ? "Published" : "Draft"}
                    </button>
                    <button
                      aria-label="Delete post"
                      className="cursor-pointer rounded border border-white/10 p-1.5 text-zinc-400 hover:border-red-500/50 hover:text-red-400"
                      onClick={() => deletePost(post.id)}
                      type="button"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. GLOBAL SETTINGS & SEO */}
        {activeTab === "settings" && (
          <form
            className="mt-8 max-w-3xl space-y-5 rounded-lg border border-white/10 bg-[#111114] p-6 sm:p-8"
            onSubmit={saveGlobalSettings}
          >
            <h2 className="font-serif text-2xl text-gold-light">Global Settings &amp; SEO</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-zinc-400">Brand Name</label>
                <input
                  className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2 text-sm text-zinc-100"
                  onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                  value={settings.brandName}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-zinc-400">Contact Email</label>
                <input
                  className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2 text-sm text-zinc-100"
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  value={settings.email}
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">
                Cloudinary Logo URL (leave blank for built-in logo)
              </label>
              <input
                className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2 text-sm text-zinc-100"
                onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                placeholder="https://res.cloudinary.com/..."
                value={settings.logoUrl}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Tagline</label>
              <textarea
                className="w-full rounded border border-white/10 bg-obsidian p-3 text-sm text-zinc-100"
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                value={settings.tagline}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Default SEO Title</label>
              <input
                className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2 text-sm text-zinc-100"
                onChange={(e) => setSettings({ ...settings, seoTitle: e.target.value })}
                value={settings.seoTitle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Default SEO Description</label>
              <textarea
                className="w-full rounded border border-white/10 bg-obsidian p-3 text-sm text-zinc-100"
                onChange={(e) => setSettings({ ...settings, seoDescription: e.target.value })}
                value={settings.seoDescription}
              />
            </div>
            <button
              className="btn-gold-gradient cursor-pointer rounded px-6 py-2.5 text-xs font-semibold text-obsidian"
              type="submit"
            >
              Save Global Settings
            </button>
          </form>
        )}

        {/* 4. MEDIA LIBRARY (CLOUDINARY) */}
        {activeTab === "media" && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#111114] p-6">
              <div>
                <h2 className="font-serif text-xl text-gold-light">Cloudinary Media Library</h2>
                <p className="mt-1 text-xs text-zinc-400">
                  {isCloudinaryConfigured
                    ? "Upload images directly to Cloudinary CDN and copy URLs into any page section."
                    : "Configure VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to enable uploads."}
                </p>
              </div>
              <label className="btn-gold-gradient inline-flex cursor-pointer items-center gap-2 rounded px-4 py-2.5 text-xs font-semibold text-obsidian">
                <Upload size={14} />
                <span>{uploadingMedia ? "Uploading..." : "Upload Image"}</span>
                <input
                  accept="image/*"
                  className="hidden"
                  disabled={uploadingMedia || !isCloudinaryConfigured}
                  onChange={handleMediaUpload}
                  type="file"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {mediaItems.map((item) => (
                <div className="rounded-lg border border-white/10 bg-[#111114] p-4" key={item.id}>
                  <img
                    alt={item.label}
                    className="h-36 w-full rounded object-cover"
                    src={optimizeCloudinaryUrl(item.cloudinary_url)}
                  />
                  <p className="mt-3 truncate text-xs font-medium text-zinc-200">{item.label}</p>
                  <button
                    className="mt-2 w-full cursor-pointer rounded border border-gold/40 py-1.5 text-[11px] text-gold-light hover:bg-gold/10"
                    onClick={() => {
                      navigator.clipboard.writeText(item.cloudinary_url);
                      flash("Copied Cloudinary URL to clipboard.");
                    }}
                    type="button"
                  >
                    Copy URL
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. LEADS & SUBSCRIBERS */}
        {activeTab === "leads" && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <h2 className="font-serif text-xl text-gold-light">Consultation Inquiries</h2>
              {inquiries.map((inq) => (
                <div className="rounded-lg border border-white/10 bg-[#111114] p-5" key={inq.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-gold">{inq.inquiry_type}</span>
                    <select
                      className="rounded border border-white/10 bg-obsidian px-2 py-1 text-xs text-zinc-200"
                      onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                      value={inq.status}
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                  <p className="mt-2 text-sm font-medium text-zinc-100">
                    {inq.name} · <span className="text-gold-light">{inq.email}</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">{inq.message}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 lg:col-span-4">
              <h2 className="font-serif text-xl text-gold-light">Newsletter Subscribers</h2>
              <div className="rounded-lg border border-white/10 bg-[#111114] p-5">
                {subscribers.length === 0 ? (
                  <p className="text-xs text-zinc-400">No subscribers yet.</p>
                ) : (
                  <ul className="space-y-2 text-xs text-zinc-300">
                    {subscribers.map((sub) => (
                      <li className="border-b border-white/5 pb-2" key={sub.id}>
                        {sub.email}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
