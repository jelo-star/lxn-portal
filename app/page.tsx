import React from "react";
import Link from "next/link";
import { EditableText } from "@/components/EditableText";
import {
  Building2,
  TrendingUp,
  ShoppingBag,
  Cpu,
  ArrowRight,
  Briefcase,
  Users2,
  PieChart,
  ShieldAlert,
  Award,
  Globe2,
  HeartHandshake,
  Newspaper,
  BookOpen,
} from "lucide-react";

export default function HomePage() {
  const stats = [
    {
      id: "years",
      numKey: "home.stats.years.num",
      labelKey: "home.stats.years.label",
      descKey: "home.stats.years.desc",
      defaultNum: "30+",
      defaultLabel: "Years of Heritage",
      defaultDesc: "Directing macro industrial developments and capital expansion since 1994.",
      icon: Briefcase,
    },
    {
      id: "verticals",
      numKey: "home.stats.verticals.num",
      labelKey: "home.stats.verticals.label",
      descKey: "home.stats.verticals.desc",
      defaultNum: "4",
      defaultLabel: "Core Verticals",
      defaultDesc: "Operating across Real Estate, Capital Markets, Consumer Brands, and Tech.",
      icon: PieChart,
    },
    {
      id: "employees",
      numKey: "home.stats.employees.num",
      labelKey: "home.stats.employees.label",
      descKey: "home.stats.employees.desc",
      defaultNum: "12,000+",
      defaultLabel: "Employees Nationwide",
      defaultDesc: "Nurturing domestic engineering, retail, and technological talents.",
      icon: Users2,
    },
    {
      id: "investment",
      numKey: "home.stats.investment.num",
      labelKey: "home.stats.investment.label",
      descKey: "home.stats.investment.desc",
      defaultNum: "₱2.4B",
      defaultLabel: "Investment Matrix",
      defaultDesc: "Capital structured assets and allocations across Southeast Asian nodes.",
      icon: ShieldAlert,
    },
  ];

  const subsidiaries = [
    {
      id: "realestate",
      titleKey: "home.sub.realestate.title",
      taglineKey: "home.sub.realestate.tagline",
      descKey: "home.sub.realestate.desc",
      defaultTitle: "LXN Real Estate Corp.",
      defaultTagline: "Logistics Parks & Commercial Spaces",
      defaultDesc: "Secures prime real estate portfolios, high-capacity warehousing facilities, and sustainable urban commercial districts in major regional corridors.",
      icon: Building2,
    },
    {
      id: "capital",
      titleKey: "home.sub.capital.title",
      taglineKey: "home.sub.capital.tagline",
      descKey: "home.sub.capital.desc",
      defaultTitle: "LXN Capital Partners",
      defaultTagline: "Venture Equity & Private Wealth",
      defaultDesc: "Allocates late-stage equity financing, manages public-private partnerships, and handles structured bond offerings for infrastructural growth.",
      icon: TrendingUp,
    },
    {
      id: "consumer",
      titleKey: "home.sub.consumer.title",
      taglineKey: "home.sub.consumer.tagline",
      descKey: "home.sub.consumer.desc",
      defaultTitle: "Lux Consumer Brands",
      defaultTagline: "Premium Retail & Wellness Logistics",
      defaultDesc: "Manages exclusive retail distribution pathways, logistics storage infrastructure, and premium lifestyle commodities across major department stores.",
      icon: ShoppingBag,
    },
    {
      id: "tech",
      titleKey: "home.sub.tech.title",
      taglineKey: "home.sub.tech.tagline",
      descKey: "home.sub.tech.desc",
      defaultTitle: "Apex Tech Ventures",
      defaultTagline: "Enterprise SaaS & AI Incubators",
      defaultDesc: "Backs high-performance software start-ups, builds next-generation APIs, and implements secure zero-trust corporate portal ecosystems.",
      icon: Cpu,
    },
  ];

  const pressReleases = [
    {
      id: "press1",
      dateKey: "home.press.1.date",
      titleKey: "home.press.1.title",
      summaryKey: "home.press.1.summary",
      defaultDate: "June 24, 2026",
      defaultTitle: "LXN Holdings Aggregates Capital to Seed Emerging Tech Ventures",
      defaultSummary: "Allocating ₱450M to next-generation regional software systems and cloud logistics integrations in emerging markets.",
    },
    {
      id: "press2",
      dateKey: "home.press.2.date",
      titleKey: "home.press.2.title",
      summaryKey: "home.press.2.summary",
      defaultDate: "May 12, 2026",
      defaultTitle: "LXN Real Estate Breaks Ground on New Logistics Hub in Visayas",
      defaultSummary: "Expanding storage capabilities by 45,000 sqm to streamline retail distribution networks across the central islands.",
    },
    {
      id: "press3",
      dateKey: "home.press.3.date",
      titleKey: "home.press.3.title",
      summaryKey: "home.press.3.summary",
      defaultDate: "April 08, 2026",
      defaultTitle: "LXN Arts Foundation Unveils New Cultural Center in Manila",
      defaultSummary: "A dedicated fine arts space displaying regional works and sponsoring youth educational museum initiatives.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F1EB] text-[#2E2E2E]">
      {/* Section 1.1: Hero Strip */}
      <section className="bg-[#0D1B2A] text-[#F5F1EB] py-20 md:py-28 border-b border-[#C9A84C]/35 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col items-start gap-6">
          <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-semibold font-montserrat">
            LXN Holdings &bull; Principal Interface
          </span>
          <EditableText
            contentKey="home.hero.title"
            defaultText="Building Futures. Honoring What Matters."
            as="h1"
            className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight max-w-4xl"
          />
          <EditableText
            contentKey="home.hero.subtitle"
            defaultText="LXN Corporation coordinates capital allocations across legacy holdings and forward-looking digital transformations in Southeast Asia. We secure structural operations to build lasting regional wealth."
            as="p"
            textarea={true}
            className="font-sans text-base md:text-lg text-[#F5F1EB]/80 leading-relaxed max-w-2xl mt-2"
          />
          <div className="w-16 h-1 bg-[#C9A84C] my-2 rounded" />
          
          <div className="flex flex-wrap items-center gap-4 mt-4 w-full">
            <Link
              href="/about"
              className="bg-[#C9A84C] hover:bg-white text-[#0D1B2A] font-sans font-medium uppercase text-xs tracking-wider px-6 py-3.5 rounded transition duration-200 shadow-sm"
            >
              View Corporate Profile
            </Link>
            <Link
              href="/companies"
              className="bg-transparent hover:bg-[#F5F1EB]/10 border border-[#F5F1EB]/30 text-[#F5F1EB] hover:text-[#C9A84C] font-sans font-medium uppercase text-xs tracking-wider px-6 py-3.5 rounded transition duration-200"
            >
              Our Holdings &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1.2: Quantitative Stats Grid */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-3 text-center items-center mb-12">
          <span className="text-xs uppercase tracking-wider text-[#C9A84C] font-semibold font-montserrat">
            Institutional Audit
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
            Metrics of Corporate Value
          </h2>
          <div className="w-12 h-0.5 bg-[#C9A84C] mt-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="bg-white border border-[#C9A84C]/20 hover:border-[#C9A84C]/50 rounded-lg p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition duration-200 group"
              >
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 bg-[#0D1B2A] text-[#C9A84C] rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <EditableText
                    contentKey={stat.numKey}
                    defaultText={stat.defaultNum}
                    as="span"
                    className="font-serif text-3xl font-extrabold text-[#C9A84C] block"
                  />
                  <EditableText
                    contentKey={stat.labelKey}
                    defaultText={stat.defaultLabel}
                    as="h3"
                    className="font-serif text-base font-semibold text-[#0D1B2A] mt-1"
                  />
                  <EditableText
                    contentKey={stat.descKey}
                    defaultText={stat.defaultDesc}
                    as="p"
                    textarea={true}
                    className="font-sans text-xs text-[#2E2E2E]/80 leading-relaxed mt-2"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 1.4: Subsidiary Preview Matrix */}
      <section className="bg-white py-16 md:py-24 border-t border-b border-[#C9A84C]/15">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-3 mb-16 text-center items-center">
            <span className="text-xs uppercase tracking-wider text-[#C9A84C] font-semibold font-montserrat">
              Corporate Holdings
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
              Strategic Operating Divisions
            </h2>
            <div className="w-12 h-0.5 bg-[#C9A84C] mt-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {subsidiaries.map((sub) => {
              const Icon = sub.icon;
              return (
                <div
                  key={sub.id}
                  className="group relative border border-[#C9A84C]/20 hover:border-[#C9A84C]/70 bg-[#F5F1EB]/40 hover:bg-[#F5F1EB]/70 rounded-lg p-8 flex flex-col gap-4 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#0D1B2A] text-[#C9A84C] rounded-lg group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <EditableText
                        contentKey={sub.titleKey}
                        defaultText={sub.defaultTitle}
                        as="h3"
                        className="font-serif text-xl font-bold text-[#0D1B2A]"
                      />
                      <EditableText
                        contentKey={sub.taglineKey}
                        defaultText={sub.defaultTagline}
                        as="p"
                        className="font-sans text-xs uppercase tracking-wider text-[#C9A84C] font-semibold mt-0.5"
                      />
                    </div>
                  </div>

                  <EditableText
                    contentKey={sub.descKey}
                    defaultText={sub.defaultDesc}
                    as="p"
                    textarea={true}
                    className="font-sans text-sm text-[#2E2E2E]/80 leading-relaxed mt-2 flex-1"
                  />

                  <div className="flex justify-end items-center mt-6 pt-4 border-t border-[#0D1B2A]/10 text-xs font-semibold uppercase tracking-wider text-[#0D1B2A]/60 group-hover:text-[#C9A84C] cursor-pointer transition-colors duration-200">
                    <Link href="/companies" className="flex items-center">
                      <span>Explore Assets</span>
                      <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 1.5: Panoramic Impact Sweep */}
      <section className="bg-[#0D1B2A] text-[#F5F1EB] py-16 md:py-20 relative overflow-hidden border-b border-[#C9A84C]/35">
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#C9A84C]/5 rounded-full blur-2xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* Context Left */}
            <div className="lg:col-span-1 flex flex-col gap-4">
              <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-semibold font-montserrat flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 animate-spin-slow" />
                Social Footprint
              </span>
              <EditableText
                contentKey="home.sweep.title"
                defaultText="Bridging Communities, Shaping Success"
                as="h2"
                className="font-serif text-3xl font-bold tracking-tight text-white"
              />
              <EditableText
                contentKey="home.sweep.desc"
                defaultText="Beyond capital investments, we dedicate substantial resources to preserve cultural assets, seed regional educational opportunities, and support family units."
                as="p"
                textarea={true}
                className="font-sans text-sm text-[#F5F1EB]/75 leading-relaxed"
              />
              <Link
                href="/impact"
                className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C] hover:text-white flex items-center gap-1.5 transition duration-200 mt-2"
              >
                <span>Read Philanthropy Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Sweep Metrics Right */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="border border-[#C9A84C]/20 bg-[#F5F1EB]/5 p-6 rounded-lg flex flex-col gap-2">
                <Award className="w-6 h-6 text-[#C9A84C]" />
                <EditableText
                  contentKey="home.sweep.metric1.val"
                  defaultText="₱120M"
                  as="div"
                  className="font-serif text-3xl font-extrabold text-[#C9A84C]"
                />
                <EditableText
                  contentKey="home.sweep.metric1.label"
                  defaultText="Educational Grants"
                  as="p"
                  className="font-sans text-xs uppercase tracking-wider font-semibold text-[#F5F1EB]"
                />
              </div>

              <div className="border border-[#C9A84C]/20 bg-[#F5F1EB]/5 p-6 rounded-lg flex flex-col gap-2">
                <BookOpen className="w-6 h-6 text-[#C9A84C]" />
                <EditableText
                  contentKey="home.sweep.metric2.val"
                  defaultText="20+"
                  as="div"
                  className="font-serif text-3xl font-extrabold text-[#C9A84C]"
                />
                <EditableText
                  contentKey="home.sweep.metric2.label"
                  defaultText="Heritage Projects"
                  as="p"
                  className="font-sans text-xs uppercase tracking-wider font-semibold text-[#F5F1EB]"
                />
              </div>

              <div className="border border-[#C9A84C]/20 bg-[#F5F1EB]/5 p-6 rounded-lg flex flex-col gap-2">
                <HeartHandshake className="w-6 h-6 text-[#C9A84C]" />
                <EditableText
                  contentKey="home.sweep.metric3.val"
                  defaultText="50k+"
                  as="div"
                  className="font-serif text-3xl font-extrabold text-[#C9A84C]"
                />
                <EditableText
                  contentKey="home.sweep.metric3.label"
                  defaultText="Families Impacted"
                  as="p"
                  className="font-sans text-xs uppercase tracking-wider font-semibold text-[#F5F1EB]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1.7: Press Release Grid */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-3 text-center items-center mb-16">
          <span className="text-xs uppercase tracking-wider text-[#C9A84C] font-semibold font-montserrat flex items-center gap-1.5">
            <Newspaper className="w-4 h-4" />
            Media Portal
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
            LXN Pressroom & Media Releases
          </h2>
          <div className="w-12 h-0.5 bg-[#C9A84C] mt-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pressReleases.map((release) => (
            <article
              key={release.id}
              className="bg-white border border-[#C9A84C]/15 hover:border-[#C9A84C]/50 rounded-lg p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex flex-col gap-4">
                <EditableText
                  contentKey={release.dateKey}
                  defaultText={release.defaultDate}
                  as="span"
                  className="text-xs uppercase tracking-wider font-semibold text-[#C9A84C] font-montserrat"
                />
                <EditableText
                  contentKey={release.titleKey}
                  defaultText={release.defaultTitle}
                  as="h3"
                  className="font-serif text-lg font-bold text-[#0D1B2A] leading-snug"
                />
                <EditableText
                  contentKey={release.summaryKey}
                  defaultText={release.defaultSummary}
                  as="p"
                  textarea={true}
                  className="font-sans text-xs text-[#2E2E2E]/80 leading-relaxed"
                />
              </div>

              <div className="border-t border-[#F5F1EB] mt-6 pt-4 flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-[#0D1B2A] hover:text-[#C9A84C] cursor-pointer transition duration-150">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
