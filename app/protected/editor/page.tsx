import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ShieldCheck, Edit } from "lucide-react";
import { Suspense } from "react";
import { EditorContainer } from "./editor-container";

interface UserClaims {
  email?: string;
  user_metadata?: { role?: string };
  app_metadata?: { role?: string };
  role?: string;
}

async function EditorOverview() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  const claims = data.claims as UserClaims;
  const role =
    claims.user_metadata?.role ||
    claims.app_metadata?.role ||
    claims.role ||
    "viewer";

  const isAuthorized = role === "superadmin" || role === "editor" || role === "user";

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Session clearance badge */}
      <div className="bg-[#0D1B2A] text-sm p-4 px-5 rounded-md text-[#F5F1EB] flex gap-3 items-center border-l-4 border-[#C9A84C] justify-between">
        <div className="flex gap-3 items-center">
          <ShieldCheck size="20" className="text-[#C9A84C]" />
          <span>
            Logged in as <strong className="text-white">{claims.email}</strong> (Role: <span className="text-[#C9A84C] font-semibold uppercase">{role}</span>)
          </span>
        </div>
        {!isAuthorized && (
          <span className="text-[10px] font-mono bg-red-900/40 text-red-300 border border-red-500/30 px-2 py-0.5 rounded uppercase">
            Read Only
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-2xl font-bold text-[#0D1B2A] flex items-center gap-2">
          <Edit className="w-5 h-5 text-[#C9A84C]" />
          CMS Content Management Form
        </h2>
        <p className="font-sans text-xs text-[#2E2E2E]/70 max-w-2xl leading-relaxed">
          Update the portal&apos;s headings, timelines, statistics, and text blocks directly inside this form view. Edits made below will automatically update the public site layout.
        </p>
      </div>

      {/* Renders the interactive client-side form categories structure */}
      <EditorContainer isAuthorized={isAuthorized} />
    </div>
  );
}

export default function ProtectedEditorPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-6 bg-white border border-[#C9A84C]/25 rounded-lg p-6 md:p-8 shadow-sm">
      <Suspense fallback={<div className="font-mono text-xs text-[#2E2E2E]/60">Loading session parameters...</div>}>
        <EditorOverview />
      </Suspense>
    </div>
  );
}
