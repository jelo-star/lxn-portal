"use client";

import React, { useState } from "react";
import { EditableText } from "./EditableText";
import { ChevronDown, ChevronUp, Briefcase, MapPin, Calendar } from "lucide-react";

interface Job {
  id: number;
  titleKey: string;
  deptKey: string;
  expKey: string;
  descKey: string;
  defaultTitle: string;
  defaultDept: string;
  defaultExp: string;
  defaultDesc: string;
}

export function CareersAccordion() {
  const [openJobId, setOpenJobId] = useState<number | null>(null);

  const jobs: Job[] = [
    {
      id: 1,
      titleKey: "contact.job.1.title",
      deptKey: "contact.job.1.dept",
      expKey: "contact.job.1.exp",
      descKey: "contact.job.1.desc",
      defaultTitle: "Senior Investment Analyst",
      defaultDept: "LXN Capital Partners",
      defaultExp: "5+ Years Experience Required",
      defaultDesc: "Seeking a seasoned financial analyst to evaluate late-stage private equity placements and structure bond offerings. Candidates must possess deep familiarity with local Southeast Asian growth markets and corporate risk analysis.",
    },
    {
      id: 2,
      titleKey: "contact.job.2.title",
      deptKey: "contact.job.2.dept",
      expKey: "contact.job.2.exp",
      descKey: "contact.job.2.desc",
      defaultTitle: "Operations Coordinator",
      defaultDept: "Lux Consumer Brands",
      defaultExp: "3+ Years Experience Required",
      defaultDesc: "Direct supply chain logistics and retail coordination for wellness products across regional outlets. Experience in modern logistics distribution channels and ERP dashboard management is highly valued.",
    },
    {
      id: 3,
      titleKey: "contact.job.3.title",
      deptKey: "contact.job.3.dept",
      expKey: "contact.job.3.exp",
      descKey: "contact.job.3.desc",
      defaultTitle: "Logistics Infrastructure Engineer",
      defaultDept: "LXN Real Estate Corp.",
      defaultExp: "4+ Years Experience Required",
      defaultDesc: "Develop commercial warehouse parks and modern office infrastructure. Focuses on regional structural engineering blueprints and eco-certified construction parameters near regional airports.",
    },
  ];

  const toggleJob = (id: number) => {
    setOpenJobId(openJobId === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {jobs.map((job) => {
        const isOpen = openJobId === job.id;
        return (
          <div
            key={job.id}
            className="border border-[#C9A84C]/20 bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300"
          >
            {/* Accordion Trigger Header */}
            <button
              onClick={() => toggleJob(job.id)}
              className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-[#F5F1EB]/30 transition duration-150"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#0D1B2A] text-[#C9A84C] rounded-lg">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <EditableText
                    contentKey={job.titleKey}
                    defaultText={job.defaultTitle}
                    as="h4"
                    className="font-serif text-base font-bold text-[#0D1B2A]"
                  />
                  <div className="flex flex-wrap gap-x-4 gap-y-1 items-center mt-1 text-[10px] font-sans text-[#2E2E2E]/60 uppercase tracking-wider font-semibold font-montserrat">
                    <span className="text-[#C9A84C]">
                      <EditableText contentKey={job.deptKey} defaultText={job.defaultDept} />
                    </span>
                    <span>&bull;</span>
                    <span>
                      <EditableText contentKey={job.expKey} defaultText={job.defaultExp} />
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-[#C9A84C] ml-4">
                {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </div>
            </button>

            {/* Accordion Content Details */}
            {isOpen && (
              <div className="p-6 border-t border-[#F5F1EB] bg-[#F5F1EB]/10 animate-in slide-in-from-top duration-200">
                <div className="flex flex-col gap-3">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-[#0D1B2A]/50 font-montserrat">
                    Role Summary & Qualifications
                  </span>
                  <EditableText
                    contentKey={job.descKey}
                    defaultText={job.defaultDesc}
                    as="p"
                    textarea={true}
                    className="font-sans text-xs text-[#2E2E2E]/85 leading-relaxed"
                  />
                  <div className="flex justify-end mt-4">
                    <button className="bg-[#0D1B2A] hover:bg-[#C9A84C] hover:text-[#0D1B2A] text-white font-montserrat uppercase tracking-wider text-[9px] font-semibold px-4 py-2 rounded transition duration-200">
                      Submit Credentials Form
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
