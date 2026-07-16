"use client";

import React, { useState, useEffect } from "react";
import { EditableText } from "@/components/EditableText";
import { TiltContainer } from "@/components/TiltContainer";
import { RotatingCarousel } from "@/components/RotatingCarousel";
import { LeadershipGrid } from "@/components/LeadershipGrid";
import { ContactForm } from "@/components/ContactForm";
import { Scroll3DObject } from "@/components/Scroll3DObject";
import { useSiteContent } from "@/components/site-content-provider";
import {
  ArrowRight,
  Briefcase,
  Users2,
  PieChart,
  ShieldAlert,
  Newspaper,
  BookOpen,
  Target,
  Calendar,
  Users,
  Compass,
  Palette,
  Heart,
  GraduationCap,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function HomePage() {
  const [scrollY, setScrollY] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const { isEditMode, setIsEditMode, isAdmin, pendingChanges, savePendingChanges } = useSiteContent();

  const handleActionClick = async () => {
    if (isEditMode) {
      if (Object.keys(pendingChanges).length > 0) {
        try {
          await savePendingChanges();
        } catch (err) {
          console.error("Failed to commit inline edits:", err);
        }
      }
      setIsEditMode(false);
    } else {
      setIsEditMode(true);
    }
  };

  // Monitor window scroll for client-side parallax and text fades
  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const milestones = [
    {
      year: "1994",
      titleKey: "about.timeline.1994.title",
      descKey: "about.timeline.1994.desc",
      defaultTitle: "Conglomerate Incorporation",
      defaultDesc: "Established by Alexander N. Lux in Manila as a private venture incubator for logistics and regional shipping nodes.",
    },
    {
      year: "2004",
      titleKey: "about.timeline.2004.title",
      descKey: "about.timeline.2004.desc",
      defaultTitle: "Real Estate & Asset Expansion",
      defaultDesc: "Secured prime logistics hubs and commercial property parcels. Initiated private asset placements under LXN Capital.",
    },
    {
      year: "2014",
      titleKey: "about.timeline.2014.title",
      descKey: "about.timeline.2014.desc",
      defaultTitle: "Consumer & Tech Diversification",
      defaultDesc: "Launched consumer brand retail channels and established Apex Tech Ventures to seed high-growth software enterprises.",
    },
    {
      year: "2024",
      titleKey: "about.timeline.2024.title",
      descKey: "about.timeline.2024.desc",
      defaultTitle: "Platform Digitization & ₱2.4B Matrix",
      defaultDesc: "Aggregated core operations under a secure central portal. Capital structure assets cross the ₱2.4B threshold.",
    },
  ];

  const pillarPrograms = [
    {
      id: "heritage",
      titleKey: "impact.arts.pillar1.title",
      descKey: "impact.arts.pillar1.desc",
      defaultTitle: "Heritage Preservation Projects",
      defaultDesc: "Sponsoring archival documentation, regional language preservation workshops, and restoration efforts for physical indigenous textiles and looms.",
      icon: Compass,
    },
    {
      id: "scholarships",
      titleKey: "impact.arts.pillar2.title",
      descKey: "impact.arts.pillar2.desc",
      defaultTitle: "Fine Arts Scholarships",
      defaultDesc: "Directing financial grants to talented provincial youth pursuing academic degrees in sculpture, oil painting, and traditional instruments.",
      icon: Palette,
    },
    {
      id: "galleries",
      titleKey: "impact.arts.pillar3.title",
      descKey: "impact.arts.pillar3.desc",
      defaultTitle: "Community Galleries Network",
      defaultDesc: "Establishing dedicated regional exhibition halls that showcase local artists, ensuring access and zero exhibition fees for domestic painters.",
      icon: Heart,
    },
  ];

  const events = [
    {
      id: "event1",
      dateKey: "impact.event.1.date",
      nameKey: "impact.event.1.name",
      locKey: "impact.event.1.loc",
      statusKey: "impact.event.1.status",
      defaultDate: "July 12, 2026",
      defaultName: "Traditional Visayan Loom Weaving Exhibition",
      defaultLoc: "LXN Cultural Center, Manila",
      defaultStatus: "Open for Booking",
    },
    {
      id: "event2",
      dateKey: "impact.event.2.date",
      nameKey: "impact.event.2.name",
      locKey: "impact.event.2.loc",
      statusKey: "impact.event.2.status",
      defaultDate: "August 20, 2026",
      defaultName: "Mindanao Indigenous Sculpture Showcase",
      defaultLoc: "Arts Annex, Cebu City",
      defaultStatus: "Invitation Only",
    },
    {
      id: "event3",
      dateKey: "impact.event.3.date",
      nameKey: "impact.event.3.name",
      locKey: "impact.event.3.loc",
      statusKey: "impact.event.3.status",
      defaultDate: "September 15, 2026",
      defaultName: "Contemporary Philippine Oil Painting Exhibition",
      defaultLoc: "LXN Gallery, Manila",
      defaultStatus: "Public Admission",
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

  // Calculate scrolling fade opacity for Apple-style header parallax text
  const heroOpacity = Math.max(0, 1 - scrollY / 420);
  const heroTranslateY = -scrollY * 0.15;
  return (
    <main className={`min-h-screen bg-[#F5F1EB] text-[#2E2E2E] overflow-x-hidden transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
      
      {/* SECTION 1: DYNAMIC 3D SCROLL HERO STRIP (ID: home) */}
      <section id="home" className="bg-[#0D1B2A] text-[#F5F1EB] h-screen min-h-[600px] border-b border-[#C9A84C]/35 relative overflow-hidden flex items-center justify-center">
        
        {/* Cinematic Scroll-Driven 3D Canvas Background */}
        <Scroll3DObject />

        {/* Cyber Grid Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#C9A84C_1px,transparent_1px),linear-gradient(to_bottom,#C9A84C_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        {/* Tech vector lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <line x1="5%" y1="0" x2="25%" y2="100%" stroke="#C9A84C" strokeWidth="0.5" />
          <line x1="95%" y1="0" x2="75%" y2="100%" stroke="#C9A84C" strokeWidth="0.5" />
        </svg>

        {/* Centered Hero Content (Apples-style fade & slide up on scroll) */}
        <div 
          className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center text-center gap-6 transition-all duration-75 ease-out w-full"
          style={{ 
            opacity: heroOpacity,
            transform: `translateY(${heroTranslateY}px)`,
          }}
        >
         

          <EditableText
            contentKey="home.hero.title"
            defaultText="Building Value Through Strategic Investments"
            as="h1"
            className="font-serif text-4xl sm:text-5xl md:text-6.5xl font-bold tracking-tight text-white leading-[1.08] max-w-3xl drop-shadow-md"
          />

          <div className="w-20 h-0.5 bg-[#C9A84C] rounded" />

          <EditableText
            contentKey="home.hero.subtitle"
            defaultText="We invest in businesses that shape the future across multiple industries. LXN Holdings coordinates capital allocations to build lasting regional value."
            as="p"
            textarea={true}
            className="font-sans text-base md:text-lg text-[#F5F1EB]/85 leading-relaxed max-w-2xl"
          />
          
          {/* Action CTAs */}
          <div className="flex flex-wrap justify-center items-center gap-4 mt-4 w-full">
            <a
              href="#companies"
              className="bg-[#C9A84C] hover:bg-white text-[#0D1B2A] font-sans font-semibold uppercase text-xs tracking-wider px-7 py-4 rounded transition duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.45)] border border-transparent hover:border-[#C9A84C]"
            >
              Explore Portfolio
            </a>
            <a
              href="#about"
              className="bg-transparent hover:bg-[#F5F1EB]/10 border border-[#F5F1EB]/30 text-[#F5F1EB] hover:text-[#C9A84C] font-sans font-semibold uppercase text-xs tracking-wider px-7 py-4 rounded transition duration-300 flex items-center gap-2"
            >
              <span>Corporate profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Dynamic down indicator */}
        <div 
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#F5F1EB]/40 font-mono text-[9px] tracking-widest transition-opacity duration-300"
          style={{ opacity: heroOpacity }}
        >
          <span>SCROLL DOWN</span>
          <div className="w-1 h-3 border border-[#F5F1EB]/30 rounded-full flex justify-center p-0.5">
            <div className="w-0.5 h-1 bg-[#C9A84C] rounded-full animate-bounce" />
          </div>
        </div>

      </section>

      {/* SECTION 2: STATS SUMMARY GRID */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6 relative border-b border-[#C9A84C]/15">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <TiltContainer
                key={stat.id}
                maxRotation={8}
                scale={1.03}
                className="bg-white border border-[#C9A84C]/25 hover:border-[#C9A84C]/65 rounded-lg p-6 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 relative group"
              >
                {/* Tech corner markings */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#C9A84C]/60" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#C9A84C]/60" />

                <div className="flex flex-col gap-2 relative z-10">
                  <div className="flex justify-between items-center mb-1">
                    <div className="w-10 h-10 bg-[#0D1B2A] text-[#C9A84C] rounded-lg flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                   
                  </div>

                  <EditableText
                    contentKey={stat.numKey}
                    defaultText={stat.defaultNum}
                    as="span"
                    className="font-serif text-4xl font-extrabold text-[#C9A84C] block tracking-tight"
                  />
                  <EditableText
                    contentKey={stat.labelKey}
                    defaultText={stat.defaultLabel}
                    as="h3"
                    className="font-serif text-base font-bold text-[#0D1B2A] mt-1"
                  />
                  <EditableText
                    contentKey={stat.descKey}
                    defaultText={stat.defaultDesc}
                    as="p"
                    textarea={true}
                    className="font-sans text-xs text-[#2E2E2E]/75 leading-relaxed mt-2"
                  />
                </div>
              </TiltContainer>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: 360-DEGREE ROTATING CAROUSEL (ID: companies) */}
      <section id="companies" className="bg-white py-20 md:py-28 border-b border-[#C9A84C]/20 relative overflow-hidden">
        {/* Corner tech details */}
        <div className="absolute top-4 left-6 border-l border-t border-[#C9A84C]/35 w-8 h-8 pointer-events-none" />
        <div className="absolute bottom-4 right-6 border-r border-b border-[#C9A84C]/35 w-8 h-8 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
          <div className="flex flex-col gap-3 mb-12 text-center items-center">
            
            <h2 className="font-serif text-3.5xl font-bold text-[#0D1B2A] text-center">
              Strategic Operating Divisions
            </h2>
            <p className="font-sans text-sm text-[#2E2E2E]/65 max-w-xl mt-2 text-center">
              Discover our core holdings. Drag the carousel or click coordinate points below to rotate the 3D cylinder 360 degrees and display detailed assets metrics.
            </p>
            <div className="w-16 h-0.5 bg-[#C9A84C] mt-2 rounded" />
          </div>

          {/* Render 360 Interactive Carousel Component */}
          <RotatingCarousel />
        </div>
      </section>

      {/* SECTION 4: CORPORATE DOSSIER & LEADERSHIP (ID: about) */}
      <section id="about" className="py-20 md:py-28 max-w-6xl mx-auto px-6 relative border-b border-[#C9A84C]/25">
        <div className="flex flex-col gap-20">
          
          {/* Section Header */}
          <div className="text-center flex flex-col items-center gap-4">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-mono font-bold">
              [CORPORATE_DOSSIER // HISTORY]
            </span>
            <EditableText
              contentKey="about.hero.title"
              defaultText="Institutional Integrity. Multi-Sector Operations."
              as="h1"
              className="font-serif text-3xl md:text-5xl font-bold text-[#0D1B2A] tracking-tight leading-tight max-w-4xl"
            />
            <EditableText
              contentKey="about.hero.subtitle"
              defaultText="For over three decades, LXN Holdings has engineered expansion and value across key structural verticals in the Philippine archipelago."
              as="p"
              className="font-sans text-base md:text-lg text-[#2E2E2E]/80 max-w-2xl mt-2 leading-relaxed"
            />
            <div className="w-16 h-0.5 bg-[#C9A84C] mt-2 rounded" />
          </div>

          {/* Mission & Vision Blueprint Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Mission Box */}
            <div className="bg-white border border-[#C9A84C]/25 rounded-lg p-8 md:p-10 flex flex-col gap-6 shadow-sm hover:shadow-lg transition-all duration-300 relative group">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#C9A84C]/50" />
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0D1B2A] text-[#C9A84C] rounded-lg shadow">
                  <Target className="w-6 h-6" />
                </div>
                <EditableText
                  contentKey="about.mission.heading"
                  defaultText="Our Institutional Mission"
                  as="h2"
                  className="font-serif text-2xl font-bold text-[#0D1B2A]"
                />
              </div>
              <EditableText
                contentKey="about.mission.body"
                defaultText="To build and sustain premier operational assets in critical sectors including real estate, finance, retail, and tech—ensuring capital stability and consistent expansion for stakeholders while nurturing domestic talent."
                as="p"
                textarea={true}
                className="font-sans text-sm text-[#2E2E2E]/75 leading-relaxed flex-1"
              />
            </div>

            {/* Vision Box */}
            <div className="bg-white border border-[#C9A84C]/25 rounded-lg p-8 md:p-10 flex flex-col gap-6 shadow-sm hover:shadow-lg transition-all duration-300 relative group">
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#C9A84C]/50" />
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0D1B2A] text-[#C9A84C] rounded-lg shadow">
                  <BookOpen className="w-6 h-6" />
                </div>
                <EditableText
                  contentKey="about.vision.heading"
                  defaultText="Our Long-term Vision"
                  as="h2"
                  className="font-serif text-2xl font-bold text-[#0D1B2A]"
                />
              </div>
              <EditableText
                contentKey="about.vision.body"
                defaultText="To serve as the primary investment framework connecting global capital opportunities with localized operating platforms, raising baseline metrics across emerging technologies and infrastructure."
                as="p"
                textarea={true}
                className="font-sans text-sm text-[#2E2E2E]/75 leading-relaxed flex-1"
              />
            </div>
          </div>

          {/* Historical Growth Timeline */}
          <div className="bg-white border border-[#C9A84C]/15 rounded-lg p-8 md:p-12 shadow-sm relative">
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#C9A84C]/60" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#C9A84C]/60" />
            
            <div className="flex flex-col items-center text-center gap-3 mb-12">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C9A84C] font-mono font-bold">
                <Calendar className="w-4 h-4" />
                <span>[OPERATIONAL_CHRONICLES]</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
                Historical Growth Milestones
              </h2>
              <div className="w-12 h-0.5 bg-[#C9A84C] mt-2" />
            </div>

            {/* Timeline Tree */}
            <div className="relative border-l border-[#C9A84C]/35 pl-8 ml-4 md:ml-8 flex flex-col gap-12">
              {milestones.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Bullet Node */}
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#0D1B2A] border-2 border-[#C9A84C] flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-md">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#C9A84C]" />
                  </div>
                  
                  {/* Timeline Text Block */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-2xl font-bold text-[#C9A84C]">
                        {item.year}
                      </span>
                      
                    </div>
                    <EditableText
                      contentKey={item.titleKey}
                      defaultText={item.defaultTitle}
                      as="h3"
                      className="font-serif text-lg font-bold text-[#0D1B2A] group-hover:text-[#C9A84C] transition duration-150"
                    />
                    <EditableText
                      contentKey={item.descKey}
                      defaultText={item.defaultDesc}
                      as="p"
                      textarea={true}
                      className="font-sans text-sm text-[#2E2E2E]/75 leading-relaxed max-w-4xl"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Leadership Grid */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C9A84C] font-mono font-bold">
                <Users className="w-4 h-4" />
                <span>[EXECUTIVE_COUNCIL]</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
                Executive Leadership Team
              </h2>
              <div className="w-12 h-0.5 bg-[#C9A84C] mt-2" />
            </div>

            {/* Render Leadership Grid */}
            <LeadershipGrid />
          </div>

        </div>
      </section>

      {/* SECTION 5: PHILANTHROPY & SOCIAL IMPACT (ID: impact) */}
      <section id="impact" className="bg-[#0D1B2A] text-[#F5F1EB] py-20 md:py-28 border-b border-[#C9A84C]/35 relative overflow-hidden">
        {/* Glow particles radial background */}
        <div className="absolute right-[-10%] top-[-10%] w-[450px] h-[450px] bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-[-5%] top-[-10%] w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Dotted HUD overlay grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9A84C_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col gap-20">
          
          {/* Header Banner */}
          <div className="text-center flex flex-col items-center gap-4">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-mono font-bold border border-[#C9A84C]/30 bg-[#C9A84C]/5 px-3 py-1 rounded-full">
              [SOCIAL_INVESTMENTS // IMPACT]
            </span>
            <EditableText
              contentKey="impact.hero.title"
              defaultText="Philanthropy & Cultural Custodianship"
              as="h1"
              className="font-serif text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight max-w-4xl"
            />
            <EditableText
              contentKey="impact.hero.subtitle"
              defaultText="Nurturing the national fabric through two core avenues: the preservation of local arts and wide-ranging academic scholarship placements."
              as="p"
              className="font-sans text-base md:text-lg text-[#F5F1EB]/75 max-w-2xl mt-2 leading-relaxed"
            />
            <div className="w-16 h-0.5 bg-[#C9A84C] mt-2 rounded" />
          </div>

          {/* PART A: LXN Arts Foundation */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#C9A84C]/20 pb-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase font-bold tracking-wider text-[#C9A84C] font-mono flex items-center gap-1.5">
                  <Palette className="w-4 h-4" />
                  Preserving Heritage
                </span>
                <EditableText
                  contentKey="impact.arts.title"
                  defaultText="LXN Arts Foundation"
                  as="h2"
                  className="font-serif text-3xl font-bold text-white"
                />
              </div>
              <EditableText
                contentKey="impact.arts.subtitle"
                defaultText="Supporting local communities by funding regional craft preservation programs and showcasing visual heritage."
                as="p"
                className="font-sans text-sm text-[#F5F1EB]/70 max-w-md leading-relaxed"
              />
            </div>

            {/* 3-Column Pillar Cards Deck */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pillarPrograms.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <TiltContainer
                    key={pillar.id}
                    maxRotation={12}
                    scale={1.04}
                    className="border border-[#C9A84C]/25 bg-[#F5F1EB]/5 rounded-lg p-8 flex flex-col gap-4 shadow-sm hover:border-[#C9A84C]/65 transition duration-300 relative group"
                  >
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#C9A84C]/40" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#C9A84C]/40" />

                    <div className="flex justify-between items-center mb-1">
                      <div className="w-10 h-10 bg-[#0D1B2A] border border-[#C9A84C]/30 text-[#C9A84C] rounded-lg flex items-center justify-center shadow-md">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    
                    <EditableText
                      contentKey={pillar.titleKey}
                      defaultText={pillar.defaultTitle}
                      as="h3"
                      className="font-serif text-lg font-bold text-white group-hover:text-[#C9A84C] transition duration-200"
                    />
                    <EditableText
                      contentKey={pillar.descKey}
                      defaultText={pillar.defaultDesc}
                      as="p"
                      textarea={true}
                      className="font-sans text-xs text-[#F5F1EB]/70 leading-relaxed"
                    />
                  </TiltContainer>
                );
              })}
            </div>

            {/* Dynamic Cultural Events Schedule Table */}
            <div className="bg-[#0D1B2A]/40 border border-[#C9A84C]/25 rounded-lg p-6 md:p-8 shadow-inner relative">
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#C9A84C]/50" />
              <div className="flex items-center gap-2 mb-6 border-b border-[#C9A84C]/15 pb-4">
                <Calendar className="w-4.5 h-4.5 text-[#C9A84C] animate-pulse" />
                <h3 className="font-serif text-lg font-bold text-white font-semibold">
                  Exhibitions & Events Schedule
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-[#C9A84C]/20 text-[#C9A84C] font-bold uppercase tracking-wider text-[9px]">
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Event / Exhibition</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9A84C]/10 text-[#F5F1EB]/80">
                    {events.map((evt) => (
                      <tr key={evt.id} className="hover:bg-[#F5F1EB]/5 transition duration-150">
                        <td className="py-4 px-4 font-semibold text-[#C9A84C]">
                          <EditableText contentKey={evt.dateKey} defaultText={evt.defaultDate} />
                        </td>
                        <td className="py-4 px-4 font-serif text-sm font-semibold text-white">
                          <EditableText contentKey={evt.nameKey} defaultText={evt.defaultName} />
                        </td>
                        <td className="py-4 px-4 text-[#F5F1EB]/70 font-sans">
                          <EditableText contentKey={evt.locKey} defaultText={evt.defaultLoc} />
                        </td>
                        <td className="py-4 px-4 text-right text-[8px] uppercase font-bold">
                          <span className="bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/30 rounded px-2.5 py-1">
                            <EditableText contentKey={evt.statusKey} defaultText={evt.defaultStatus} />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* PART B: LXN Forward Scholars */}
          <div className="flex flex-col gap-12 bg-[#F5F1EB]/5 border border-[#C9A84C]/20 rounded-xl p-8 md:p-12 shadow-sm relative">
            <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-[#C9A84C]/40" />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-[#C9A84C]/40" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
              
              {/* Context Block */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <span className="text-xs uppercase font-bold tracking-wider text-[#C9A84C] font-mono flex items-center gap-1.5">
                  <GraduationCap className="w-5 h-5 text-[#C9A84C]" />
                  Educational Placements
                </span>
                <EditableText
                  contentKey="impact.forward.title"
                  defaultText="LXN Forward Scholars Program"
                  as="h2"
                  className="font-serif text-3xl font-bold text-white"
                />
                <EditableText
                  contentKey="impact.forward.body"
                  defaultText="Since 2011, LXN Forward has backed provincial youth through comprehensive scholarships. We cover complete academic tuition, housing allowances, and provide post-graduate career pipelines across the 4 key conglomerate divisions."
                  as="p"
                  textarea={true}
                  className="font-sans text-sm text-[#F5F1EB]/75 leading-relaxed"
                />
                
                {/* Metrics Bar */}
                <div className="flex items-center gap-6 mt-4 p-4 bg-[#0D1B2A]/80 rounded-lg border border-[#C9A84C]/25 max-w-sm">
                  <BookOpen className="w-10 h-10 text-[#C9A84C]" />
                  <div>
                    <EditableText
                      contentKey="impact.forward.metric.val"
                      defaultText="5,200+ Scholars"
                      as="div"
                      className="font-serif text-xl font-extrabold text-[#C9A84C]"
                    />
                    <EditableText
                      contentKey="impact.forward.metric.label"
                      defaultText="Supported Academic Placements"
                      as="p"
                      className="font-mono text-[9px] uppercase font-bold text-[#F5F1EB]/60 tracking-wider"
                    />
                  </div>
                </div>
              </div>

              {/* Volunteer CTA */}
              <div className="lg:col-span-1 flex flex-col gap-4 bg-[#0D1B2A] text-[#F5F1EB] p-8 rounded-lg border border-[#C9A84C]/35 relative overflow-hidden shadow-inner">
                <div className="absolute right-0 top-0 w-20 h-20 bg-[#C9A84C]/5 rounded-full blur-xl pointer-events-none" />
                <h4 className="font-serif text-lg font-bold text-white mb-2">
                  Volunteer & Partner Portal
                </h4>
                
                <div className="flex flex-col gap-1 pb-4 border-b border-[#F5F1EB]/10">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#C9A84C] font-bold">
                    Become a Academic Mentor
                  </span>
                  <p className="font-sans text-xs text-[#F5F1EB]/70 leading-relaxed mb-2">
                    Share your professional expertise with emerging scholars.
                  </p>
                  <button className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C] hover:text-white flex items-center gap-1.5 transition duration-150 text-left">
                    <span>Register to Mentor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-col gap-1 pt-2">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#C9A84C] font-bold">
                    Donate to Scholarships
                  </span>
                  <p className="font-sans text-xs text-[#F5F1EB]/70 leading-relaxed mb-2">
                    Fund regional tuitions and local boarding facilities.
                  </p>
                  <button className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C] hover:text-white flex items-center gap-1.5 transition duration-150 text-left">
                    <span>Partner Capital</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: INBOUND MESSAGE GATEWAY (ID: contact) */}
      <section id="contact" className="py-20 md:py-28 max-w-6xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Information Left */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 border border-[#C9A84C]/20 bg-white rounded-lg p-8 shadow-sm relative">
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#C9A84C]/60" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#C9A84C]/60" />

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-mono font-bold border-b border-[#C9A84C]/25 pb-1 w-max">
                  [COMMUNICATIONS_GATEWAY]
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
                  Establish Secure Inbound Link
                </h2>
                <p className="font-sans text-sm text-[#2E2E2E]/70 leading-relaxed mt-2">
                  Have an investment inquiry, partnership proposal, or career application? Submit via our encrypted gateway, or contact our corporate headquarters.
                </p>
              </div>

              {/* Contact Information Blocks */}
              <div className="flex flex-col gap-4 text-xs font-sans text-[#2E2E2E]/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0D1B2A] font-semibold mb-0.5">Corporate Headquarters</strong>
                    <span>32nd Floor, Apex Tower, Bonifacio Global City, Taguig City, Metro Manila, Philippines</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0D1B2A] font-semibold mb-0.5">Secure Email Protocols</strong>
                    <span className="font-mono text-[#C9A84C] hover:underline cursor-pointer">gateway@lxn-portal.corp</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0D1B2A] font-semibold mb-0.5">Switchboard Switch</strong>
                    <span className="font-mono">+63 (2) 8804-9200</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Switchboard Protocol Status */}
            <div className="border-t border-[#F5F1EB] pt-6 flex justify-between items-center text-[10px] font-mono text-[#2E2E2E]/50">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
                <span>CLEARANCE LEVEL: SECURED</span>
              </div>
              <span>v5.1_OK</span>
            </div>
          </div>

          {/* Contact Message Form Right */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* SECTION 7: MEDIA PORTAL */}
      <section className="py-20 md:py-28 bg-[#0D1B2A]/5 border-t border-[#C9A84C]/15">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-3 text-center items-center mb-16">
            <div className="flex items-center gap-1.5 border border-[#C9A84C]/35 bg-[#C9A84C]/5 px-2.5 py-1 rounded-full text-xs font-mono text-[#C9A84C]">
              <Newspaper className="w-4 h-4 animate-pulse" />
              <span>MEDIA_FEED // READ</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0D1B2A]">
              LXN Pressroom & Media Releases
            </h2>
            <div className="w-16 h-0.5 bg-[#C9A84C] mt-2 rounded" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pressReleases.map((release) => (
              <article
                key={release.id}
                className="bg-white border border-[#C9A84C]/20 hover:border-[#C9A84C]/60 rounded-lg p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 relative group"
              >
                {/* Technical bar indicator */}
                <div className="absolute top-0 left-4 right-4 h-0.5 bg-[#C9A84C]/25 group-hover:bg-[#C9A84C] transition-all duration-300" />

                <div className="flex flex-col gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                    <EditableText
                      contentKey={release.dateKey}
                      defaultText={release.defaultDate}
                      as="span"
                      className="text-[10px] font-mono uppercase tracking-widest font-semibold text-[#C9A84C]"
                    />
                  </div>
                  <EditableText
                    contentKey={release.titleKey}
                    defaultText={release.defaultTitle}
                    as="h3"
                    className="font-serif text-lg font-bold text-[#0D1B2A] leading-snug group-hover:text-[#C9A84C] transition-colors duration-200"
                  />
                  <EditableText
                    contentKey={release.summaryKey}
                    defaultText={release.defaultSummary}
                    as="p"
                    textarea={true}
                    className="font-sans text-xs text-[#2E2E2E]/75 leading-relaxed"
                  />
                </div>

                <div className="border-t border-[#F5F1EB] mt-6 pt-4 flex justify-between items-center text-xs font-bold uppercase tracking-wider text-[#0D1B2A] hover:text-[#C9A84C] cursor-pointer transition duration-150">
                  <span className="font-mono text-[9px] text-[#2E2E2E]/40 font-normal">STREAM: L_PUB</span>
                  <span className="flex items-center gap-1">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Save Panel on Homepage for live edits (always visible even when scrolling) */}
      {isAdmin && (
        <div className="fixed bottom-0 left-0 md:left-64 right-0 bg-[#0D1B2A] text-[#F5F1EB] border-t-2 border-[#C9A84C]/45 py-4 px-6 md:px-10 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.45)] z-50 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isEditMode ? "bg-green-500 animate-pulse" : "bg-[#F5F1EB]/40"}`} />
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#F5F1EB]/85 font-semibold">
              {isEditMode
                ? "Editing Mode Active (Changes save on Save Changes)"
                : "Viewing Site Content (Read-Only Mode)"}
            </span>
          </div>
          <button
            onClick={handleActionClick}
            className="bg-[#C9A84C] hover:bg-white text-[#0D1B2A] font-mono text-xs uppercase font-bold py-2.5 px-6 rounded transition duration-150 border border-transparent hover:border-[#C9A84C]"
          >
            {isEditMode ? "Save Changes" : "Edit Site"}
          </button>
        </div>
      )}
    </main>
  );
}
