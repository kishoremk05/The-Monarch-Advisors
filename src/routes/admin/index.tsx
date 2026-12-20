import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Database,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Inbox,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useState, type ChangeEvent, type ComponentType, type FormEvent } from "react";
import { CmsEditProvider } from "@/admin/cms-edit-context";
import { VisualEditorDrawer } from "@/admin/visual-editor-drawer";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import { MonarchCaseBriefings } from "@/components/monarch-case-briefings";
import { MonarchDiagnostics } from "@/components/monarch-diagnostics";
import { MonarchFaq } from "@/components/monarch-faq";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { MonarchHero } from "@/components/monarch-hero";
import { MonarchPipeline } from "@/components/monarch-pipeline";
import { MonarchPractices } from "@/components/monarch-practices";
import { MonarchRegulatory } from "@/components/monarch-regulatory";
import { MonarchResearch } from "@/components/monarch-research";
import { MonarchSimulator } from "@/components/monarch-simulator";
import { seedInitialCmsData, type ResearchPostRecord } from "@/hooks/use-cms";
import {
  isCloudinaryConfigured,
  optimizeCloudinaryUrl,
  uploadToCloudinary,
} from "@/lib/cloudinary";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { Route as AboutRoute } from "@/routes/about";
import { Route as AuthorityRoute } from "@/routes/authority";
import { Route as ContactRoute } from "@/routes/contact";
import { Route as ConsultingRoute } from "@/routes/igaming-consultant";
import { Route as MarketsRoute } from "@/routes/markets/index";
import { Route as ResearchRoute } from "@/routes/research";
import { Route as StoRoute } from "@/routes/sto-framework";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [{ title: "Visual CMS Editor — The Monarch Advisors" }],
  }),
  component: AdminDashboardPage,
});

type AdminModal = "research" | "media" | "leads" | null;

type PreviewRouteKey =
  | "/"
  | "/markets"
  | "/igaming-consultant"
  | "/authority"
  | "/sto-framework"
  | "/about"
  | "/research"
  | "/contact";

const previewRoutes: Array<{ key: PreviewRouteKey; label: string }> = [
  { key: "/", label: "Homepage (/)" },
  { key: "/markets", label: "Markets (/markets)" },
  { key: "/igaming-consultant", label: "Consulting (/igaming-consultant)" },
  { key: "/authority", label: "Authority (/authority)" },
  { key: "/sto-framework", label: "STO Framework (/sto-framework)" },
  { key: "/about", label: "About (/about)" },
  { key: "/research", label: "Research (/research)" },
  { key: "/contact", label: "Contact (/contact)" },
];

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

function HomepageLivePreview() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        <MonarchHero />
        <MonarchPractices />
        <MonarchDiagnostics />
        <MonarchCaseBriefings />
        <MonarchRegulatory />
        <MonarchSimulator />
        <MonarchPipeline />
        <MonarchResearch />
        <MonarchFaq />
        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}

function AdminDashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [previewRoute, setPreviewRoute] = useState<PreviewRouteKey>("/");
  const [activeModal, setActiveModal] = useState<AdminModal>(null);
  const [statusMsg, setStatusMsg] = useState("");

  // Quick-panel states (Research, Media, Leads)
  const [posts, setPosts] = useState<ResearchPostRecord[]>([]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("Technical Compliance");
  const [newPostRegion, setNewPostRegion] = useState("GLOBAL");
  const [newPostSummary, setNewPostSummary] = useState("");
  const [newPostCover, setNewPostCover] = useState("");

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
        loadAdminCollections();
      }
      setCheckingAuth(false);
    });
  }, [navigate]);

  async function loadAdminCollections() {
    if (!supabase) return;
    const [postRes, medRes, inqRes, subRes] = await Promise.all([
      supabase.from("research_posts").select("*").order("published_at", { ascending: false }),
      supabase.from("media_library").select("*").order("created_at", { ascending: false }),
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("newsletter_subscribers").select("*").order("created_at", { ascending: false }),
    ]);

    if (postRes.data) setPosts(postRes.data as ResearchPostRecord[]);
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
      await loadAdminCollections();
      flash("Initial website content seeded to Supabase.");
    } catch (err) {
      flash(err instanceof Error ? err.message : "Failed to seed content.");
    }
  }

  async function createResearchPost(e: FormEvent) {
    e.preventDefault();
    if (!supabase || !newPostTitle.trim()) return;
    const slug = newPostTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const { error } = await supabase.from("research_posts").insert([
      {
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        title: newPostTitle.trim(),
        category: newPostCategory,
        region: newPostRegion,
        summary: newPostSummary.trim(),
        cover_url: newPostCover.trim(),
        read_time: "5 min read",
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
    await loadAdminCollections();
    flash("Research article published.");
  }

  async function deletePost(id: string) {
    if (!supabase) return;
    await supabase.from("research_posts").delete().eq("id", id);
    await loadAdminCollections();
    flash("Post deleted.");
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
      await loadAdminCollections();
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
    await loadAdminCollections();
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
          Add your <code className="text-gold">VITE_SUPABASE_URL</code>,{" "}
          <code className="text-gold">VITE_SUPABASE_ANON_KEY</code>, and{" "}
          <code className="text-gold">VITE_CLOUDINARY_CLOUD_NAME</code> environment variables, run{" "}
          <code className="text-gold">docs/supabase-cms-schema.sql</code> in Supabase, and reload.
        </p>
        <Link
          className="mt-6 rounded border border-gold/40 px-4 py-2 text-xs text-gold-light hover:bg-gold/10"
          to="/"
        >
          Return to Website
        </Link>
      </div>
    );
  }

  function renderSelectedPage() {
    if (previewRoute === "/") return <HomepageLivePreview />;
    const map: Record<Exclude<PreviewRouteKey, "/">, ComponentType | undefined> = {
      "/markets": MarketsRoute.options.component,
      "/igaming-consultant": ConsultingRoute.options.component,
      "/authority": AuthorityRoute.options.component,
      "/sto-framework": StoRoute.options.component,
      "/about": AboutRoute.options.component,
      "/research": ResearchRoute.options.component,
      "/contact": ContactRoute.options.component,
    };
    const PageComp = map[previewRoute];
    return PageComp ? <PageComp /> : <HomepageLivePreview />;
  }

  return (
    <CmsEditProvider isEditMode>
      {/* Slim Floating Visual CMS Top Bar */}
      <div className="sticky top-0 z-[90] border-b border-gold/30 bg-[#0d0d11]/95 px-4 py-2.5 text-zinc-100 shadow-lg backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light">
              <Pencil className="h-3 w-3" />
              Visual Editor
            </span>
            <span className="hidden text-xs text-zinc-400 sm:inline">{userEmail}</span>

            <select
              aria-label="Select page to preview and edit"
              className="rounded-lg border border-white/15 bg-[#121218] px-3 py-1.5 text-xs font-medium text-zinc-100 focus:border-gold focus:outline-none"
              onChange={(e) => setPreviewRoute(e.target.value as PreviewRouteKey)}
              value={previewRoute}
            >
              {previewRoutes.map((r) => (
                <option key={r.key} value={r.key}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121218] px-3 py-1.5 text-xs text-zinc-200 hover:border-gold/40 hover:text-gold-light"
              onClick={() => setActiveModal("research")}
              type="button"
            >
              <FileText className="h-3.5 w-3.5 text-gold" />
              <span>Research ({posts.length})</span>
            </button>
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121218] px-3 py-1.5 text-xs text-zinc-200 hover:border-gold/40 hover:text-gold-light"
              onClick={() => setActiveModal("media")}
              type="button"
            >
              <ImageIcon className="h-3.5 w-3.5 text-gold" />
              <span>Media ({mediaItems.length})</span>
            </button>
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121218] px-3 py-1.5 text-xs text-zinc-200 hover:border-gold/40 hover:text-gold-light"
              onClick={() => setActiveModal("leads")}
              type="button"
            >
              <Inbox className="h-3.5 w-3.5 text-gold" />
              <span>Leads ({inquiries.length})</span>
            </button>
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs font-medium text-gold-light hover:bg-gold/20"
              onClick={() => void handleSeed()}
              type="button"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Seed</span>
            </button>
            <Link
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-gold/40 hover:text-white"
              target="_blank"
              to="/"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Live Site</span>
            </Link>
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-red-400/50 hover:text-red-300"
              onClick={() => void handleSignOut()}
              type="button"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
        {statusMsg && (
          <div className="mx-auto mt-2 max-w-7xl rounded border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs text-gold-light">
            {statusMsg}
          </div>
        )}
      </div>

      {/* Live Website Canvas with In-Place Edit Pencils */}
      {renderSelectedPage()}

      {/* Slide-over Section & Brand Editor */}
      <VisualEditorDrawer />

      {/* Quick Modals for Research, Cloudinary Media, and Leads */}
      {activeModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <div className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-gold/30 bg-[#0d0d11] text-zinc-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h2 className="font-serif text-xl font-medium text-white">
                {activeModal === "research" && "Research Briefings Manager"}
                {activeModal === "media" && "Cloudinary Media Library"}
                {activeModal === "leads" && "Consultancy Inquiries & Subscribers"}
              </h2>
              <button
                aria-label="Close modal"
                className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:border-gold/40 hover:text-white"
                onClick={() => setActiveModal(null)}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {activeModal === "research" && (
                <div className="grid gap-6 lg:grid-cols-12">
                  <form
                    className="space-y-4 rounded-lg border border-white/10 bg-[#121218] p-5 lg:col-span-5"
                    onSubmit={createResearchPost}
                  >
                    <h3 className="font-serif text-lg text-zinc-100">Publish New Article</h3>
                    <input
                      className="w-full rounded border border-white/10 bg-[#09090B] px-3 py-2 text-sm text-zinc-100 focus:border-gold focus:outline-none"
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      placeholder="Article title"
                      required
                      type="text"
                      value={newPostTitle}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        className="w-full rounded border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-zinc-100 focus:border-gold focus:outline-none"
                        onChange={(e) => setNewPostCategory(e.target.value)}
                        placeholder="Category"
                        type="text"
                        value={newPostCategory}
                      />
                      <input
                        className="w-full rounded border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-zinc-100 focus:border-gold focus:outline-none"
                        onChange={(e) => setNewPostRegion(e.target.value)}
                        placeholder="Region (UK, GLOBAL...)"
                        type="text"
                        value={newPostRegion}
                      />
                    </div>
                    <input
                      className="w-full rounded border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-zinc-100 focus:border-gold focus:outline-none"
                      onChange={(e) => setNewPostCover(e.target.value)}
                      placeholder="Cloudinary cover URL (optional)"
                      type="text"
                      value={newPostCover}
                    />
                    <textarea
                      className="w-full rounded border border-white/10 bg-[#09090B] px-3 py-2 text-sm text-zinc-100 focus:border-gold focus:outline-none"
                      onChange={(e) => setNewPostSummary(e.target.value)}
                      placeholder="Executive summary"
                      required
                      rows={4}
                      value={newPostSummary}
                    />
                    <button
                      className="inline-flex w-full items-center justify-center gap-2 rounded bg-gold px-4 py-2 text-xs font-semibold text-obsidian hover:bg-gold-light"
                      type="submit"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Publish Research Brief
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    {posts.map((post) => (
                      <div
                        className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-[#121218] p-4"
                        key={post.id}
                      >
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gold">
                            {post.category} · {post.region}
                          </p>
                          <h4 className="mt-1 font-serif text-base text-zinc-100">{post.title}</h4>
                          <p className="mt-1 text-xs text-zinc-400">{post.summary}</p>
                        </div>
                        <button
                          className="rounded border border-white/10 p-2 text-zinc-400 hover:border-red-400/40 hover:text-red-300"
                          onClick={() => void deletePost(post.id)}
                          title="Delete post"
                          type="button"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === "media" && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#121218] p-5">
                    <div>
                      <h3 className="font-serif text-lg text-zinc-100">Upload Image Asset</h3>
                      <p className="text-xs text-zinc-400">
                        {isCloudinaryConfigured
                          ? "Uploads go directly to Cloudinary with automatic WebP/AVIF optimization."
                          : "Cloudinary env vars not set."}
                      </p>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded bg-gold px-4 py-2 text-xs font-semibold text-obsidian hover:bg-gold-light">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingMedia ? "Uploading..." : "Upload Image"}
                      <input
                        accept="image/*"
                        className="hidden"
                        disabled={!isCloudinaryConfigured || uploadingMedia}
                        onChange={handleMediaUpload}
                        type="file"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {mediaItems.map((m) => (
                      <div
                        className="overflow-hidden rounded-lg border border-white/10 bg-[#121218]"
                        key={m.id}
                      >
                        <img
                          alt={m.label}
                          className="h-36 w-full object-cover"
                          src={optimizeCloudinaryUrl(m.cloudinary_url, { width: 600 })}
                        />
                        <div className="p-3">
                          <p className="truncate text-xs font-medium text-zinc-200">{m.label}</p>
                          <button
                            className="mt-2 w-full rounded border border-gold/30 py-1 text-[11px] text-gold-light hover:bg-gold/10"
                            onClick={() => {
                              navigator.clipboard.writeText(m.cloudinary_url);
                              flash("Cloudinary URL copied to clipboard.");
                            }}
                            type="button"
                          >
                            Copy URL
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === "leads" && (
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-8">
                    <h3 className="font-serif text-lg text-zinc-100">
                      Consultancy Inquiries ({inquiries.length})
                    </h3>
                    {inquiries.map((inq) => (
                      <div
                        className="rounded-lg border border-white/10 bg-[#121218] p-4"
                        key={inq.id}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-zinc-100">
                              {inq.name} <span className="text-zinc-400">({inq.email})</span>
                            </p>
                            <p className="text-xs text-zinc-400">
                              {inq.company} · {inq.inquiry_type}
                            </p>
                          </div>
                          <select
                            className="rounded border border-white/10 bg-[#09090B] px-2 py-1 text-xs text-gold-light"
                            onChange={(e) => void updateInquiryStatus(inq.id, e.target.value)}
                            value={inq.status}
                          >
                            <option value="new">new</option>
                            <option value="reviewed">reviewed</option>
                            <option value="archived">archived</option>
                          </select>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-zinc-300">{inq.message}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 lg:col-span-4">
                    <h3 className="font-serif text-lg text-zinc-100">
                      Newsletter ({subscribers.length})
                    </h3>
                    <div className="rounded-lg border border-white/10 bg-[#121218] p-4">
                      {subscribers.length === 0 ? (
                        <p className="text-xs text-zinc-500">No subscribers yet.</p>
                      ) : (
                        <ul className="space-y-2 text-xs text-zinc-300">
                          {subscribers.map((s) => (
                            <li className="border-b border-white/5 pb-1.5 last:border-0" key={s.id}>
                              {s.email}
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
        </div>
      )}
    </CmsEditProvider>
  );
}
