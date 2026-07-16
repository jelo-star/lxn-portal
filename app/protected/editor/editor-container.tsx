"use client";

import React, { useState, createContext, useContext } from "react";
import { useSiteContent } from "@/components/site-content-provider";
import { Layout, Database, Award, Clock, Briefcase, Save, ShieldAlert, CheckCircle, Edit } from "lucide-react";

const EditorEditingContext = createContext<{ isEditing: boolean }>({ isEditing: false });

interface EditorFieldProps {
  contentKey: string;
  defaultText: string;
  label: string;
  textarea?: boolean;
  isAuthorized: boolean;
  pendingChanges: Record<string, string>;
  onFieldChange: (key: string, value: string) => void;
}

function EditorField({
  contentKey,
  defaultText,
  label,
  textarea = false,
  isAuthorized,
  pendingChanges,
  onFieldChange,
}: EditorFieldProps) {
  const { content } = useSiteContent();
  const { isEditing } = useContext(EditorEditingContext);
  const isFieldEditable = isAuthorized && isEditing;
  const valueFromContext = content?.[contentKey] ?? defaultText;
  const currentVal = pendingChanges[contentKey] !== undefined ? pendingChanges[contentKey] : valueFromContext;

  const isChanged = pendingChanges[contentKey] !== undefined && pendingChanges[contentKey] !== valueFromContext;

  return (
    <div className="flex flex-col gap-1 border-b border-[#0D1B2A]/5 pb-4 last:border-b-0 last:pb-0">
      <div className="flex justify-between items-center">
        <label className="text-[10px] font-mono text-[#0D1B2A] uppercase font-bold tracking-wider flex items-center gap-1.5">
          {label}
          {isChanged && (
            <span className="text-[8px] bg-[#C9A84C]/25 text-[#C9A84C] px-1.5 py-0.5 rounded font-mono font-normal tracking-normal uppercase">
              Modified
            </span>
          )}
        </label>
        <span className="text-[8px] font-mono text-[#2E2E2E]/40">Key: {contentKey}</span>
      </div>

      {!isFieldEditable ? (
        <div className="bg-[#F5F1EB]/50 border border-[#0D1B2A]/10 rounded px-3 py-2 text-xs text-[#2E2E2E]/70 min-h-[36px] flex items-center">
          {valueFromContext || <em className="text-gray-400">Empty</em>}
        </div>
      ) : textarea ? (
        <textarea
          value={currentVal}
          onChange={(e) => onFieldChange(contentKey, e.target.value)}
          className={`bg-white border focus:ring-1 rounded px-3 py-2 text-xs text-[#2E2E2E] outline-none transition duration-150 resize-y min-h-[80px] ${
            isChanged
              ? "border-[#C9A84C] focus:border-[#C9A84C] focus:ring-[#C9A84C]/35"
              : "border-[#0D1B2A]/15 hover:border-[#C9A84C]/60 focus:border-[#C9A84C] focus:ring-[#C9A84C]/35"
          }`}
          placeholder={defaultText}
        />
      ) : (
        <input
          type="text"
          value={currentVal}
          onChange={(e) => onFieldChange(contentKey, e.target.value)}
          className={`bg-white border focus:ring-1 rounded px-3 py-2 text-xs text-[#2E2E2E] outline-none transition duration-150 ${
            isChanged
              ? "border-[#C9A84C] focus:border-[#C9A84C] focus:ring-[#C9A84C]/35"
              : "border-[#0D1B2A]/15 hover:border-[#C9A84C]/60 focus:border-[#C9A84C] focus:ring-[#C9A84C]/35"
          }`}
          placeholder={defaultText}
        />
      )}
    </div>
  );
}

interface EditorContainerProps {
  isAuthorized: boolean;
}

export function EditorContainer({ isAuthorized }: EditorContainerProps) {
  const { pendingChanges, setPendingValue, savePendingChanges } = useSiteContent();
  const [activeTab, setActiveTab] = useState<string>("hero");
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleFieldChange = (key: string, value: string) => {
    setPendingValue(key, value);
  };

  const handleSaveAll = async () => {
    if (Object.keys(pendingChanges).length === 0 || isSaving || !isAuthorized) return;
    setIsSaving(true);
    try {
      await savePendingChanges();
      setIsSaved(true);
      setIsEditing(false);
      setTimeout(() => setIsSaved(false), 2500);
    } catch (err) {
      console.error("Failed to commit site changes:", err);
    }
    setIsSaving(false);
  };

  const handleActionClick = () => {
    if (!isEditing) {
      setIsEditing(true);
    } else {
      if (Object.keys(pendingChanges).length > 0) {
        handleSaveAll();
      } else {
        setIsEditing(false);
      }
    }
  };

  const changesCount = Object.keys(pendingChanges).length;

  const tabs = [
    { id: "hero", label: "Hero & Stats", icon: Layout },
    { id: "divisions", label: "Operating Sectors", icon: Database },
    { id: "about", label: "Mission & History", icon: Clock },
    { id: "impact", label: "Social Impact", icon: Award },
    { id: "careers", label: "Inquiry & Careers", icon: Briefcase },
  ];

  return (
    <EditorEditingContext.Provider value={{ isEditing }}>
      <div className="flex flex-col min-h-[60vh] pb-24 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        {/* Sidebar Tabs Selection */}
        <div className="lg:col-span-3 flex flex-col gap-2 border-b lg:border-b-0 lg:border-r border-[#0D1B2A]/10 pb-6 lg:pb-0 lg:pr-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded text-left text-xs font-mono uppercase tracking-wider font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-[#C9A84C] text-[#0D1B2A] shadow-md"
                    : "text-[#2E2E2E]/80 hover:bg-[#0D1B2A]/5 hover:text-[#0D1B2A]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Categories Forms Box */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {/* Tab 1: Hero & Stats */}
          {activeTab === "hero" && (
            <div className="bg-[#F5F1EB]/30 border border-[#0D1B2A]/10 rounded-lg p-6 flex flex-col gap-6">
              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2">
                Hero Section Branding
              </h3>
              
              <div className="flex flex-col gap-4">
                <EditorField
                  contentKey="home.hero.title"
                  defaultText="Building Value Through Strategic Investments"
                  label="Hero Main Title (Serif Heading)"
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />
                <EditorField
                  contentKey="home.hero.subtitle"
                  defaultText="We invest in businesses that shape the future across multiple industries. LXN Holdings coordinates capital allocations to build lasting regional value."
                  label="Hero Subtitle Paragraph (Sans)"
                  textarea={true}
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />
              </div>

              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2 mt-4">
                Core Performance Metrics
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Metric 1 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">METRIC_01: HERITAGE</span>
                  <EditorField
                    contentKey="home.stats.years.num"
                    defaultText="30+"
                    label="Stat Number"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.years.label"
                    defaultText="Years of Heritage"
                    label="Stat Label"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.years.desc"
                    defaultText="Directing macro industrial developments and capital expansion since 1994."
                    label="Stat Description Paragraph"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Metric 2 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">METRIC_02: VERTICALS</span>
                  <EditorField
                    contentKey="home.stats.verticals.num"
                    defaultText="4"
                    label="Stat Number"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.verticals.label"
                    defaultText="Core Verticals"
                    label="Stat Label"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.verticals.desc"
                    defaultText="Operating across Real Estate, Capital Markets, Consumer Brands, and Tech."
                    label="Stat Description Paragraph"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Metric 3 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">METRIC_03: EMPLOYEES</span>
                  <EditorField
                    contentKey="home.stats.employees.num"
                    defaultText="12,000+"
                    label="Stat Number"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.employees.label"
                    defaultText="Employees Nationwide"
                    label="Stat Label"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.employees.desc"
                    defaultText="Nurturing domestic engineering, retail, and technological talents."
                    label="Stat Description Paragraph"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Metric 4 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">METRIC_04: CAPITAL</span>
                  <EditorField
                    contentKey="home.stats.investment.num"
                    defaultText="₱2.4B"
                    label="Stat Number"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.investment.label"
                    defaultText="Investment Matrix"
                    label="Stat Label"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.stats.investment.desc"
                    defaultText="Capital structured assets and allocations across Southeast Asian nodes."
                    label="Stat Description Paragraph"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Sector Operating Divisions */}
          {activeTab === "divisions" && (
            <div className="bg-[#F5F1EB]/30 border border-[#0D1B2A]/10 rounded-lg p-6 flex flex-col gap-6">
              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2">
                Operating Sector Divisions
              </h3>

              <div className="flex flex-col gap-8">
                {/* Sector 1 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">DIVISION_01: REAL ESTATE</span>
                  <EditorField
                    contentKey="home.sub.realestate.title"
                    defaultText="LXN Real Estate Corp."
                    label="Division Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.realestate.tagline"
                    defaultText="Logistics Parks & Commercial Spaces"
                    label="Division Tagline"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.realestate.desc"
                    defaultText="Secures prime real estate portfolios, high-capacity warehousing facilities, and sustainable urban commercial districts in major regional corridors."
                    label="Division Overview"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Sector 2 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">DIVISION_02: CAPITAL PARTNERS</span>
                  <EditorField
                    contentKey="home.sub.capital.title"
                    defaultText="LXN Capital Partners"
                    label="Division Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.capital.tagline"
                    defaultText="Venture Equity & Private Wealth"
                    label="Division Tagline"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.capital.desc"
                    defaultText="Allocates late-stage equity financing, manages public-private partnerships, and handles structured bond offerings for infrastructural growth."
                    label="Division Overview"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Sector 3 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">DIVISION_03: CONSUMER BRANDS</span>
                  <EditorField
                    contentKey="home.sub.consumer.title"
                    defaultText="Lux Consumer Brands"
                    label="Division Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.consumer.tagline"
                    defaultText="Premium Retail & Wellness Logistics"
                    label="Division Tagline"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.consumer.desc"
                    defaultText="Manages exclusive retail distribution pathways, logistics storage infrastructure, and premium lifestyle commodities across major department stores."
                    label="Division Overview"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Sector 4 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">DIVISION_04: APEX TECH</span>
                  <EditorField
                    contentKey="home.sub.tech.title"
                    defaultText="Apex Tech Ventures"
                    label="Division Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.tech.tagline"
                    defaultText="Enterprise SaaS & AI Incubators"
                    label="Division Tagline"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="home.sub.tech.desc"
                    defaultText="Backs high-performance software start-ups, builds next-generation APIs, and implements secure zero-trust corporate portal ecosystems."
                    label="Division Overview"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Mission, Vision & Chronological Timeline */}
          {activeTab === "about" && (
            <div className="bg-[#F5F1EB]/30 border border-[#0D1B2A]/10 rounded-lg p-6 flex flex-col gap-6">
              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2">
                Mission & Vision Blueprints
              </h3>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <EditorField
                    contentKey="about.hero.title"
                    defaultText="Institutional Integrity. Multi-Sector Operations."
                    label="About Section Header"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="about.hero.subtitle"
                    defaultText="For over three decades, LXN Holdings has engineered expansion and value across key structural verticals in the Philippine archipelago."
                    label="About Section Subtitle"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <EditorField
                    contentKey="about.mission.heading"
                    defaultText="Our Institutional Mission"
                    label="Mission Block Header"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="about.mission.body"
                    defaultText="To build and sustain premier operational assets in critical sectors including real estate, finance, retail, and tech—ensuring capital stability and consistent expansion for stakeholders while nurturing domestic talent."
                    label="Mission Paragraph Text"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <EditorField
                    contentKey="about.vision.heading"
                    defaultText="Our Long-term Vision"
                    label="Vision Block Header"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="about.vision.body"
                    defaultText="To serve as the primary investment framework connecting global capital opportunities with localized operating platforms, raising baseline metrics across emerging technologies and infrastructure."
                    label="Vision Paragraph Text"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2 mt-4">
                Historical Chronicles (Timeline Milestones)
              </h3>

              <div className="flex flex-col gap-6">
                {/* Year 1994 */}
                <div className="flex flex-col gap-3 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-serif text-lg font-bold text-[#C9A84C]">YEAR 1994</span>
                  <EditorField
                    contentKey="about.timeline.1994.title"
                    defaultText="Conglomerate Incorporation"
                    label="Milestone Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="about.timeline.1994.desc"
                    defaultText="Established by Alexander N. Lux in Manila as a private venture incubator for logistics and regional shipping nodes."
                    label="Milestone Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Year 2004 */}
                <div className="flex flex-col gap-3 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-serif text-lg font-bold text-[#C9A84C]">YEAR 2004</span>
                  <EditorField
                    contentKey="about.timeline.2004.title"
                    defaultText="Real Estate & Asset Expansion"
                    label="Milestone Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="about.timeline.2004.desc"
                    defaultText="Secured prime logistics hubs and commercial property parcels. Initiated private asset placements under LXN Capital."
                    label="Milestone Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Year 2014 */}
                <div className="flex flex-col gap-3 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-serif text-lg font-bold text-[#C9A84C]">YEAR 2014</span>
                  <EditorField
                    contentKey="about.timeline.2014.title"
                    defaultText="Consumer & Tech Diversification"
                    label="Milestone Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="about.timeline.2014.desc"
                    defaultText="Launched consumer brand retail channels and established Apex Tech Ventures to seed high-growth software enterprises."
                    label="Milestone Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Year 2024 */}
                <div className="flex flex-col gap-3 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-serif text-lg font-bold text-[#C9A84C]">YEAR 2024</span>
                  <EditorField
                    contentKey="about.timeline.2024.title"
                    defaultText="Platform Digitization & ₱2.4B Matrix"
                    label="Milestone Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="about.timeline.2024.desc"
                    defaultText="Aggregated core operations under a secure central portal. Capital structure assets cross the ₱2.4B threshold."
                    label="Milestone Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Philanthropy, Arts & Forward Scholars */}
          {activeTab === "impact" && (
            <div className="bg-[#F5F1EB]/30 border border-[#0D1B2A]/10 rounded-lg p-6 flex flex-col gap-6">
              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2">
                Philanthropy & Social Impact
              </h3>

              <div className="flex flex-col gap-4">
                <EditorField
                  contentKey="impact.hero.title"
                  defaultText="Philanthropy & Cultural Custodianship"
                  label="Impact Section Main Title"
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />
                <EditorField
                  contentKey="impact.hero.subtitle"
                  defaultText="Nurturing the national fabric through two core avenues: the preservation of local arts and wide-ranging academic scholarship placements."
                  label="Impact Section Subtitle Description"
                  textarea={true}
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />
              </div>

              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2 mt-4">
                LXN Arts Foundation
              </h3>

              <div className="flex flex-col gap-4">
                <EditorField
                  contentKey="impact.arts.title"
                  defaultText="LXN Arts Foundation"
                  label="Foundation Name Title"
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />
                <EditorField
                  contentKey="impact.arts.subtitle"
                  defaultText="Supporting local communities by funding regional craft preservation programs and showcasing visual heritage."
                  label="Foundation Summary Subtitle"
                  textarea={true}
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />
              </div>

              <h4 className="font-serif text-sm font-bold text-[#0D1B2A] mt-2">
                Foundation Pillars
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Pillar 1 */}
                <div className="flex flex-col gap-3 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">PILLAR_01</span>
                  <EditorField
                    contentKey="impact.arts.pillar1.title"
                    defaultText="Heritage Preservation Projects"
                    label="Pillar Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="impact.arts.pillar1.desc"
                    defaultText="Sponsoring archival documentation, regional language preservation workshops, and restoration efforts for physical indigenous textiles and looms."
                    label="Pillar Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Pillar 2 */}
                <div className="flex flex-col gap-3 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">PILLAR_02</span>
                  <EditorField
                    contentKey="impact.arts.pillar2.title"
                    defaultText="Fine Arts Scholarships"
                    label="Pillar Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="impact.arts.pillar2.desc"
                    defaultText="Directing financial grants to talented provincial youth pursuing academic degrees in sculpture, oil painting, and traditional instruments."
                    label="Pillar Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Pillar 3 */}
                <div className="flex flex-col gap-3 border border-[#0D1B2A]/10 rounded-lg p-4 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">PILLAR_03</span>
                  <EditorField
                    contentKey="impact.arts.pillar3.title"
                    defaultText="Community Galleries Network"
                    label="Pillar Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="impact.arts.pillar3.desc"
                    defaultText="Establishing dedicated regional exhibition halls that showcase local artists, ensuring access and zero exhibition fees for domestic painters."
                    label="Pillar Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2 mt-6">
                LXN Forward Scholars
              </h3>

              <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                <EditorField
                  contentKey="impact.forward.title"
                  defaultText="LXN Forward Scholars Program"
                  label="Scholars Program Title"
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />
                <EditorField
                  contentKey="impact.forward.body"
                  defaultText="Since 2011, LXN Forward has backed provincial youth through comprehensive scholarships. We cover complete academic tuition, housing allowances, and provide post-graduate career pipelines across the 4 key conglomerate divisions."
                  label="Scholars Program Details"
                  textarea={true}
                  isAuthorized={isAuthorized}
                  pendingChanges={pendingChanges}
                  onFieldChange={handleFieldChange}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 border-t border-[#0D1B2A]/5 pt-4">
                  <EditorField
                    contentKey="impact.forward.metric.val"
                    defaultText="5,200+ Scholars"
                    label="Scholars Metric Value"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="impact.forward.metric.label"
                    defaultText="Supported Academic Placements"
                    label="Scholars Metric Label"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 5: Inquiry & Careers Accordion slots */}
          {activeTab === "careers" && (
            <div className="bg-[#F5F1EB]/30 border border-[#0D1B2A]/10 rounded-lg p-6 flex flex-col gap-6">
              <h3 className="font-serif text-lg font-bold text-[#0D1B2A] border-b border-[#0D1B2A]/10 pb-2">
                Operational Career Opportunities
              </h3>

              <div className="flex flex-col gap-8">
                {/* Job 1 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">SLOT_01: SENIOR ROLE</span>
                  <EditorField
                    contentKey="contact.job.1.title"
                    defaultText="Senior Investment Analyst"
                    label="Role Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.1.dept"
                    defaultText="LXN Capital Partners"
                    label="Role Department"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.1.exp"
                    defaultText="5+ Years Experience Required"
                    label="Experience Requirements"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.1.desc"
                    defaultText="Seeking a seasoned financial analyst to evaluate late-stage private equity placements and structure bond offerings. Candidates must possess deep familiarity with local Southeast Asian growth markets and corporate risk analysis."
                    label="Role Qualifications Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Job 2 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">SLOT_02: OPERATIONS ROLE</span>
                  <EditorField
                    contentKey="contact.job.2.title"
                    defaultText="Operations Coordinator"
                    label="Role Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.2.dept"
                    defaultText="Lux Consumer Brands"
                    label="Role Department"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.2.exp"
                    defaultText="3+ Years Experience Required"
                    label="Experience Requirements"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.2.desc"
                    defaultText="Direct supply chain logistics and retail coordination for wellness products across regional outlets. Experience in modern logistics distribution channels and ERP dashboard management is highly valued."
                    label="Role Qualifications Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>

                {/* Job 3 */}
                <div className="flex flex-col gap-4 border border-[#0D1B2A]/10 rounded-lg p-5 bg-white">
                  <span className="font-mono text-[9px] text-[#C9A84C] font-bold">SLOT_03: INFRASTRUCTURE ROLE</span>
                  <EditorField
                    contentKey="contact.job.3.title"
                    defaultText="Logistics Infrastructure Engineer"
                    label="Role Title"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.3.dept"
                    defaultText="LXN Real Estate Corp."
                    label="Role Department"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.3.exp"
                    defaultText="4+ Years Experience Required"
                    label="Experience Requirements"
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                  <EditorField
                    contentKey="contact.job.3.desc"
                    defaultText="Develop commercial warehouse parks and modern office infrastructure. Focuses on regional structural engineering blueprints and eco-certified construction parameters near regional airports."
                    label="Role Qualifications Description"
                    textarea={true}
                    isAuthorized={isAuthorized}
                    pendingChanges={pendingChanges}
                    onFieldChange={handleFieldChange}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Save Action Bar (Always visible at the bottom of the editor view, even during scroll) */}
      <div className="fixed bottom-0 left-0 md:left-64 right-0 bg-[#0d1b2a] text-[#F5F1EB] border-t-2 border-[#C9A84C]/45 py-4 px-6 md:px-10 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.45)] z-50 animate-in slide-in-from-bottom duration-300">
        
        {/* Status message */}
        <div className="flex items-center gap-2">
          {isEditing ? (
            changesCount > 0 ? (
              <>
                <ShieldAlert className="w-5 h-5 text-[#C9A84C] animate-pulse" />
                <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#C9A84C]">
                  {changesCount} Unsaved Site Modification(s) Detected
                </span>
              </>
            ) : isSaved ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-green-400">
                  All modifications committed successfully!
                </span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#F5F1EB]/85">
                  Editing Mode Active (Changes save on Save Changes)
                </span>
              </>
            )
          ) : isSaved ? (
            <>
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-green-400">
                All modifications committed successfully!
              </span>
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5 text-[#F5F1EB]/40" />
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#F5F1EB]/40">
                Viewing Portal Content (Read-Only Mode)
              </span>
            </>
          )}
        </div>

        {/* Global Action Button */}
        <button
          onClick={handleActionClick}
          disabled={isSaving || !isAuthorized}
          className={`flex items-center gap-2 px-6 py-2.5 rounded font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 border ${
            isSaved
              ? "bg-green-700 hover:bg-green-600 text-white border-green-500"
              : !isEditing
              ? "bg-[#C9A84C] hover:bg-white hover:text-[#0D1B2A] text-[#0D1B2A] border-transparent hover:shadow-[0_0_15px_rgba(201,168,76,0.35)]"
              : changesCount === 0
              ? "bg-transparent text-[#C9A84C] border-[#C9A84C] hover:bg-[#C9A84C]/10"
              : "bg-[#C9A84C] hover:bg-white hover:text-[#0D1B2A] text-[#0D1B2A] border-transparent hover:shadow-[0_0_15px_rgba(201,168,76,0.35)]"
          }`}
        >
          {isEditing ? (
            <>
              <Save className="w-4 h-4" />
              <span>
                {isSaving ? "Syncing..." : isSaved ? "Committed" : "Save Changes"}
              </span>
            </>
          ) : (
            <>
              <Edit className="w-4 h-4" />
              <span>Edit Content</span>
            </>
          )}
        </button>
      </div>
    </div>
    </EditorEditingContext.Provider>
  );
}
