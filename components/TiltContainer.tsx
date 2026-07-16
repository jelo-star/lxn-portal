"use client";

import React, { useState, useRef, MouseEvent } from "react";
import { useSiteContent } from "./site-content-provider";

interface TiltContainerProps {
  children: React.ReactNode;
  className?: string;
  maxRotation?: number; // max tilt degrees
  scale?: number; // hover zoom factor
  glareOpacity?: number; // opacity of cursor light reflection
}

export function TiltContainer({
  children,
  className = "",
  maxRotation = 10,
  scale = 1.02,
  glareOpacity = 0.15,
}: TiltContainerProps) {
  let isEditMode = false;
  try {
    // Safely retrieve edit mode status if within provider scope
    const siteContent = useSiteContent();
    isEditMode = siteContent?.isEditMode || false;
  } catch {
    // Fallback if rendered outside of provider scope
    isEditMode = false;
  }

  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({
    opacity: 0,
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isEditMode || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Cursor position relative to container dimensions (normalized from 0 to 1)
    const x = (e.clientX - rect.left) / width;
    const y = (e.clientY - rect.top) / height;

    // Calculate rotation angle (ranges from -maxRotation to +maxRotation)
    const rotateY = (x - 0.5) * maxRotation; // Mouse right turns right (yaw around Y axis)
    const rotateX = (0.5 - y) * maxRotation; // Mouse up turns up (pitch around X axis)

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`,
      transition: "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)",
    });

    // Cursor glare light effect: gold accent glare moving with the mouse
    setGlareStyle({
      opacity: glareOpacity,
      background: `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(201, 168, 76, 0.45) 0%, rgba(201, 168, 76, 0.05) 50%, transparent 80%)`,
    });
  };

  const handleMouseLeave = () => {
    // Reset to initial centered state smoothly
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
    });
    setGlareStyle({
      opacity: 0,
      transition: "opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`relative overflow-hidden group ${className}`}
    >
      {/* Glare Overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={glareStyle}
      />
      {children}
    </div>
  );
}
