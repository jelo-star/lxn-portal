"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface SiteContentContextProps {
  content: Record<string, string>;
  pendingChanges: Record<string, string>;
  isAdmin: boolean;
  isEditMode: boolean;
  setIsEditMode: (mode: boolean) => void;
  setPendingValue: (id: string, value: string) => void;
  savePendingChanges: () => Promise<void>;
  clearPendingChanges: () => void;
  updateContent: (id: string, value: string) => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextProps | undefined>(
  undefined,
);

export function SiteContentProvider({
  children,
  initialContent,
  isAdmin,
}: {
  children: React.ReactNode;
  initialContent: Record<string, string>;
  isAdmin: boolean;
}) {
  const router = useRouter();
  const [content, setContent] = useState<Record<string, string>>(initialContent);
  const [pendingChanges, setPendingChanges] = useState<Record<string, string>>({});
  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  // Sync state if initialContent changes server-side
  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  // Load edit mode preference from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined" && isAdmin) {
      const stored = localStorage.getItem("lxn_edit_mode");
      if (stored === "true") {
        setIsEditMode(true);
      }
    }
  }, [isAdmin]);

  const handleSetEditMode = (mode: boolean) => {
    setIsEditMode(mode);
    if (typeof window !== "undefined") {
      localStorage.setItem("lxn_edit_mode", mode ? "true" : "false");
    }
  };

  const setPendingValue = (id: string, value: string) => {
    setPendingChanges((prev) => {
      const originalValue = content[id] ?? "";
      if (value === originalValue) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return {
        ...prev,
        [id]: value,
      };
    });
  };

  const clearPendingChanges = () => {
    setPendingChanges({});
  };

  const savePendingChanges = async () => {
    if (Object.keys(pendingChanges).length === 0) return;

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id || null;

      const rows = Object.entries(pendingChanges).map(([id, value]) => {
        const parts = id.split(".");
        const page = parts[0] || "general";
        const section = parts[1] || "general";
        return {
          id,
          content_value: value,
          page,
          section,
          updated_at: new Date().toISOString(),
          updated_by: userId,
        };
      });

      const { error } = await supabase.from("site_content").upsert(rows);
      if (error) {
        throw new Error(error.message);
      }

      // Merge changes into local content and reset pending list
      setContent((prev) => ({
        ...prev,
        ...pendingChanges,
      }));
      setPendingChanges({});
      router.refresh();
    } catch (err) {
      console.error("Failed to commit modifications:", err);
      throw err;
    }
  };

  // Keep for legacy/direct client compatibility
  const updateContent = async (id: string, value: string) => {
    setContent((prev) => ({
      ...prev,
      [id]: value,
    }));

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id || null;

      const parts = id.split(".");
      const page = parts[0] || "general";
      const section = parts[1] || "general";

      const { error } = await supabase.from("site_content").upsert({
        id,
        content_value: value,
        page,
        section,
        updated_at: new Date().toISOString(),
        updated_by: userId,
      });

      if (error) {
        console.error(`Supabase save error for id '${id}':`, error.message);
      } else {
        router.refresh();
      }
    } catch (err) {
      console.error(`Exception while saving id '${id}':`, err);
    }
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        pendingChanges,
        isAdmin,
        isEditMode: isAdmin && isEditMode,
        setIsEditMode: handleSetEditMode,
        setPendingValue,
        savePendingChanges,
        clearPendingChanges,
        updateContent,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error("useSiteContent must be used within a SiteContentProvider");
  }
  return context;
}
