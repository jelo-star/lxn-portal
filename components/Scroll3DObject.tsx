"use client";

import React, { useEffect, useRef, useState } from "react";

// 12 vertices of an icosahedron (Gold crystal shape)
const t = (1 + Math.sqrt(5)) / 2; // Golden ratio
const vertices = [
  [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
  [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
  [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
];

// Normalize vertices so they lie on a unit sphere
const length = Math.sqrt(1 + t * t);
const normVertices = vertices.map(([x, y, z]) => [
  (x ?? 0) / length,
  (y ?? 0) / length,
  (z ?? 0) / length,
]);

// 20 triangular faces (indexing the normVertices)
const faces = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
];

export function Scroll3DObject() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    // Handle resizing and High-DPI screens
    const resizeCanvas = () => {
      const parent = containerRef.current;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Render loop
    const render = () => {
      time += 1.5;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      
      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Render math properties
      const centerX = width / 2;
      
      // Calculate scroll parameters
      // 1. Vertical displacement (Parallax downward)
      const currentScroll = window.scrollY; // Read directly to prevent state sync latency in rAF
      const scrollOffset = currentScroll * 0.45;
      const centerY = height / 2.2 + scrollOffset;

      // 2. Dynamic Scale (expanding as scroll increases, creating "pass-through")
      const minDimension = Math.min(width, height);
      const baseSize = minDimension * 0.28;
      const scaleMultiplier = 1 + (currentScroll / 500) * 1.5;
      const scale = baseSize * scaleMultiplier;

      // Rotate angles (slow automatic rotation + scroll linked 360 rotation)
      const angleY = (time * 0.005) + (currentScroll * 0.0075);
      const angleX = (time * 0.003) + (currentScroll * 0.004);
      const angleZ = (time * 0.002) + (currentScroll * 0.0025);

      // Rotation matrix values
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      // Rotate 3D coordinates
      const rotatedVertices = normVertices.map(([x, y, z]) => {
        const x3d = x ?? 0;
        const y3d = y ?? 0;
        const z3d = z ?? 0;

        // Rotate X
        const xy = cosX * y3d - sinX * z3d;
        const xz = sinX * y3d + cosX * z3d;
        const xx = x3d;

        // Rotate Y
        const yx = cosY * xx + sinY * xz;
        const yz = -sinY * xx + cosY * xz;
        const yy = xy;

        // Rotate Z
        const zx = cosZ * yx - sinZ * yy;
        const zy = sinZ * yx + cosZ * yy;
        const zz = yz;

        return [zx, zy, zz];
      });

      // Camera focal distance for perspective
      const cameraDistance = 2.5;

      // Project vertices to 2D
      const projected = rotatedVertices.map(([x, y, z]) => {
        const x3d = x ?? 0;
        const y3d = y ?? 0;
        const z3d = z ?? 0;

        // Perspective factor
        const factor = cameraDistance / (cameraDistance - z3d);
        return [
          centerX + x3d * factor * scale,
          centerY + y3d * factor * scale,
          z3d,
        ];
      });

      // Lighting light source vector (normalized [1, -1, 1.5])
      const lightSource = [0.45, -0.45, 0.77];

      // Sort faces based on average depth (painters algorithm) or backface culling
      const facesWithZ = faces.map((face) => {
        const p0 = projected[face[0]!]!;
        const p1 = projected[face[1]!]!;
        const p2 = projected[face[2]!]!;
        const avgZ = (p0[2]! + p1[2]! + p2[2]!) / 3;

        // Normal vector calculation of the face (3D cross product)
        const v0 = rotatedVertices[face[0]!]!;
        const v1 = rotatedVertices[face[1]!]!;
        const v2 = rotatedVertices[face[2]!]!;

        const edge1 = [v1[0]! - v0[0]!, v1[1]! - v0[1]!, v1[2]! - v0[2]!];
        const edge2 = [v2[0]! - v0[0]!, v2[1]! - v0[1]!, v2[2]! - v0[2]!];

        // Cross product edge1 x edge2
        const nx = edge1[1]! * edge2[2]! - edge1[2]! * edge2[1]!;
        const ny = edge1[2]! * edge2[0]! - edge1[0]! * edge2[2]!;
        const nz = edge1[0]! * edge2[1]! - edge1[1]! * edge2[0]!;

        // Normalize face normal
        const normalLength = Math.sqrt(nx * nx + ny * ny + nz * nz);
        const normal = [nx / normalLength, ny / normalLength, nz / normalLength];

        return { face, avgZ, normal };
      });

      // Filter: backface culling (nz < 0 is pointing away from screen in this coordinate layout)
      // Since positive Z is towards the screen, normal Z should be positive to be visible.
      // We sort back to front (ascending depth avgZ) to render overlaps correctly
      const visibleFaces = facesWithZ
        .filter((item) => (item.normal[2] ?? 0) > 0)
        .sort((a, b) => a.avgZ - b.avgZ);

      // Draw visible faces
      visibleFaces.forEach(({ face, normal }) => {
        const p0 = projected[face[0]!]!;
        const p1 = projected[face[1]!]!;
        const p2 = projected[face[2]!]!;

        // Dot product of normal and light source for shading factor
        const dot = normal[0]! * lightSource[0]! + normal[1]! * lightSource[1]! + normal[2]! * lightSource[2]!;
        // Scale lighting factor from 0 to 1
        const lightFactor = Math.max(0, Math.min(1, (dot + 1) / 2));

        // Glassmorphic translucent gold color
        const scrollFade = Math.max(0, 1 - currentScroll / 700);
        const opacity = (0.65 + lightFactor * 0.25) * scrollFade;
        
        ctx.beginPath();
        ctx.moveTo(p0[0]!, p0[1]!);
        ctx.lineTo(p1[0]!, p1[1]!);
        ctx.lineTo(p2[0]!, p2[1]!);
        ctx.closePath();

        // Fill with lighting-adjusted gold tone
        ctx.fillStyle = `hsla(44, 55%, ${30 + lightFactor * 32}%, ${opacity})`;
        ctx.fill();

        // Outline wireframe edges (brighter gold highlight)
        ctx.strokeStyle = `hsla(44, 55%, 65%, ${0.35 * scrollFade})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Optional vertex glowing nodes on face corners
        if (lightFactor > 0.6) {
          ctx.fillStyle = `hsla(44, 60%, 80%, ${0.5 * scrollFade})`;
          [p0, p1, p2].forEach(([vx, vy]) => {
            ctx.beginPath();
            ctx.arc(vx!, vy!, 1.5, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      });

      setIsReady(true);
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full pointer-events-none select-none z-0 transition-opacity duration-1000 ${
        isReady ? "opacity-100" : "opacity-0"
      }`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
