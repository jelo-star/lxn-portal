import React from "react";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { getSiteContent, checkIsAdmin } from "@/lib/supabase/site-content";
import { SiteContentProvider } from "@/components/site-content-provider";
import { EditableText } from "@/components/EditableText";
import {
  Building2,
  TrendingUp,
  ShoppingBag,
  Cpu,
  Layers,
  MapPin,
  Briefcase,
  CheckCircle,
  ShieldCheck,
  TrendingDown,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Operating Subsidiaries | LXN Holdings",
  description: "Explore the operational footprints, active projects, AUM milestones, and regional territories of the LXN corporate divisions.",
};

export default async function CompaniesPage() {
  await cookies();
  const content = await getSiteContent();
  const isAdmin = await checkIsAdmin();

  const companiesList = [
    {
      id: "realestate",
      titleKey: "companies.realestate.title",
      taglineKey: "companies.realestate.tagline",
      descKey: "companies.realestate.desc",
      defaultTitle: "LXN Real Estate Corp.",
      defaultTagline: "Logistics Hubs & Urban Infrastructure Development",
      defaultDesc: "Directs development of high-capacity storage facilities, industrial enterprise parks, and modern commercial offices. Strategically placed near regional airport and shipping hubs to expedite nationwide supply chains.",
      icon: Building2,
      metrics: [
        {
          id: "re_aum",
          labelKey: "companies.realestate.metric1.label",
          valKey: "companies.realestate.metric1.val",
          defaultLabel: "Assets Managed",
          defaultVal: "₱1.2 Billion",
        },
        {
          id: "re_proj",
          labelKey: "companies.realestate.metric2.label",
          valKey: "companies.realestate.metric2.val",
          defaultLabel: "Completed Projects",
          defaultVal: "42 Sites",
        },
        {
          id: "re_terr",
          labelKey: "companies.realestate.metric3.label",
          valKey: "companies.realestate.metric3.val",
          defaultLabel: "Active Territories",
          defaultVal: "Luzon & Visayas",
        },
      ],
      isRightImage: true,
    },
    {
      id: "capital",
      titleKey: "companies.capital.title",
      taglineKey: "companies.capital.tagline",
      descKey: "companies.capital.desc",
      defaultTitle: "LXN Capital Partners",
      defaultTagline: "Venture Allocations & Private Equity Management",
      defaultDesc: "Coordinates late-stage corporate debt allocations, private placements, and early-stage venture funding. Oversees bond acquisitions and restructuring portfolios for industrial expansion in Southeast Asia.",
      icon: TrendingUp,
      metrics: [
        {
          id: "cap_aum",
          labelKey: "companies.capital.metric1.label",
          valKey: "companies.capital.metric1.val",
          defaultLabel: "Capital AUM",
          defaultVal: "₱2.4 Billion",
        },
        {
          id: "cap_inv",
          labelKey: "companies.capital.metric2.label",
          valKey: "companies.capital.metric2.val",
          defaultLabel: "Active Investments",
          defaultVal: "18 Portfolios",
        },
        {
          id: "cap_terr",
          labelKey: "companies.capital.metric3.label",
          valKey: "companies.capital.metric3.val",
          defaultLabel: "Active Territories",
          defaultVal: "National & APAC",
        },
      ],
      isRightImage: false, // Zigzag
    },
    {
      id: "consumer",
      titleKey: "companies.consumer.title",
      taglineKey: "companies.consumer.tagline",
      descKey: "companies.consumer.desc",
      defaultTitle: "Lux Consumer Brands",
      defaultTagline: "Lifestyle Commodities & Premium Distribution",
      defaultDesc: "Directs retail distribution chains, manages premium product placements, and coordinates supply chains for wellness and lifestyle goods. Services major shopping center networks nationwide.",
      icon: ShoppingBag,
      metrics: [
        {
          id: "con_outlets",
          labelKey: "companies.consumer.metric1.label",
          valKey: "companies.consumer.metric1.val",
          defaultLabel: "Retail Outlets",
          defaultVal: "150+ Outlets",
        },
        {
          id: "con_vol",
          labelKey: "companies.consumer.metric2.label",
          valKey: "companies.consumer.metric2.val",
          defaultLabel: "Logistics Volume",
          defaultVal: "12M Items/yr",
        },
        {
          id: "con_terr",
          labelKey: "companies.consumer.metric3.label",
          valKey: "companies.consumer.metric3.val",
          defaultLabel: "Active Territories",
          defaultVal: "Nationwide",
        },
      ],
      isRightImage: true,
    },
    {
      id: "tech",
      titleKey: "companies.tech.title",
      taglineKey: "companies.tech.tagline",
      descKey: "companies.tech.desc",
      defaultTitle: "Apex Tech Ventures",
      defaultTagline: "Enterprise SaaS & System Infrastructures",
      defaultDesc: "Directs seed funding for high-velocity software startups, designs custom SaaS ecosystems, and implements secure database/web portal parameters for the conglomerate.",
      icon: Cpu,
      metrics: [
        {
          id: "tech_seeded",
          labelKey: "companies.tech.metric1.label",
          valKey: "companies.tech.metric1.val",
          defaultLabel: "Seeded Startups",
          defaultVal: "24 Ventures",
        },
        {
          id: "tech_api",
          labelKey: "companies.tech.metric2.label",
          valKey: "companies.tech.metric2.val",
          defaultLabel: "API Calls Serviced",
          defaultVal: "120M / mo",
        },
        {
          id: "tech_terr",
          labelKey: "companies.tech.metric3.label",
          valKey: "companies.tech.metric3.val",
          defaultLabel: "Active Territories",
          defaultVal: "Global Nodes",
        },
      ],
      isRightImage: false, // Zigzag
    },
  ];

  return (
    <SiteContentProvider initialContent={content} isAdmin={isAdmin}>
      <main className="min-h-screen bg-[#F5F1EB] text-[#2E2E2E] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-20">
          
          {/* Header Banner */}
          <div className="text-center flex flex-col items-center gap-4">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-semibold font-montserrat">
              Corporate Holdings
            </span>
            <EditableText
              contentKey="companies.hero.title"
              defaultText="Strategic Divisions & Asset Portfolio"
              as="h1"
              className="font-serif text-4xl md:text-5xl font-bold text-[#0D1B2A] tracking-tight leading-tight max-w-4xl"
            />
            <EditableText
              contentKey="companies.hero.subtitle"
              defaultText="Traded and managed under strict security frameworks. Discover the metrics and operations of the 4 key business units of LXN Holdings."
              as="p"
              className="font-sans text-lg text-[#2E2E2E]/80 max-w-2xl mt-2 leading-relaxed"
            />
            <div className="w-20 h-1 bg-[#C9A84C] mt-6 rounded" />
          </div>

          {/* Asymmetric Zigzag Array */}
          <div className="flex flex-col gap-16 md:gap-24">
            {companiesList.map((company, index) => {
              const Icon = company.icon;
              return (
                <div
                  key={company.id}
                  className={`flex flex-col lg:flex-row items-center gap-10 md:gap-16 border border-[#C9A84C]/15 bg-white rounded-xl p-8 md:p-12 shadow-sm hover:border-[#C9A84C]/45 transition duration-300 ${
                    company.isRightImage ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left Column: Text & Metrics */}
                  <div className="flex-1 flex flex-col gap-6 w-full">
                    <div className="flex items-center gap-3">
                      <div className="p-3.5 bg-[#0D1B2A] text-[#C9A84C] rounded-lg">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <EditableText
                          contentKey={company.titleKey}
                          defaultText={company.defaultTitle}
                          as="h2"
                          className="font-serif text-2xl md:text-3xl font-bold text-[#0D1B2A]"
                        />
                        <EditableText
                          contentKey={company.taglineKey}
                          defaultText={company.defaultTagline}
                          as="p"
                          className="font-sans text-xs uppercase tracking-wider text-[#C9A84C] font-semibold mt-1 font-montserrat"
                        />
                      </div>
                    </div>

                    <EditableText
                      contentKey={company.descKey}
                      defaultText={company.defaultDesc}
                      as="p"
                      textarea={true}
                      className="font-sans text-sm text-[#2E2E2E]/85 leading-relaxed"
                    />

                    {/* Operational Highlights Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#F5F1EB] mt-2">
                      {company.metrics.map((metric) => (
                        <div
                          key={metric.id}
                          className="bg-[#F5F1EB]/50 border border-[#0D1B2A]/5 p-4 rounded flex flex-col gap-1"
                        >
                          <EditableText
                            contentKey={metric.labelKey}
                            defaultText={metric.defaultLabel}
                            as="span"
                            className="text-[9px] uppercase tracking-wider text-[#2E2E2E]/60 font-bold font-montserrat"
                          />
                          <EditableText
                            contentKey={metric.valKey}
                            defaultText={metric.defaultVal}
                            as="span"
                            className="font-serif text-base font-extrabold text-[#C9A84C] tracking-wide"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Visual Summary/Illustrative Card */}
                  <div className="w-full lg:w-80 flex flex-col gap-4 bg-[#0D1B2A] text-[#F5F1EB] rounded-lg p-6 border border-[#C9A84C]/20 shadow-inner relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 w-24 h-24 bg-[#C9A84C]/5 rounded-full blur-xl pointer-events-none" />
                    
                    <div className="flex justify-between items-center pb-4 border-b border-[#F5F1EB]/10">
                      <span className="text-[9px] font-montserrat uppercase tracking-wider text-[#C9A84C] font-bold">
                        Corporate Code: {company.id.toUpperCase()}-09
                      </span>
                      <ShieldCheck className="w-4 h-4 text-[#C9A84C] animate-pulse" />
                    </div>

                    <div className="flex flex-col gap-3 my-4">
                      <h4 className="font-serif text-lg font-bold text-white leading-tight">
                        {company.defaultTitle}
                      </h4>
                      <p className="font-sans text-xs text-[#F5F1EB]/70 leading-relaxed">
                        Authorized operating platform mapped to secure Supabase transaction layers.
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 text-[10px] font-sans text-[#F5F1EB]/60">
                      <div className="flex justify-between items-center">
                        <span>Database Sync:</span>
                        <span className="text-[#C9A84C] font-mono">ACTIVE (v5.1)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Corporate RLS:</span>
                        <span className="text-[#C9A84C] font-mono">RESTRICTED</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>AUM Audited:</span>
                        <span className="text-[#C9A84C] font-mono">YES (2026)</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>
    </SiteContentProvider>
  );
}
