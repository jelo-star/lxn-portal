"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface SiteContentContextProps {
  content: Record<string, string>;
  isAdmin: boolean;
  isEditMode: boolean;
  setIsEditMode: (mode: boolean) => void;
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

  const updateContent = async (id: string, value: string) => {
    // Optimistic Update
    setContent((prev) => ({
      ...prev,
      [id]: value,
    }));

    try {
      const supabase = createClient();
      
      // Fetch authenticated user ID to log as 'updated_by'
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id || null;

      // Deduce 'page' and 'section' from key structure (e.g., 'home.hero.title' -> page='home', section='hero')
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
        // Force Next.js server component tree revalidation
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
        isAdmin,
        isEditMode: isAdmin && isEditMode, // Only edit if both are true
        setIsEditMode: handleSetEditMode,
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
