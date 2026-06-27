"use client";

import React, { useState } from "react";
import { EditableText } from "./EditableText";
import { X, ArrowUpRight, Award } from "lucide-react";

interface Leader {
  id: number;
  nameKey: string;
  roleKey: string;
  descKey: string;
  bioKey: string;
  defaultName: string;
  defaultRole: string;
  defaultDesc: string;
  defaultBio: string;
}

export function LeadershipGrid() {
  const [activeLeader, setActiveLeader] = useState<Leader | null>(null);

  const leadership: Leader[] = [
    {
      id: 1,
      nameKey: "about.leader.1.name",
      roleKey: "about.leader.1.role",
      descKey: "about.leader.1.desc",
      bioKey: "about.leader.1.bio",
      defaultName: "Alexander N. Lux",
      defaultRole: "Founder & Executive Chairman",
      defaultDesc: "Decades of venture engineering and real estate investment experience. Guiding LXN's long-term macro strategy across industrial sectors.",
      defaultBio: "Alexander N. Lux founded LXN Holdings in 1994 with a vision to build critical infrastructure in regional hubs. Under his leadership, the corporation has expanded from logistics shipping to capital venture management, crossing the ₱2.4B assets milestone. He directs long-term strategy and macro equity placements.",
    },
    {
      id: 2,
      nameKey: "about.leader.2.name",
      roleKey: "about.leader.2.role",
      descKey: "about.leader.2.desc",
      bioKey: "about.leader.2.bio",
      defaultName: "Marcus Aurelius Cruz",
      defaultRole: "Managing Director, Capital",
      defaultDesc: "Directs private equity allocations and corporate bond restructuring. Former structural analyst with global investments portfolio background.",
      defaultBio: "Marcus Aurelius Cruz oversees private equity allocations and corporate bond restructurings under LXN Capital. With over 15 years in risk analysis, he coordinates institutional placements and aligns public-private development partnerships.",
    },
    {
      id: 3,
      nameKey: "about.leader.3.name",
      roleKey: "about.leader.3.role",
      descKey: "about.leader.3.desc",
      bioKey: "about.leader.3.bio",
      defaultName: "Sophia Victoria Reyes",
      defaultRole: "Head of Consumer Brands",
      defaultDesc: "Spearheads operational logistics and commercial expansion of the consumer portfolio. Focused on premium retail distribution nodes.",
      defaultBio: "Sophia Victoria Reyes directs commercial expansion and operational logistics for Lux Consumer Brands. She has spearheaded retail partnerships with major domestic outlets and manages supply chains for lifestyle commodities.",
    },
    {
      id: 4,
      nameKey: "about.leader.4.name",
      roleKey: "about.leader.4.role",
      descKey: "about.leader.4.desc",
      bioKey: "about.leader.4.bio",
      defaultName: "Daniel Vance Lopez",
      defaultRole: "VP of Tech & Innovation",
      defaultDesc: "Monitors digital systems transformation and software incubators. Oversees next-generation web portal frameworks and secure protocols.",
      defaultBio: "Daniel Vance Lopez oversees software incubator programs and digital system transformations under Apex Tech Ventures. He is specialized in secure protocols, database integrity, and optimizing enterprise SaaS systems.",
    },
  ];

  return (
    <div>
      {/* Grid of Bios */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {leadership.map((leader) => (
          <div
            key={leader.id}
            className="bg-white border border-[#C9A84C]/25 hover:border-[#C9A84C]/65 rounded-lg p-6 flex flex-col justify-between shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0D1B2A] text-[#C9A84C] flex items-center justify-center font-serif font-bold text-lg">
                {leader.defaultName.charAt(0)}
              </div>
              <div>
                <EditableText
                  contentKey={leader.nameKey}
                  defaultText={leader.defaultName}
                  as="h3"
                  className="font-serif text-lg font-bold text-[#0D1B2A] group-hover:text-[#C9A84C] transition duration-200"
                />
                <EditableText
                  contentKey={leader.roleKey}
                  defaultText={leader.defaultRole}
                  as="p"
                  className="font-sans text-xs uppercase tracking-wider text-[#C9A84C] font-semibold mt-0.5 font-montserrat"
                />
              </div>
              <EditableText
                contentKey={leader.descKey}
                defaultText={leader.defaultDesc}
                as="p"
                textarea={true}
                className="font-sans text-xs text-[#2E2E2E]/75 leading-relaxed mt-2"
              />
            </div>
            
            <button
              onClick={() => setActiveLeader(leader)}
              className="flex justify-end items-center mt-6 pt-4 border-t border-[#F5F1EB] text-xs text-[#0D1B2A]/40 group-hover:text-[#C9A84C] transition duration-200 w-full text-right"
            >
              <span className="font-sans uppercase tracking-widest text-[9px] font-semibold mr-1 font-montserrat">
                View Biography
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Biography Modal Overlay */}
      {activeLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-[#F5F1EB] border-2 border-[#C9A84C] max-w-xl w-full rounded-lg shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="bg-[#0D1B2A] text-[#F5F1EB] px-8 py-5 flex items-center justify-between border-b border-[#C9A84C]/35">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#C9A84C]" />
                <h3 className="font-serif text-lg font-bold tracking-wide text-white">
                  Executive Dossier
                </h3>
              </div>
              <button
                onClick={() => setActiveLeader(null)}
                className="text-[#F5F1EB]/70 hover:text-white hover:rotate-90 transition duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-8 overflow-y-auto flex flex-col gap-4 text-[#2E2E2E]">
              <div>
                <EditableText
                  contentKey={activeLeader.nameKey}
                  defaultText={activeLeader.defaultName}
                  as="h2"
                  className="font-serif text-2xl font-bold text-[#0D1B2A]"
                />
                <EditableText
                  contentKey={activeLeader.roleKey}
                  defaultText={activeLeader.defaultRole}
                  as="p"
                  className="font-sans text-xs uppercase tracking-wider text-[#C9A84C] font-semibold mt-1 font-montserrat"
                />
              </div>

              <div className="w-full h-px bg-[#0D1B2A]/10 my-1" />

              <div className="flex flex-col gap-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#0D1B2A]/50 font-montserrat">
                  Summary Description
                </span>
                <EditableText
                  contentKey={activeLeader.descKey}
                  defaultText={activeLeader.defaultDesc}
                  as="p"
                  textarea={true}
                  className="font-sans text-sm text-[#2E2E2E] leading-relaxed"
                />
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#0D1B2A]/50 font-montserrat">
                  Full Background & Biography
                </span>
                <EditableText
                  contentKey={activeLeader.bioKey}
                  defaultText={activeLeader.defaultBio}
                  as="p"
                  textarea={true}
                  className="font-sans text-sm text-[#2E2E2E]/80 leading-relaxed italic bg-white p-4 rounded border border-[#0D1B2A]/5"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-[#0D1B2A] px-8 py-4 flex justify-between items-center text-xs font-montserrat text-[#F5F1EB]/50 border-t border-[#C9A84C]/25">
              <span>LXN Holdings Confidential</span>
              <button
                onClick={() => setActiveLeader(null)}
                className="bg-[#C9A84C] hover:bg-[#F5F1EB] text-[#0D1B2A] font-semibold px-4 py-1.5 rounded transition duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
