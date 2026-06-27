import React from "react";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { getSiteContent, checkIsAdmin } from "@/lib/supabase/site-content";
import { SiteContentProvider } from "@/components/site-content-provider";
import { EditableText } from "@/components/EditableText";
import { LeadershipGrid } from "@/components/LeadershipGrid";
import { Users, BookOpen, Target, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Corporate Profile & History | LXN Holdings",
  description: "Learn about the core mission, vision, milestones (1994-2024), and executive leadership team driving growth at LXN Corporation.",
};

export default async function AboutPage() {
  await cookies();
  const content = await getSiteContent();
  const isAdmin = await checkIsAdmin();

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

  return (
    <SiteContentProvider initialContent={content} isAdmin={isAdmin}>
      <main className="min-h-screen bg-[#F5F1EB] text-[#2E2E2E] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-20">
          
          {/* Header Banner */}
          <div className="text-center flex flex-col items-center gap-4">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-semibold font-montserrat">
              Corporate Dossier
            </span>
            <EditableText
              contentKey="about.hero.title"
              defaultText="Institutional Integrity. Multi-Sector Operations."
              as="h1"
              className="font-serif text-4xl md:text-5xl font-bold text-[#0D1B2A] tracking-tight leading-tight max-w-4xl"
            />
            <EditableText
              contentKey="about.hero.subtitle"
              defaultText="For over three decades, LXN Holdings has engineered expansion and value across key structural verticals in the Philippine archipelago."
              as="p"
              className="font-sans text-lg text-[#2E2E2E]/80 max-w-2xl mt-2 leading-relaxed"
            />
            <div className="w-20 h-1 bg-[#C9A84C] mt-6 rounded" />
          </div>

          {/* Mission & Vision Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Mission Box */}
            <div className="bg-white border border-[#C9A84C]/25 rounded-lg p-8 md:p-10 flex flex-col gap-6 shadow-sm hover:shadow-md transition duration-300">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0D1B2A] text-[#C9A84C] rounded-lg">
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
                className="font-sans text-[#2E2E2E]/80 leading-relaxed text-base flex-1"
              />
            </div>

            {/* Vision Box */}
            <div className="bg-white border border-[#C9A84C]/25 rounded-lg p-8 md:p-10 flex flex-col gap-6 shadow-sm hover:shadow-md transition duration-300">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0D1B2A] text-[#C9A84C] rounded-lg">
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
                className="font-sans text-[#2E2E2E]/80 leading-relaxed text-base flex-1"
              />
            </div>
          </div>

          {/* Historical Timeline Section */}
          <div className="bg-white border border-[#C9A84C]/15 rounded-lg p-8 md:p-12 shadow-sm">
            <div className="flex flex-col items-center text-center gap-3 mb-12">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C9A84C] font-semibold font-montserrat">
                <Calendar className="w-4 h-4" />
                <span>Operational Chronicles</span>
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
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#0D1B2A] border-2 border-[#C9A84C] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#C9A84C]" />
                  </div>
                  
                  {/* Timeline Text Block */}
                  <div className="flex flex-col gap-2">
                    <span className="font-serif text-2xl font-bold text-[#C9A84C]">
                      {item.year}
                    </span>
                    <EditableText
                      contentKey={item.titleKey}
                      defaultText={item.defaultTitle}
                      as="h3"
                      className="font-serif text-xl font-semibold text-[#0D1B2A] hover:text-[#C9A84C] transition duration-150"
                    />
                    <EditableText
                      contentKey={item.descKey}
                      defaultText={item.defaultDesc}
                      as="p"
                      textarea={true}
                      className="font-sans text-sm text-[#2E2E2E]/80 leading-relaxed max-w-4xl"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership Section */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C9A84C] font-semibold font-montserrat">
                <Users className="w-4 h-4" />
                <span>Executive Council</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
                Executive Leadership Team
              </h2>
              <div className="w-12 h-0.5 bg-[#C9A84C] mt-2" />
            </div>

            {/* Leadership Bios Client-side Grid */}
            <LeadershipGrid />
          </div>

        </div>
      </main>
    </SiteContentProvider>
  );
}
