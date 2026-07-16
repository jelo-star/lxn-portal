"use client";

import React, { useState, useEffect, MouseEvent, TouchEvent } from "react";
import { ArrowLeft, ArrowRight, Building2, TrendingUp, ShoppingBag, Cpu, ShieldCheck } from "lucide-react";
import { useSiteContent } from "./site-content-provider";
import { EditableText } from "./EditableText";

interface CarouselItem {
  id: string;
  titleKey: string;
  taglineKey: string;
  descKey: string;
  defaultTitle: string;
  defaultTagline: string;
  defaultDesc: string;
  icon: React.ElementType;
  code: string;
  color: string;
  statLabel: string;
  statVal: string;
}

export function RotatingCarousel() {
  let isEditMode = false;
  let cmsContent: Record<string, string> = {};
  
  try {
    const siteContent = useSiteContent();
    isEditMode = siteContent?.isEditMode || false;
    cmsContent = siteContent?.content || {};
  } catch {
    isEditMode = false;
    cmsContent = {};
  }

  const items: CarouselItem[] = [
    {
      id: "realestate",
      titleKey: "home.sub.realestate.title",
      taglineKey: "home.sub.realestate.tagline",
      descKey: "home.sub.realestate.desc",
      defaultTitle: "LXN Real Estate Corp.",
      defaultTagline: "Logistics Parks & Commercial Spaces",
      defaultDesc: "Secures prime real estate portfolios, high-capacity warehousing facilities, and sustainable urban commercial districts in major regional corridors.",
      icon: Building2,
      code: "NODE_RE_01",
      color: "#C9A84C",
      statLabel: "Assets Managed",
      statVal: "₱1.2B (42 Sites)",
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
      code: "NODE_CP_02",
      color: "#C9A84C",
      statLabel: "Capital AUM",
      statVal: "₱2.4B (18 Portfolios)",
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
      code: "NODE_CB_03",
      color: "#C9A84C",
      statLabel: "Retail Outlets",
      statVal: "150+ Outlets (12M/yr)",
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
      code: "NODE_TV_04",
      color: "#C9A84C",
      statLabel: "Seeded Ventures",
      statVal: "24 Startups (120M API/mo)",
    },
  ];

  // Carousel angles: index * 90 degrees
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);
  const [currentDragOffset, setCurrentDragOffset] = useState<number>(0);
  const [isAutoSpin, setIsAutoSpin] = useState<boolean>(false);

  // Sync index calculation with rotation angle
  useEffect(() => {
    const normalizedAngle = ((Math.round(rotationAngle / 90) % 4) + 4) % 4;
    const index = (4 - normalizedAngle) % 4;
    setActiveIndex(index);
  }, [rotationAngle]);

  // Auto rotation loop
  useEffect(() => {
    if (!isAutoSpin || isDragging || isEditMode) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => prev - 90);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoSpin, isDragging, isEditMode]);

  // Handle Drag/Swipe - Mouse Events
  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (isEditMode) return;
    setIsDragging(true);
    setStartX(e.clientX);
    setCurrentDragOffset(0);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging || isEditMode) return;
    const deltaX = e.clientX - startX;
    setCurrentDragOffset(deltaX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(currentDragOffset) > 40) {
      if (currentDragOffset > 0) {
        setRotationAngle((prev) => Math.round((prev + 90) / 90) * 90);
      } else {
        setRotationAngle((prev) => Math.round((prev - 90) / 90) * 90);
      }
    } else {
      setRotationAngle((prev) => Math.round(prev / 90) * 90);
    }
    setCurrentDragOffset(0);
  };

  // Handle Drag/Swipe - Touch Events for Mobile
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (isEditMode || e.touches.length === 0) return;
    setIsDragging(true);
    setStartX(e.touches[0]!.clientX);
    setCurrentDragOffset(0);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!isDragging || isEditMode || e.touches.length === 0) return;
    const deltaX = e.touches[0]!.clientX - startX;
    setCurrentDragOffset(deltaX);
  };

  const rotateTo = (index: number) => {
    const currentNormalized = ((Math.round(rotationAngle / 90) % 4) + 4) % 4;
    const targetNormalized = (4 - index) % 4;
    
    let diff = targetNormalized - currentNormalized;
    if (diff > 2) diff -= 4;
    if (diff < -2) diff += 4;
    
    setRotationAngle((prev) => prev + diff * 90);
  };

  // Snapped target angle including drag feedback
  const displayedAngle = rotationAngle + (isDragging ? (currentDragOffset / 300) * 90 : 0);

  // FALLBACK EDIT MODE LAYOUT: Flat grid to easily click and write content
  if (isEditMode) {
    return (
      <div className="flex flex-col gap-8 w-full">
        <div className="bg-[#0D1B2A]/10 border border-[#C9A84C]/30 rounded-lg p-4 text-center text-xs font-mono text-[#0D1B2A]">
          ⚠️ LIVE EDIT MODE ACTIVE: 3D Rotating cylinder flattened for direct content editing.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white border border-[#C9A84C]/30 rounded-lg p-6 flex flex-col gap-3 shadow"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#0D1B2A] text-[#C9A84C] rounded">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <EditableText
                      contentKey={item.titleKey}
                      defaultText={item.defaultTitle}
                      as="h3"
                      className="font-serif text-lg font-bold text-[#0D1B2A]"
                    />
                    <EditableText
                      contentKey={item.taglineKey}
                      defaultText={item.defaultTagline}
                      as="p"
                      className="font-sans text-xs uppercase tracking-wider text-[#C9A84C] font-semibold mt-0.5"
                    />
                  </div>
                </div>
                <EditableText
                  contentKey={item.descKey}
                  defaultText={item.defaultDesc}
                  as="p"
                  textarea={true}
                  className="font-sans text-xs text-[#2E2E2E]/80 leading-relaxed flex-1 mt-2"
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active item details resolved dynamically from CMS database context
  const activeItemObj = items[activeIndex]!;
  const activeTitle = cmsContent[activeItemObj.titleKey] ?? activeItemObj.defaultTitle;
  const activeTagline = cmsContent[activeItemObj.taglineKey] ?? activeItemObj.defaultTagline;

  return (
    <div className="w-full flex flex-col items-center select-none py-4">
      
      {/* 3D Viewport Box */}
      <div 
        className="w-full max-w-lg h-[360px] md:h-[420px] flex items-center justify-center overflow-visible relative cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        style={{ perspective: "1200px" }}
      >
        {/* Orbital HUD Guidelines */}
        <div className="absolute w-[500px] h-[100px] border border-[#C9A84C]/10 rounded-full pointer-events-none transform -rotate-x-12 translate-y-16" 
          style={{ transform: "rotateX(75deg)" }}
        />
        <div className="absolute w-[560px] h-[160px] border border-dashed border-[#C9A84C]/5 rounded-full pointer-events-none transform -rotate-x-12 translate-y-16" 
          style={{ transform: "rotateX(75deg)" }}
        />

        {/* Dynamic 3D Cylinder Container */}
        <div 
          className="relative w-64 h-[280px] md:w-72 md:h-[320px] transition-transform duration-500 ease-out"
          style={{ 
            transformStyle: "preserve-3d", 
            transform: `rotateY(${displayedAngle}deg) rotateX(-5deg)`,
          }}
        >
          {items.map((item, idx) => {
            const Icon = item.icon;
            
            const cardAngle = idx * 90;
            const angleFromFront = ((displayedAngle + cardAngle) % 360 + 360) % 360;
            const isFront = angleFromFront < 45 || angleFromFront > 315;
            
            // Resolve data details dynamically from CMS database context to prevent hardcoded leaks
            const titleValue = cmsContent[item.titleKey] ?? item.defaultTitle;
            const taglineValue = cmsContent[item.taglineKey] ?? item.defaultTagline;
            const descValue = cmsContent[item.descKey] ?? item.defaultDesc;

            return (
              <div
                key={item.id}
                className="absolute inset-0 bg-[#0D1B2A] text-[#F5F1EB] rounded-xl border p-6 flex flex-col justify-between shadow-2xl transition-all duration-500 ease-out"
                style={{
                  transform: `rotateY(${cardAngle}deg) translateZ(240px) md:translateZ(280px)`,
                  backfaceVisibility: "hidden",
                  borderColor: isFront ? "#C9A84C" : "rgba(201, 168, 76, 0.15)",
                  opacity: isFront ? 1 : 0.25,
                  transformStyle: "preserve-3d",
                  boxShadow: isFront ? "0 0 30px rgba(201, 168, 76, 0.25)" : "none",
                  filter: isFront ? "blur(0px)" : "blur(2px)",
                }}
              >
                {/* HUD Laser grid on active card */}
                {isFront && (
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_bottom,#C9A84C_1px,transparent_1px)] bg-[size:100%_8px] pointer-events-none rounded-xl animate-pulse" />
                )}

                {/* Card Header */}
                <div className="flex flex-col gap-2 transform-style: preserve-3d" style={{ transform: "translateZ(30px)" }}>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] rounded-lg">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[9px] text-[#C9A84C] font-bold border border-[#C9A84C]/20 px-2 py-0.5 rounded">
                      {item.code}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-lg md:text-xl font-bold tracking-wide mt-2 text-white leading-tight">
                    {titleValue}
                  </h3>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[#C9A84C] font-bold">
                    {taglineValue}
                  </p>
                </div>

                {/* Card Description */}
                <p className="font-sans text-[11px] text-[#F5F1EB]/75 leading-relaxed flex-1 mt-4" style={{ transform: "translateZ(10px)" }}>
                  {descValue}
                </p>

                {/* Card Footer */}
                <div className="border-t border-[#F5F1EB]/10 pt-4 flex justify-between items-center text-[10px] font-mono text-[#F5F1EB]/50" style={{ transform: "translateZ(20px)" }}>
                  <span>SYS_CH: ONLINE</span>
                  <div className="flex items-center gap-1 text-[#C9A84C]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>SECURE</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Control Panel underneath the Cylinder */}
      <div className="flex flex-col items-center gap-4 mt-6 z-10 w-full max-w-sm px-6">
        
        {/* Carousel Navigation buttons */}
        <div className="flex items-center justify-between w-full">
          <button
            onClick={() => setRotationAngle((prev) => prev + 90)}
            className="p-2 border border-[#C9A84C]/25 hover:border-[#C9A84C] hover:bg-[#0D1B2A] text-[#0D1B2A] hover:text-[#C9A84C] rounded-full transition-all duration-200"
            title="Rotate Left"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          {/* Status dots */}
          <div className="flex gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => rotateTo(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx 
                    ? "w-6 bg-[#C9A84C]" 
                    : "w-2.5 bg-[#0D1B2A]/20 hover:bg-[#0D1B2A]/40"
                }`}
                title={`Go to Division ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setRotationAngle((prev) => prev - 90)}
            className="p-2 border border-[#C9A84C]/25 hover:border-[#C9A84C] hover:bg-[#0D1B2A] text-[#0D1B2A] hover:text-[#C9A84C] rounded-full transition-all duration-200"
            title="Rotate Right"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Auto Spin Toggle */}
        <label className="flex items-center gap-2 cursor-pointer font-mono text-[10px] text-[#2E2E2E]/60 hover:text-[#2E2E2E] transition duration-200 mt-1">
          <input
            type="checkbox"
            checked={isAutoSpin}
            onChange={(e) => setIsAutoSpin(e.target.checked)}
            className="rounded border-[#C9A84C]/35 text-[#C9A84C] focus:ring-0 focus:ring-offset-0 bg-[#F5F1EB] w-3 h-3"
          />
          <span>ENABLE 360 AUTOMATED SPIN LOGIC</span>
        </label>
      </div>

      {/* Active focused Sector Details Readout Panel */}
      <div className="w-full max-w-xl bg-[#0D1B2A] text-[#F5F1EB] border border-[#C9A84C]/30 rounded-xl p-5 md:p-6 shadow-lg mt-8 relative overflow-hidden transition-all duration-500 ease-in-out">
        {/* Corner HUD decorations */}
        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#C9A84C]/50" />
        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#C9A84C]/50" />
        
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-[#C9A84C]/15 pb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C9A84C] font-semibold">
              [FOCUS_STREAM // ACTIVE_DIVISION_READ]
            </span>
            <span className="font-mono text-[9px] text-[#F5F1EB]/50 uppercase">
              NODE: {activeItemObj.code}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-[9px] font-mono text-[#C9A84C] block uppercase tracking-wider mb-0.5">
                Division Identity
              </span>
              <span className="font-serif text-lg font-bold text-white block">
                {activeTitle}
              </span>
              <span className="font-sans text-xs text-[#F5F1EB]/75 block mt-1">
                {activeTagline}
              </span>
            </div>

            <div className="bg-[#0D1B2A]/50 border border-[#C9A84C]/15 p-3.5 rounded-lg flex flex-col justify-center">
              <span className="text-[9px] font-mono text-[#C9A84C] block uppercase tracking-wider mb-1">
                {activeItemObj.statLabel.toUpperCase()}
              </span>
              <span className="font-serif text-xl font-bold text-white tracking-wide block">
                {activeItemObj.statVal}
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
