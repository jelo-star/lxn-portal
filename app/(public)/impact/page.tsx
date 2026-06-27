import React from "react";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { getSiteContent, checkIsAdmin } from "@/lib/supabase/site-content";
import { SiteContentProvider } from "@/components/site-content-provider";
import { EditableText } from "@/components/EditableText";
import {
  Palette,
  GraduationCap,
  Heart,
  Calendar,
  Users,
  Compass,
  ArrowRight,
  HandHelping,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Philanthropy & Social Impact | LXN Holdings",
  description: "Learn about the LXN Arts Foundation cultural programs, events schedule, and LXN Forward educational scholarship metrics.",
};

export default async function ImpactPage() {
  await cookies();
  const content = await getSiteContent();
  const isAdmin = await checkIsAdmin();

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

  return (
    <SiteContentProvider initialContent={content} isAdmin={isAdmin}>
      <main className="min-h-screen bg-[#F5F1EB] text-[#2E2E2E] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-20">
          
          {/* Header Banner */}
          <div className="text-center flex flex-col items-center gap-4">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-semibold font-montserrat">
              Social Investments
            </span>
            <EditableText
              contentKey="impact.hero.title"
              defaultText="Philanthropy & Cultural Custodianship"
              as="h1"
              className="font-serif text-4xl md:text-5xl font-bold text-[#0D1B2A] tracking-tight leading-tight max-w-4xl"
            />
            <EditableText
              contentKey="impact.hero.subtitle"
              defaultText="Nurturing the national fabric through two core avenues: the preservation of local arts and wide-ranging academic scholarship placements."
              as="p"
              className="font-sans text-lg text-[#2E2E2E]/80 max-w-2xl mt-2 leading-relaxed"
            />
            <div className="w-20 h-1 bg-[#C9A84C] mt-6 rounded" />
          </div>

          {/* ==================================================== */}
          {/* PART A: LXN Arts Foundation */}
          {/* ==================================================== */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#0D1B2A]/10 pb-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase font-bold tracking-wider text-[#C9A84C] font-montserrat flex items-center gap-1.5">
                  <Palette className="w-4 h-4" />
                  Preserving Heritage
                </span>
                <EditableText
                  contentKey="impact.arts.title"
                  defaultText="LXN Arts Foundation"
                  as="h2"
                  className="font-serif text-3xl font-bold text-[#0D1B2A]"
                />
              </div>
              <EditableText
                contentKey="impact.arts.subtitle"
                defaultText="Supporting local communities by funding regional craft preservation programs and showcasing visual heritage."
                as="p"
                className="font-sans text-sm text-[#2E2E2E]/70 max-w-md leading-relaxed"
              />
            </div>

            {/* 3-Column Pillar Cards Deck */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pillarPrograms.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    className="bg-white border border-[#C9A84C]/20 rounded-lg p-8 flex flex-col gap-4 shadow-sm hover:border-[#C9A84C]/60 transition duration-300"
                  >
                    <div className="w-10 h-10 bg-[#0D1B2A] text-[#C9A84C] rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <EditableText
                      contentKey={pillar.titleKey}
                      defaultText={pillar.defaultTitle}
                      as="h3"
                      className="font-serif text-lg font-bold text-[#0D1B2A]"
                    />
                    <EditableText
                      contentKey={pillar.descKey}
                      defaultText={pillar.defaultDesc}
                      as="p"
                      textarea={true}
                      className="font-sans text-xs text-[#2E2E2E]/80 leading-relaxed"
                    />
                  </div>
                );
              })}
            </div>

            {/* Interactive Cultural Events Schedule Grid */}
            <div className="bg-white border border-[#C9A84C]/15 rounded-lg p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Calendar className="w-4.5 h-4.5 text-[#C9A84C]" />
                <h3 className="font-serif text-lg font-bold text-[#0D1B2A]">
                  Exhibitions & Events Schedule
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-sans">
                  <thead>
                    <tr className="border-b border-[#0D1B2A]/10 text-[#0D1B2A]/50 font-bold uppercase tracking-wider text-[10px] font-montserrat">
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Event / Exhibition</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0D1B2A]/5">
                    {events.map((evt) => (
                      <tr key={evt.id} className="hover:bg-[#F5F1EB]/40 transition duration-150">
                        <td className="py-4 px-4 font-semibold text-[#C9A84C]">
                          <EditableText contentKey={evt.dateKey} defaultText={evt.defaultDate} />
                        </td>
                        <td className="py-4 px-4 font-serif text-sm font-semibold text-[#0D1B2A]">
                          <EditableText contentKey={evt.nameKey} defaultText={evt.defaultName} />
                        </td>
                        <td className="py-4 px-4 text-[#2E2E2E]/80">
                          <EditableText contentKey={evt.locKey} defaultText={evt.defaultLoc} />
                        </td>
                        <td className="py-4 px-4 text-right font-montserrat uppercase font-semibold text-[9px]">
                          <span className="bg-[#0D1B2A]/5 text-[#0D1B2A] border border-[#0D1B2A]/15 rounded px-2 py-0.5">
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

          {/* ==================================================== */}
          {/* PART B: LXN Forward */}
          {/* ==================================================== */}
          <div className="flex flex-col gap-12 bg-white border border-[#C9A84C]/25 rounded-xl p-8 md:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
              {/* Context Block */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <span className="text-xs uppercase font-bold tracking-wider text-[#C9A84C] font-montserrat flex items-center gap-1.5">
                  <GraduationCap className="w-5 h-5 text-[#C9A84C]" />
                  Educational Placements
                </span>
                <EditableText
                  contentKey="impact.forward.title"
                  defaultText="LXN Forward Scholars Program"
                  as="h2"
                  className="font-serif text-3xl font-bold text-[#0D1B2A]"
                />
                <EditableText
                  contentKey="impact.forward.body"
                  defaultText="Since 2011, LXN Forward has backed provincial youth through comprehensive scholarships. We cover complete academic tuition, housing allowances, and provide post-graduate career pipelines across the 4 key conglomerate divisions."
                  as="p"
                  textarea={true}
                  className="font-sans text-sm text-[#2E2E2E]/85 leading-relaxed"
                />
                
                {/* Metrics Bar */}
                <div className="flex items-center gap-6 mt-4 p-4 bg-[#F5F1EB] rounded-lg border border-[#0D1B2A]/5 max-w-sm">
                  <BookOpen className="w-10 h-10 text-[#C9A84C]" />
                  <div>
                    <EditableText
                      contentKey="impact.forward.metric.val"
                      defaultText="5,200+ Scholars"
                      as="div"
                      className="font-serif text-xl font-extrabold text-[#0D1B2A]"
                    />
                    <EditableText
                      contentKey="impact.forward.metric.label"
                      defaultText="Supported Academic Placements"
                      as="p"
                      className="font-sans text-[10px] uppercase font-bold text-[#2E2E2E]/60 tracking-wider font-montserrat"
                    />
                  </div>
                </div>
              </div>

              {/* Volunteer Inbound Split-CTA Block */}
              <div className="lg:col-span-1 flex flex-col gap-4 bg-[#0D1B2A] text-[#F5F1EB] p-8 rounded-lg border border-[#C9A84C]/35 relative overflow-hidden shadow-inner">
                <div className="absolute right-0 top-0 w-20 h-20 bg-[#C9A84C]/5 rounded-full blur-xl pointer-events-none" />
                <h4 className="font-serif text-lg font-bold text-white mb-2">
                  Volunteer & Partner Portal
                </h4>
                
                {/* CTA Split Action 1 */}
                <div className="flex flex-col gap-1 pb-4 border-b border-[#F5F1EB]/10">
                  <span className="text-[9px] uppercase font-montserrat tracking-widest text-[#C9A84C] font-bold">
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

                {/* CTA Split Action 2 */}
                <div className="flex flex-col gap-1 pt-2">
                  <span className="text-[9px] uppercase font-montserrat tracking-widest text-[#C9A84C] font-bold">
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
      </main>
    </SiteContentProvider>
  );
}
