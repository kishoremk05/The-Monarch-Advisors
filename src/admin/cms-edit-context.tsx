import { createContext, useContext, useState, type ReactNode } from "react";

export type ActiveEditorTarget = {
  kind: "section" | "settings";
  route: string;
  sectionKey: string;
  title: string;
  defaultContent?: Record<string, unknown>;
};

type CmsEditContextValue = {
  isEditMode: boolean;
  activeTarget: ActiveEditorTarget | null;
  openEditor: (target: ActiveEditorTarget) => void;
  closeEditor: () => void;
};

const defaultContext: CmsEditContextValue = {
  isEditMode: false,
  activeTarget: null,
  openEditor: () => {},
  closeEditor: () => {},
};

const CmsEditContext = createContext<CmsEditContextValue>(defaultContext);

export function CmsEditProvider({
  children,
  enabled = true,
}: {
  children: ReactNode;
  enabled?: boolean;
}) {
  const [activeTarget, setActiveTarget] = useState<ActiveEditorTarget | null>(null);

  return (
    <CmsEditContext.Provider
      value={{
        isEditMode: enabled,
        activeTarget,
        openEditor: (target) => setActiveTarget(target),
        closeEditor: () => setActiveTarget(null),
      }}
    >
      {children}
    </CmsEditContext.Provider>
  );
}

export function useCmsEdit() {
  return useContext(CmsEditContext);
}
