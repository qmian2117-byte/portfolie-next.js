"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Packet {
  x: number;
  y: number;
  tx: number;
  ty: number;
  progress: number;
  speed: number;
  color: string;
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Particle[] = [];
    const maxParticles = 90;
    const connectionDist = 135;
    const mouse = { x: -1000, y: -1000, radius: 180 };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      pulseSpeed: number;
      pulseTime: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 2 + 1;
        this.pulseSpeed = Math.random() * 0.015 + 0.005;
        this.pulseTime = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.pulseTime += this.pulseSpeed;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw(ctx: CanvasRenderingContext2D, isDark: boolean) {
        ctx.beginPath();
        const pulse = Math.sin(this.pulseTime) * 0.5 + 0.5;
        const alpha = 0.25 + pulse * 0.5;
        ctx.fillStyle = isDark
          ? `rgba(129, 140, 248, ${alpha})` // Indigo-400
          : `rgba(79, 70, 229, ${alpha})`; // Indigo-600
        ctx.arc(this.x, this.y, this.radius + pulse * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    const packets: Packet[] = [];

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = resolvedTheme === "dark";

      // Draw lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw(ctx, isDark);

        // Link with mouse cursor
        if (mouse.x > -1000) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            ctx.beginPath();
            const alpha = (1 - dist / mouse.radius) * 0.2;
            ctx.strokeStyle = isDark
              ? `rgba(168, 85, 247, ${alpha})` // Purple-500
              : `rgba(147, 51, 234, ${alpha})`; // Purple-600
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Link with other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            ctx.beginPath();
            const alpha = (1 - dist / connectionDist) * 0.09;
            ctx.strokeStyle = isDark
              ? `rgba(129, 140, 248, ${alpha})`
              : `rgba(79, 70, 229, ${alpha})`;
            ctx.lineWidth = 0.55;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            // Spawn data packet along active links
            if (Math.random() < 0.00025 && packets.length < 25) {
              packets.push({
                x: p1.x,
                y: p1.y,
                tx: p2.x,
                ty: p2.y,
                progress: 0,
                speed: Math.random() * 0.02 + 0.008,
                color: isDark ? "rgba(168, 85, 247, 0.85)" : "rgba(147, 51, 234, 0.85)"
              });
            }
          }
        }
      }

      // Draw and update packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const pk = packets[i];
        pk.progress += pk.speed;

        if (pk.progress >= 1) {
          packets.splice(i, 1);
          continue;
        }

        const currentX = pk.x + (pk.tx - pk.x) * pk.progress;
        const currentY = pk.y + (pk.ty - pk.y) * pk.progress;

        ctx.beginPath();
        ctx.fillStyle = pk.color;
        ctx.arc(currentX, currentY, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = pk.color.replace("0.85", "0.25");
        ctx.arc(currentX, currentY, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 -z-10 h-full w-full pointer-events-none opacity-70 dark:opacity-85"
    />
  );
}
