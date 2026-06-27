import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ShieldCheck, Server, Key, UserCheck } from "lucide-react";
import { Suspense } from "react";

async function DashboardOverview() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  const claims = data.claims;
  const email = claims.email;
  const role =
    claims.user_metadata?.role ||
    claims.app_metadata?.role ||
    (claims as any).role ||
    "viewer";

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Session Details Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Active Operator */}
        <div className="bg-[#F5F1EB] border border-[#0D1B2A]/10 rounded-lg p-5 flex flex-col gap-2">
          <span className="text-[9px] font-montserrat uppercase font-bold text-[#2E2E2E]/60 tracking-wider">
            Active Operator
          </span>
          <span className="font-sans text-xs font-bold text-[#0D1B2A] truncate">
            {email}
          </span>
        </div>

        {/* Card 2: Security Auth */}
        <div className="bg-[#F5F1EB] border border-[#0D1B2A]/10 rounded-lg p-5 flex flex-col gap-2">
          <span className="text-[9px] font-montserrat uppercase font-bold text-[#2E2E2E]/60 tracking-wider">
            Security Authorization
          </span>
          <span className="font-serif text-xs font-extrabold text-[#C9A84C] uppercase tracking-wide">
            Role: {role}
          </span>
        </div>

        {/* Card 3: RLS Policy Status */}
        <div className="bg-[#F5F1EB] border border-[#0D1B2A]/10 rounded-lg p-5 flex flex-col gap-2">
          <span className="text-[9px] font-montserrat uppercase font-bold text-[#2E2E2E]/60 tracking-wider">
            Perimeter Security
          </span>
          <span className="font-sans text-xs font-semibold text-[#0D1B2A] flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-[#C9A84C]" />
            RLS Policy Engaged
          </span>
        </div>
      </div>

      {/* Guidelines Section */}
      <div className="flex flex-col gap-3 mt-4 text-sm text-[#2E2E2E]/80 leading-relaxed border-t border-[#0D1B2A]/10 pt-6">
        <h4 className="font-serif text-lg font-bold text-[#0D1B2A]">
          Console Scope & Guidelines
        </h4>
        <p>
          Welcome to the LXN Holdings corporate backend. Your role classification permits you to browse live operational assets. If your profile status is assigned as <span className="font-semibold text-[#C9A84C]">superadmin</span> or <span className="font-semibold text-[#C9A84C]">editor</span>, you can edit page headings, metrics, and text blocks directly from the website layout interfaces.
        </p>
        <p className="text-xs text-[#2E2E2E]/60 mt-1">
          Use the left-hand sidebar links to preview operating divisions or dispatch live updates directly to the Supabase client-side synchronizer.
        </p>
      </div>
    </div>
  );
}

export default function ProtectedPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-8 bg-white border border-[#C9A84C]/25 rounded-lg p-8 shadow-sm">
      <div className="w-full">
        <div className="bg-[#0D1B2A] text-sm p-4 px-5 rounded-md text-[#F5F1EB] flex gap-3 items-center border-l-4 border-[#C9A84C]">
          <ShieldCheck size="20" className="text-[#C9A84C]" />
          <span>You are logged into the secure LXN Portal perimeter as an authenticated user.</span>
        </div>
      </div>
      <div className="flex flex-col gap-4 items-start w-full">
        <h2 className="font-serif text-2xl font-bold text-[#0D1B2A]">
          System Console Overview
        </h2>
        <Suspense fallback={<span>Loading session parameters...</span>}>
          <DashboardOverview />
        </Suspense>
      </div>
    </div>
  );
}
