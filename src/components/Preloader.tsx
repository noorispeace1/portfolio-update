"use client";
import React, { useState, useEffect } from "react";

const FULL_NAME = "Ahosanul Haque Noor";

const Preloader = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (typeof window !== "undefined") {
            window.scrollTo(0, 0);
          }
          setTimeout(() => setLoading(false), 380);
          return 100;
        }
        return prev + 2;
      });
    }, 24);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-[#0c0e12] flex flex-col items-center justify-center px-4 transition-all duration-500 overflow-hidden ${
        progress === 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: "#0c0e12" }}
      role="status"
      aria-label="Loading Ahosanul Haque Noor Portfolio"
    >
      {/* Ambient Background Glow */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary/20 blur-[110px] pointer-events-none" />
      <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#a370f7]/20 blur-[90px] translate-x-12 translate-y-12 pointer-events-none" />

      {/* Dual-Orbit Branded Cyber Spinner */}
      <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 mb-7">
        <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary border-r-[#00f1fe] animate-spin shadow-[0_0_20px_rgba(0,102,255,0.25)]" />
        <div className="absolute inset-2.5 rounded-full border-2 border-[#a370f7]/20 border-b-[#a370f7] border-l-[#d4bfff] animate-spin [animation-direction:reverse] [animation-duration:1.4s]" />
        <div className="absolute inset-5 rounded-full bg-[#130d24] border border-white/10 flex items-center justify-center shadow-inner">
          <span className="font-display font-black text-base sm:text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#d4bfff] via-[#a370f7] to-[#00f1fe] animate-pulse">
            AHN
          </span>
        </div>
      </div>

      {/* Progressive Name Fill Reveal: Ahosanul Haque Noor */}
      <div className="relative mb-3 text-center max-w-full">
        <h1
          aria-hidden="true"
          className="font-display font-black text-2xl sm:text-4xl md:text-5xl tracking-tight text-white/15 select-none whitespace-nowrap"
        >
          {FULL_NAME}
        </h1>
        <h1
          className="font-display font-black text-2xl sm:text-4xl md:text-5xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#d4bfff] via-[#a370f7] to-[#00f1fe] absolute inset-0 select-none whitespace-nowrap drop-shadow-[0_0_18px_rgba(163,112,247,0.45)] transition-[clip-path] duration-75 ease-linear"
          style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
        >
          {FULL_NAME}
        </h1>
      </div>

      {/* Subtitle & Progress Bar */}
      <div className="flex flex-col items-center space-y-3 font-mono relative z-10">
        <div className="text-[10px] sm:text-xs tracking-[0.2em] text-[#d4bfff]/90 uppercase flex items-center gap-2 text-center">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <span>LOADING_PORTFOLIO... {progress}%</span>
        </div>

        <div className="w-52 sm:w-64 h-1.5 bg-white/10 rounded-full overflow-hidden border border-white/15">
          <div
            className="h-full bg-gradient-to-r from-primary via-[#a370f7] to-[#00f1fe] transition-all duration-75 rounded-full shadow-[0_0_12px_#00f1fe]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
