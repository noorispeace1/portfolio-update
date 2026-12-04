"use client";
import React, { useEffect, useRef } from "react";
import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiReact,
  SiTailwindcss,
  SiRedux,
  SiNextdotjs,
  SiFirebase,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiDocker,
} from "react-icons/si";

interface AnimatedSkill {
  name: string;
  icon: IconType;
  color: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}

const skillsList: AnimatedSkill[] = [
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", top: "8%", left: "3%" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", top: "18%", right: "4%" },
  { name: "Python", icon: SiPython, color: "#3776AB", top: "38%", left: "4%" },
  { name: "C++", icon: SiCplusplus, color: "#00599C", top: "54%", right: "4%" },
  { name: "React", icon: SiReact, color: "#61DAFB", top: "12%", left: "26%" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", top: "24%", right: "24%" },
  { name: "Redux", icon: SiRedux, color: "#764ABC", top: "50%", left: "22%" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", top: "65%", right: "22%" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", top: "78%", left: "4%" },
  { name: "Express", icon: SiExpress, color: "#ffffff", top: "88%", right: "5%" },
  { name: "Django", icon: SiDjango, color: "#092E20", top: "32%", left: "14%" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", top: "44%", right: "12%" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", top: "72%", left: "18%" },
  { name: "Prisma", icon: SiPrisma, color: "#ffffff", top: "82%", right: "18%" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28", top: "92%", left: "32%" },
  { name: "Docker", icon: SiDocker, color: "#2496ED", top: "6%", right: "32%" },
];

type AnimateFn = (targets: unknown, params: Record<string, unknown>) => unknown;

const BackgroundAnimation = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const serverBoxRef = useRef<HTMLDivElement | null>(null);
  const coreIntakeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let animationFrameId = 0;
    let resizeHandler: (() => void) | null = null;

    const initAnimation = async () => {
      const animeModule = (await import("animejs")) as unknown as {
        animate?: AnimateFn;
        default?: AnimateFn;
        stagger?: (val: number) => unknown;
      };
      const animate = animeModule.animate || animeModule.default;
      const stagger = animeModule.stagger;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const resizeCanvas = () => {
        canvas.width = canvas.parentElement
          ? canvas.parentElement.clientWidth
          : window.innerWidth;
        canvas.height = canvas.parentElement
          ? canvas.parentElement.clientHeight
          : window.innerHeight;
      };
      resizeCanvas();
      resizeHandler = resizeCanvas;
      window.addEventListener("resize", resizeCanvas);

      const packets = skillsList.map((skill) => ({
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.003,
        color: skill.color,
      }));

      if (containerRef.current && typeof animate === "function") {
        const symbols = containerRef.current.querySelectorAll(".tech-symbol");

        try {
          const runCycle = () => {
            animate(symbols, {
              scale: [0, 1],
              opacity: [0, 0.85],
              translateX: [0, 0],
              translateY: [0, 0],
              duration: 1600,
              delay: stagger ? stagger(70) : 70,
              ease: "outExpo",
              onComplete: () => {
                animate(symbols, {
                  translateY: () => (Math.random() - 0.5) * 35,
                  translateX: () => (Math.random() - 0.5) * 35,
                  scale: () => 0.85 + Math.random() * 0.25,
                  opacity: [0.85, 0.45, 0.85],
                  duration: 3800,
                  ease: "inOutSine",
                  alternate: true,
                  onComplete: () => {
                    if (serverBoxRef.current) {
                      const serverRect = serverBoxRef.current.getBoundingClientRect();
                      const serverCenterX = serverRect.left + serverRect.width / 2;
                      const serverCenterY = serverRect.top + serverRect.height / 2;

                      symbols.forEach((sym, idx) => {
                        const symRect = sym.getBoundingClientRect();
                        const dx = serverCenterX - (symRect.left + symRect.width / 2);
                        const dy = serverCenterY - (symRect.top + symRect.height / 2);

                        animate(sym, {
                          translateX: dx,
                          translateY: dy,
                          scale: 0,
                          opacity: 0,
                          rotate: "360deg",
                          duration: 1200,
                          delay: idx * 50,
                          ease: "inExpo",
                          onComplete: () => {
                            if (coreIntakeRef.current) {
                              animate(coreIntakeRef.current, {
                                scale: [1, 2, 1],
                                opacity: [0.4, 1, 0.4],
                                duration: 250,
                                ease: "outBack",
                              });
                            }
                            if (idx === symbols.length - 1) {
                              setTimeout(runCycle, 500);
                            }
                          },
                        });
                      });
                    }
                  },
                });
              },
            });
          };

          runCycle();
        } catch (e) {
          console.warn("Anime.js banner animation fallback", e);
        }
      }

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let serverCenterX = canvas.width * 0.5;
        let serverCenterY = canvas.height * 0.5;

        if (serverBoxRef.current) {
          const cRect = canvas.getBoundingClientRect();
          const sRect = serverBoxRef.current.getBoundingClientRect();
          serverCenterX = sRect.left - cRect.left + sRect.width / 2;
          serverCenterY = sRect.top - cRect.top + sRect.height / 2;
        }

        if (containerRef.current) {
          const symbols = containerRef.current.querySelectorAll(".tech-symbol");
          const cRect = canvas.getBoundingClientRect();

          symbols.forEach((elem, idx) => {
            const rect = elem.getBoundingClientRect();
            const skillX = rect.left - cRect.left + rect.width / 2;
            const skillY = rect.top - cRect.top + rect.height / 2;

            const style = window.getComputedStyle(elem);
            const opacity = parseFloat(style.opacity);

            if (opacity > 0.05) {
              ctx.beginPath();
              ctx.moveTo(serverCenterX, serverCenterY);
              ctx.lineTo(skillX, skillY);
              const skillColor = skillsList[idx] ? skillsList[idx].color : "#0066ff";
              ctx.strokeStyle = skillColor;
              ctx.globalAlpha = opacity * 0.12;
              ctx.lineWidth = 1;
              ctx.stroke();

              const pkt = packets[idx];
              if (pkt) {
                pkt.progress += pkt.speed;
                if (pkt.progress >= 1) pkt.progress = 0;

                const px = serverCenterX + (skillX - serverCenterX) * pkt.progress;
                const py = serverCenterY + (skillY - serverCenterY) * pkt.progress;

                ctx.beginPath();
                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                ctx.fillStyle = pkt.color;
                ctx.shadowBlur = 8;
                ctx.shadowColor = pkt.color;
                ctx.globalAlpha = opacity * 0.8;
                ctx.fill();
                ctx.shadowBlur = 0;
              }
            }
          });
        }

        animationFrameId = requestAnimationFrame(render);
      };

      render();
    };

    initAnimation();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div
        ref={serverBoxRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[210px] sm:w-[320px] h-[170px] sm:h-[240px] rounded-2xl sm:rounded-3xl bg-[#070911]/95 border-2 border-primary/50 backdrop-blur-3xl p-3 sm:p-5 shadow-[0_0_50px_rgba(0,102,255,0.4)] flex flex-col justify-between overflow-hidden opacity-25 sm:opacity-35"
      >
        <div className="flex items-center justify-between border-b border-primary/25 pb-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#4ade80]" />
            <span className="text-[9px] sm:text-[11px] font-mono font-bold tracking-widest text-primary uppercase">
              NOOR_CLOUD_ENGINE
            </span>
          </div>
          <span className="text-[8px] sm:text-[9px] font-mono px-1.5 py-0.5 rounded bg-primary/20 text-[#00f1fe] border border-primary/30 font-bold">
            V5.0 ACTIVE
          </span>
        </div>

        <div className="relative my-1 flex items-center justify-center h-14 sm:h-20">
          <div
            ref={coreIntakeRef}
            className="w-9 h-9 sm:w-12 sm:h-12 rounded-full border-2 border-[#00f1fe] bg-primary/20 flex items-center justify-center shadow-[0_0_20px_#00f1fe] transition-all"
          >
            <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#00f1fe] animate-ping" />
          </div>
          <span className="absolute bottom-0 text-[8px] sm:text-[9px] font-mono text-primary/90 font-bold tracking-wider">
            HYPER DATA INTAKE CORE
          </span>
        </div>

        <div className="space-y-1 font-mono text-[8px] sm:text-[9px] text-on-surface-variant">
          <div className="flex items-center justify-between bg-primary/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded border border-primary/20">
            <span>RACK_01 (COMPUTE):</span>
            <span className="text-[#00f1fe] font-bold">99.9% UPTIME</span>
          </div>
          <div className="flex items-center justify-between bg-primary/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded border border-primary/20">
            <span>RACK_02 (DATABASE):</span>
            <span className="text-[#a370f7] font-bold">CLUSTER SYNCED</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1.5 border-t border-primary/25 text-[8px] sm:text-[9px] font-mono text-primary/80">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          </div>
          <span className="font-bold tracking-widest text-[#d4bfff]">
            ECOSYSTEM_ONLINE
          </span>
        </div>
      </div>

      {skillsList.map((skill, index) => {
        const Icon = skill.icon;
        return (
          <div
            key={`${skill.name}-${index}`}
            className="absolute tech-symbol flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl bg-on-surface/[0.06] border border-on-surface/15 backdrop-blur-md shadow-xl transition-all"
            style={{
              top: skill.top,
              left: skill.left,
              right: skill.right,
              bottom: skill.bottom,
            }}
          >
            <Icon className="text-sm sm:text-xl" style={{ color: skill.color }} />
            <span className="text-[9px] sm:text-xs font-semibold text-on-surface font-mono">
              {skill.name}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default BackgroundAnimation;
