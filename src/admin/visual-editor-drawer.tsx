import { useQueryClient } from "@tanstack/react-query";
import {
  Eye,
  EyeOff,
  Image as ImageIcon,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useCmsEdit } from "@/admin/cms-edit-context";
import { defaultSiteSettings } from "@/hooks/use-cms";
import { isCloudinaryConfigured, uploadToCloudinary } from "@/lib/cloudinary";
import { supabase } from "@/lib/supabase";

function formatFieldLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

function isImageField(key: string): boolean {
  const lower = key.toLowerCase();
  return lower.includes("image") || lower.includes("logo") || lower.endsWith("imgurl");
}

function isLongText(key: string, value: string): boolean {
  const lower = key.toLowerCase();
  return (
    value.length > 75 ||
    lower.includes("description") ||
    lower.includes("summary") ||
    lower.includes("answer") ||
    lower.includes("tagline")
  );
}

export function VisualEditorDrawer() {
  const { activeTarget, closeEditor } = useCmsEdit();
  const queryClient = useQueryClient();

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [mode, setMode] = useState<"fields" | "json">("fields");
  const [sectionTitle, setSectionTitle] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [contentObj, setContentObj] = useState<Record<string, unknown>>({});
  const [jsonText, setJsonText] = useState("{}");
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  useEffect(() => {
    if (!activeTarget) return;
    const target = activeTarget;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setStatus(null);
      setMode("fields");
      setSectionTitle(target.title);
      setIsVisible(true);

      const fallbackObj =
        target.kind === "settings"
          ? ({ ...defaultSiteSettings } as Record<string, unknown>)
          : ({ ...(target.defaultContent ?? {}) } as Record<string, unknown>);

      if (!supabase) {
        if (!cancelled) {
          setContentObj(fallbackObj);
          setJsonText(JSON.stringify(fallbackObj, null, 2));
          setLoading(false);
        }
        return;
      }

      try {
        if (target.kind === "settings") {
          const { data } = await supabase
            .from("site_settings")
            .select("value")
            .eq("key", "global")
            .maybeSingle();
          if (!cancelled) {
            const merged = {
              ...fallbackObj,
              ...((data?.value as Record<string, unknown> | null) ?? {}),
            };
            setContentObj(merged);
            setJsonText(JSON.stringify(merged, null, 2));
          }
        } else {
          const { data } = await supabase
            .from("page_sections")
            .select("*")
            .eq("route", target.route)
            .eq("section_key", target.sectionKey)
            .maybeSingle();
          if (!cancelled) {
            if (data) {
              setSectionTitle((data.title as string) || target.title);
              setIsVisible(data.is_visible !== false);
              const merged = {
                ...fallbackObj,
                ...((data.content as Record<string, unknown> | null) ?? {}),
              };
              setContentObj(merged);
              setJsonText(JSON.stringify(merged, null, 2));
            } else {
              setContentObj(fallbackObj);
              setJsonText(JSON.stringify(fallbackObj, null, 2));
            }
          }
        }
      } catch (err) {
        if (!cancelled) {
          setStatus({
            type: "err",
            msg: err instanceof Error ? err.message : "Failed to load section data.",
          });
          setContentObj(fallbackObj);
          setJsonText(JSON.stringify(fallbackObj, null, 2));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [activeTarget]);

  if (!activeTarget) return null;

  function updateField(key: string, value: unknown) {
    setContentObj((prev) => {
      const next = { ...prev, [key]: value };
      setJsonText(JSON.stringify(next, null, 2));
      return next;
    });
  }

  async function handleImageUpload(key: string, file: File) {
    if (!isCloudinaryConfigured) {
      setStatus({ type: "err", msg: "Cloudinary is not configured in environment variables." });
      return;
    }
    setUploadingKey(key);
    setStatus(null);
    try {
      const res = await uploadToCloudinary(file);
      updateField(key, res.secure_url);
      if (supabase) {
        await supabase.from("media_library").insert([
          {
            label: res.original_filename ?? file.name,
            cloudinary_url: res.secure_url,
            public_id: res.public_id,
          },
        ]);
      }
      setStatus({ type: "ok", msg: "Image uploaded to Cloudinary. Click Save Changes to apply." });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Image upload failed.",
      });
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleSave() {
    if (!activeTarget) return;
    if (!supabase) {
      setStatus({ type: "err", msg: "Supabase is not configured." });
      return;
    }

    let finalContent = contentObj;
    if (mode === "json") {
      try {
        finalContent = JSON.parse(jsonText) as Record<string, unknown>;
        setContentObj(finalContent);
      } catch {
        setStatus({ type: "err", msg: "Invalid JSON syntax. Please fix before saving." });
        return;
      }
    }

    setSaving(true);
    setStatus(null);
    try {
      if (activeTarget.kind === "settings") {
        const { error } = await supabase
          .from("site_settings")
          .upsert([{ key: "global", value: finalContent }], { onConflict: "key" });
        if (error) throw error;
      } else {
        const { error } = await supabase.from("page_sections").upsert(
          [
            {
              route: activeTarget.route,
              section_key: activeTarget.sectionKey,
              title: sectionTitle.trim() || activeTarget.title,
              is_visible: isVisible,
              content: finalContent,
            },
          ],
          { onConflict: "route,section_key" },
        );
        if (error) throw error;
      }

      await queryClient.invalidateQueries({ queryKey: ["cms"] });
      setStatus({ type: "ok", msg: "Saved! Live website updated." });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Failed to save changes.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[120] flex justify-end bg-black/60 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-gold/30 bg-[#0d0d11] text-zinc-100 shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {activeTarget.kind === "settings"
                ? "Global Brand Settings"
                : `${activeTarget.route} · ${activeTarget.sectionKey}`}
            </p>
            <h2 className="mt-0.5 font-serif text-xl font-medium text-white">
              Edit {activeTarget.title}
            </h2>
          </div>
          <button
            aria-label="Close editor"
            className="rounded-lg border border-white/10 p-2 text-zinc-400 transition-colors hover:border-gold/40 hover:text-white"
            onClick={closeEditor}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher & Visibility */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121218] px-6 py-3">
          <div className="inline-flex rounded-lg border border-white/10 bg-[#09090B] p-0.5 text-xs">
            <button
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                mode === "fields" ? "bg-gold text-obsidian" : "text-zinc-400 hover:text-white"
              }`}
              onClick={() => setMode("fields")}
              type="button"
            >
              Visual Fields
            </button>
            <button
              className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
                mode === "json" ? "bg-gold text-obsidian" : "text-zinc-400 hover:text-white"
              }`}
              onClick={() => {
                setJsonText(JSON.stringify(contentObj, null, 2));
                setMode("json");
              }}
              type="button"
            >
              Advanced JSON
            </button>
          </div>

          {activeTarget.kind === "section" && (
            <button
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                isVisible
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-amber-500/40 bg-amber-500/10 text-amber-300"
              }`}
              onClick={() => setIsVisible((v) => !v)}
              type="button"
            >
              {isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{isVisible ? "Visible on Live Site" : "Hidden on Live Site"}</span>
            </button>
          )}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-sm text-zinc-400">
              <Loader2 className="mr-2 h-4 w-4 animate-spin text-gold" />
              Loading live section content...
            </div>
          ) : mode === "json" ? (
            <div>
              <label className="mb-2 block text-xs font-medium text-zinc-400">
                Raw JSON Content
              </label>
              <textarea
                className="h-[460px] w-full rounded-lg border border-white/10 bg-[#09090B] p-4 font-mono text-xs text-zinc-200 focus:border-gold focus:outline-none"
                onChange={(e) => setJsonText(e.target.value)}
                spellCheck={false}
                value={jsonText}
              />
            </div>
          ) : (
            <>
              {Object.entries(contentObj).map(([key, value]) => {
                if (typeof value === "boolean") {
                  return (
                    <label
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-[#121218] px-4 py-3 text-sm"
                      key={key}
                    >
                      <span className="font-medium text-zinc-200">{formatFieldLabel(key)}</span>
                      <input
                        checked={value}
                        className="h-4 w-4 accent-[#D4AF37]"
                        onChange={(e) => updateField(key, e.target.checked)}
                        type="checkbox"
                      />
                    </label>
                  );
                }

                if (Array.isArray(value)) {
                  return (
                    <div
                      className="space-y-3 rounded-lg border border-white/10 bg-[#121218] p-4"
                      key={key}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                          {formatFieldLabel(key)} ({value.length})
                        </span>
                        <button
                          className="inline-flex items-center gap-1 rounded border border-gold/40 px-2.5 py-1 text-[11px] font-medium text-gold-light hover:bg-gold/10"
                          onClick={() => {
                            const template =
                              value.length > 0 && typeof value[0] === "object" && value[0] !== null
                                ? Object.fromEntries(
                                    Object.keys(value[0] as Record<string, unknown>).map((k) => [
                                      k,
                                      "",
                                    ]),
                                  )
                                : "";
                            updateField(key, [...value, template]);
                          }}
                          type="button"
                        >
                          <Plus className="h-3 w-3" /> Add Item
                        </button>
                      </div>

                      <div className="space-y-3">
                        {value.map((item, idx) => (
                          <div
                            className="relative space-y-2.5 rounded-md border border-white/10 bg-[#09090B] p-3"
                            key={`${key}-${idx}`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-medium text-zinc-400">
                                Item #{idx + 1}
                              </span>
                              <button
                                className="text-zinc-500 hover:text-red-400"
                                onClick={() => {
                                  const next = value.filter((_, i) => i !== idx);
                                  updateField(key, next);
                                }}
                                title="Remove item"
                                type="button"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            {typeof item === "object" && item !== null ? (
                              Object.entries(item as Record<string, unknown>).map(
                                ([subK, subV]) => (
                                  <div key={subK}>
                                    <label className="mb-1 block text-[11px] text-zinc-400">
                                      {formatFieldLabel(subK)}
                                    </label>
                                    {String(subV ?? "").length > 75 ||
                                    subK.toLowerCase().includes("answer") ||
                                    subK.toLowerCase().includes("description") ? (
                                      <textarea
                                        className="w-full rounded border border-white/10 bg-[#121218] px-3 py-1.5 text-xs text-zinc-100 focus:border-gold focus:outline-none"
                                        onChange={(e) => {
                                          const next = [...value];
                                          next[idx] = {
                                            ...(item as Record<string, unknown>),
                                            [subK]: e.target.value,
                                          };
                                          updateField(key, next);
                                        }}
                                        rows={3}
                                        value={String(subV ?? "")}
                                      />
                                    ) : (
                                      <input
                                        className="w-full rounded border border-white/10 bg-[#121218] px-3 py-1.5 text-xs text-zinc-100 focus:border-gold focus:outline-none"
                                        onChange={(e) => {
                                          const next = [...value];
                                          next[idx] = {
                                            ...(item as Record<string, unknown>),
                                            [subK]: e.target.value,
                                          };
                                          updateField(key, next);
                                        }}
                                        type="text"
                                        value={String(subV ?? "")}
                                      />
                                    )}
                                  </div>
                                ),
                              )
                            ) : (
                              <input
                                className="w-full rounded border border-white/10 bg-[#121218] px-3 py-1.5 text-xs text-zinc-100 focus:border-gold focus:outline-none"
                                onChange={(e) => {
                                  const next = [...value];
                                  next[idx] = e.target.value;
                                  updateField(key, next);
                                }}
                                type="text"
                                value={String(item ?? "")}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                const strVal = String(value ?? "");

                if (isImageField(key)) {
                  return (
                    <div
                      className="space-y-2 rounded-lg border border-white/10 bg-[#121218] p-4"
                      key={key}
                    >
                      <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-200">
                        <ImageIcon className="h-3.5 w-3.5 text-gold" />
                        <span>{formatFieldLabel(key)}</span>
                      </label>
                      {strVal && (
                        <img
                          alt={key}
                          className="h-28 w-full rounded border border-white/10 object-cover"
                          src={strVal}
                        />
                      )}
                      <div className="flex gap-2">
                        <input
                          className="flex-1 rounded-lg border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-zinc-100 focus:border-gold focus:outline-none"
                          onChange={(e) => updateField(key, e.target.value)}
                          placeholder="Paste image URL or upload via Cloudinary"
                          type="text"
                          value={strVal}
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs font-medium text-gold-light hover:bg-gold/20">
                          {uploadingKey === key ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          <span>Upload</span>
                          <input
                            accept="image/*"
                            className="hidden"
                            disabled={uploadingKey === key}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) void handleImageUpload(key, file);
                            }}
                            type="file"
                          />
                        </label>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={key}>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                      {formatFieldLabel(key)}
                    </label>
                    {isLongText(key, strVal) ? (
                      <textarea
                        className="w-full rounded-lg border border-white/10 bg-[#121218] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-gold focus:outline-none"
                        onChange={(e) => updateField(key, e.target.value)}
                        rows={3}
                        value={strVal}
                      />
                    ) : (
                      <input
                        className="w-full rounded-lg border border-white/10 bg-[#121218] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-gold focus:outline-none"
                        onChange={(e) => updateField(key, e.target.value)}
                        type="text"
                        value={strVal}
                      />
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-white/10 bg-[#121218] px-6 py-4">
          {status && (
            <p
              className={`mb-3 rounded-lg border px-3 py-2 text-xs ${
                status.type === "ok"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-red-500/30 bg-red-500/10 text-red-300"
              }`}
            >
              {status.msg}
            </p>
          )}
          <div className="flex items-center justify-end gap-3">
            <button
              className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/5"
              onClick={closeEditor}
              type="button"
            >
              Close
            </button>
            <button
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2 text-xs font-semibold text-obsidian transition-colors hover:bg-gold-light disabled:opacity-60"
              disabled={saving || loading}
              onClick={() => void handleSave()}
              type="button"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
