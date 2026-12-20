import { Pencil } from "lucide-react";
import type { ReactNode } from "react";
import { useCmsEdit } from "@/admin/cms-edit-context";

type EditableSectionProps = {
  route?: string;
  sectionKey: string;
  title: string;
  kind?: "section" | "settings";
  isVisible?: boolean;
  defaultContent?: Record<string, unknown>;
  children: ReactNode;
};

export function EditableSection({
  route = "/",
  sectionKey,
  title,
  kind = "section",
  isVisible = true,
  defaultContent,
  children,
}: EditableSectionProps) {
  const { isEditMode, openEditor } = useCmsEdit();

  if (!isEditMode) {
    return isVisible ? <>{children}</> : null;
  }

  return (
    <div
      className={`group/cms relative transition-all hover:ring-2 hover:ring-gold/70 hover:ring-inset ${
        isVisible ? "" : "opacity-45 grayscale"
      }`}
    >
      <div className="pointer-events-none absolute right-4 top-4 z-40 flex items-center gap-2">
        {!isVisible && (
          <span className="rounded border border-zinc-500 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
            Hidden on Live Site
          </span>
        )}
        <button
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold bg-obsidian/95 px-3.5 py-1.5 text-xs font-medium text-gold-light shadow-lg backdrop-blur-sm transition-transform hover:scale-105 hover:bg-gold hover:text-obsidian"
          onClick={() =>
            openEditor({
              kind,
              route,
              sectionKey,
              title,
              ...(defaultContent !== undefined ? { defaultContent } : {}),
            })
          }
          title={`Edit ${title}`}
          type="button"
        >
          <Pencil size={12} />
          <span>Edit {title}</span>
        </button>
      </div>
      {children}
    </div>
  );
}
