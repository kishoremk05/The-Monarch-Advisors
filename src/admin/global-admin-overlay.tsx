import { Link, useRouterState } from "@tanstack/react-router";
import { Eye, LayoutDashboard, LogOut, Pencil } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { CmsEditProvider } from "@/admin/cms-edit-context";
import { VisualEditorDrawer } from "@/admin/visual-editor-drawer";
import { supabase } from "@/lib/supabase";

export function GlobalAdminOverlay({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editMode, setEditMode] = useState(true);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setIsAuthenticated(Boolean(data.session));
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setIsAuthenticated(Boolean(session));
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  // /admin/index.tsx provides its own full top bar, CmsEditProvider, and VisualEditorDrawer
  if (!isAuthenticated || pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  async function handleSignOut() {
    if (supabase) await supabase.auth.signOut();
    setIsAuthenticated(false);
  }

  return (
    <CmsEditProvider isEditMode={editMode}>
      {children}
      <VisualEditorDrawer />

      {/* Floating Admin Bar for Live Website */}
      <div className="fixed right-4 bottom-4 z-[95] flex flex-wrap items-center gap-2 rounded-full border border-gold/50 bg-[#0d0d11]/95 px-3 py-2 text-xs text-zinc-100 shadow-2xl backdrop-blur-md">
        <button
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-semibold transition-colors ${
            editMode
              ? "bg-gold text-obsidian hover:bg-gold-light"
              : "border border-white/15 bg-white/5 text-zinc-200 hover:border-gold/40"
          }`}
          onClick={() => setEditMode((v) => !v)}
          type="button"
        >
          {editMode ? <Pencil className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
          <span>{editMode ? "Edit Mode: ON" : "Edit Mode: OFF"}</span>
        </button>

        <Link
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-zinc-200 transition-colors hover:border-gold/40 hover:text-gold-light"
          to="/admin"
        >
          <LayoutDashboard className="h-3 w-3 text-gold" />
          <span>CMS Panel</span>
        </Link>

        <button
          aria-label="Sign out of admin"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-zinc-400 transition-colors hover:border-red-400/40 hover:text-red-300"
          onClick={() => void handleSignOut()}
          title="Sign Out"
          type="button"
        >
          <LogOut className="h-3 w-3" />
        </button>
      </div>
    </CmsEditProvider>
  );
}
