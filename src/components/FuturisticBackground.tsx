/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";

export default function FuturisticBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Responsive setup via ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        width = w;
        height = h;
        canvas.width = w * window.devicePixelRatio;
        canvas.height = h * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Particle structure
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }

    const particles: Particle[] = [];
    const particleCount = 60;

    const initParticles = () => {
      particles.length = 0;
      const w = width || window.innerWidth;
      const h = height || window.innerHeight;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1,
          alpha: Math.random() * 0.5 + 0.2,
        });
      }
    };

    // Draw grid and particles
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep Space Obsidian Background
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, width, height);

      // Draw subtle cybernetic grid
      ctx.strokeStyle = "rgba(14, 116, 144, 0.08)";
      ctx.lineWidth = 1;
      const gridSpacing = 80;

      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Dynamic Radial Ultra-Vision glow following mouse
      const glowGrad = ctx.createRadialGradient(
        mousePos.x,
        mousePos.y,
        10,
        mousePos.x,
        mousePos.y,
        350
      );
      glowGrad.addColorStop(0, "rgba(8, 145, 178, 0.15)");
      glowGrad.addColorStop(0.5, "rgba(99, 102, 241, 0.05)");
      glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle ambient secondary flow at center bottom
      const ambientGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.8,
        50,
        width / 2,
        height * 0.8,
        width * 0.6
      );
      ambientGrad.addColorStop(0, "rgba(124, 58, 237, 0.08)");
      ambientGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw particle connections
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        
        // Update position
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce boundaries
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${p1.alpha})`;
        ctx.shadowColor = "rgba(34, 211, 238, 0.4)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow

        // Connect near nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 150) {
            const connectAlpha = (1 - dist / 150) * 0.18;
            ctx.strokeStyle = `rgba(129, 140, 248, ${connectAlpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    initParticles();
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [mousePos]);

  return (
    <div
      id="futuristic-background-container"
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#030712]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      
      {/* Laser Scanning Indicator */}
      <div 
        id="laser-scanning-bar"
        className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent shadow-[0_0_12px_rgba(6,182,212,0.8)] animate-[scan_6s_linear_infinite]"
        style={{
          animation: "scan 8s ease-in-out infinite"
        }}
      />
      
      {/* Decorative Grid Mesh Overlay */}
      <div 
        id="cyber-grid-mesh"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,#030712_90%)] mix-blend-overlay opacity-60 pointer-events-none" 
      />

      {/* Cybernetic Tech HUD Accents */}
      <div className="absolute top-8 left-8 text-[9px] font-mono text-cyan-500/30 select-none tracking-widest hidden md:block">
        SYS.LOC // LON.N0.003
        <br />
        CORE.ONLINE // VER_2026.0
      </div>
      <div className="absolute top-8 right-8 text-[9px] font-mono text-cyan-500/30 text-left select-none tracking-widest hidden md:block">
        GRID STATUS: OPTIMAL
        <br />
        DATA.NET_FPS: 60.0
      </div>
    </div>
  );
}
