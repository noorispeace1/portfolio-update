"use client";
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { handleSectionLinkClick } from '@/lib/scrollToSection';

interface HeroStatItem {
  start?: number;
  target?: number;
  decimals?: number;
  suffix?: string;
  staticText?: string;
  label: string;
  href: string;
}

const solutionBadges = [
  { label: 'ERP Systems', icon: 'hub', sectionId: 'projects' },
  { label: 'AMS Platforms', icon: 'badge', sectionId: 'projects' },
  { label: 'Multi-Tenant SaaS', icon: 'layers', sectionId: 'projects' },
  { label: 'DevOps & VPS', icon: 'dns', sectionId: 'experience' },
];

const heroStats: HeroStatItem[] = [
  { start: 1, target: 35, decimals: 0, suffix: '+', label: 'Live & GitHub Projects', href: 'projects' },
  { start: 0.1, target: 1.5, decimals: 1, suffix: '+ Yrs', label: 'Industry Experience', href: 'experience' },
  { staticText: 'ERP / AMS', label: 'Enterprise Solutions', href: 'projects' },
];

const SCRAMBLE_STEPS = ['01 / 02', '04 / 08', '12 / 16', '24 / 32', 'ERP / AMS'];

const StatCard = ({ stat, index }: { stat: HeroStatItem; index: number }) => {
  const initialLabel =
    stat.target !== undefined
      ? `${(stat.start ?? 1).toFixed(stat.decimals || 0)}${stat.suffix || ''}`
      : SCRAMBLE_STEPS[0];

  const [displayValue, setDisplayValue] = useState<string>(initialLabel);

  useEffect(() => {
    let rafId = 0;
    let stepTimer: ReturnType<typeof setInterval> | null = null;
    let delayTimer: ReturnType<typeof setTimeout> | null = null;

    const startCounting = () => {
      delayTimer = setTimeout(() => {
        if (stat.target !== undefined) {
          const duration = 1050;
          const startTime = performance.now();
          const startVal = stat.start ?? 1;
          const target = stat.target;
          const decimals = stat.decimals || 0;
          const suffix = stat.suffix || '';

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 2);
            const current = startVal + (target - startVal) * eased;
            const formatted =
              decimals > 0
                ? current.toFixed(decimals)
                : Math.min(target, Math.max(startVal, Math.round(current))).toString();
            setDisplayValue(`${formatted}${suffix}`);

            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setDisplayValue(`${target.toFixed(decimals)}${suffix}`);
            }
          };

          rafId = requestAnimationFrame(tick);
        } else {
          let step = 0;
          stepTimer = setInterval(() => {
            step += 1;
            if (step < SCRAMBLE_STEPS.length) {
              setDisplayValue(SCRAMBLE_STEPS[step]);
            } else {
              setDisplayValue(stat.staticText || 'ERP / AMS');
              if (stepTimer) clearInterval(stepTimer);
            }
          }, 210);
        }
      }, index * 80);
    };

    if (typeof window !== 'undefined' && (window as Window & { __preloaderDone?: boolean }).__preloaderDone) {
      startCounting();
    } else if (typeof window !== 'undefined') {
      window.addEventListener('preloader-done', startCounting, { once: true });
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('preloader-done', startCounting);
      }
      if (delayTimer) clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (stepTimer) clearInterval(stepTimer);
    };
  }, [stat, index]);

  return (
    <Link
      href={`/#${stat.href}`}
      onClick={(e) => handleSectionLinkClick(e, stat.href)}
      className="block p-3 sm:p-3.5 rounded-2xl bg-[#0e0a1a]/85 border border-on-surface/10 hover:border-primary/45 backdrop-blur-md text-center lg:text-left transition-all duration-300 shadow-[0_0_20px_rgba(0,102,255,0.08)] hover:-translate-y-0.5"
    >
      <p className="text-base sm:text-xl font-display font-bold text-primary tabular-nums">
        {displayValue}
      </p>
      <p className="text-[10px] sm:text-xs text-on-surface-variant leading-tight mt-0.5">
        {stat.label}
      </p>
    </Link>
  );
};

const Hero = () => {
  const polygonRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-left-content',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.15,
          clearProps: 'transform,opacity',
        }
      );

      if (polygonRef.current) {
        gsap.to(polygonRef.current, {
          opacity: 0.8,
          scale: 1.05,
          rotation: 5,
          duration: 4,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      }

      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: -12,
          duration: 3,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      }

      if (badgeRef.current) {
        gsap.to(badgeRef.current, {
          boxShadow: '0px 0px 20px rgba(77, 31, 133, 0.85)',
          duration: 1.5,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center px-2 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden pt-16 sm:pt-20 pb-10 sm:pb-14"
    >
      <div
        ref={polygonRef}
        className="absolute left-1/2 md:left-[26%] -translate-x-1/2 md:translate-x-0 top-1/2 -translate-y-1/2 w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] md:w-[440px] md:h-[440px] bg-[#1a0b33] opacity-75 blur-[2px] -z-10 pointer-events-none"
        style={{
          clipPath:
            'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        }}
      />

      {/* Social Links on Desktop Left Rail */}
      <div className="hidden lg:flex flex-col gap-6 absolute left-0 top-1/2 -translate-y-1/2 border-l-2 border-[#4d1f85]/30 pl-5 z-20">
        {[
          { icon: <FaGithub size={20} />, url: 'https://github.com/noorispeace1', label: 'GitHub' },
          { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/ahosanul-haque-noor-b4a02b2a5', label: 'LinkedIn' },
          { icon: <FaYoutube size={20} />, url: 'https://www.youtube.com/@AhosanulHaqueNoor-j5i', label: 'YouTube' },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.url}
            target="_blank"
            aria-label={item.label}
            className="text-on-surface-variant hover:text-[#b58cff] transition-all flex items-center justify-center hover:scale-110"
          >
            {item.icon}
          </Link>
        ))}
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Banner Content */}
        <div className="lg:col-span-7 space-y-6 z-10 lg:pl-14 text-center lg:text-left hero-left-content">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1a0b33]/90 border border-[#a370f7]/35 text-[11px] sm:text-xs font-mono text-[#d4bfff] shadow-[0_0_20px_rgba(163,112,247,0.2)] mx-auto lg:mx-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="truncate">Full Stack • Enterprise ERP &amp; AMS • DevOps</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-dot text-3xl sm:text-5xl lg:text-[3.4rem] text-[#d4bfff] font-bold tracking-wider sm:tracking-widest leading-tight drop-shadow-[0_0_15px_rgba(212,191,255,0.6)]">
              Hi, I&apos;m{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4bfff] via-[#a370f7] to-primary">
                Noor
              </span>
            </h1>
            <h2 className="font-display text-lg sm:text-2xl lg:text-[1.65rem] text-[#b892ff] font-bold tracking-wide leading-snug">
              Full Stack Engineer, DevOps &amp; Enterprise Systems Builder
            </h2>
          </div>

          <p className="text-on-surface-variant max-w-2xl mx-auto lg:mx-0 leading-relaxed text-sm sm:text-base font-medium">
            Architecting scalable{' '}
            <span className="text-white font-semibold">ERP</span>,{' '}
            <span className="text-[#00f1fe] font-semibold">AMS (Attendance &amp; Asset Management Systems)</span>,
            and{' '}
            <span className="text-primary font-semibold">Multi-Tenant SaaS</span>{' '}
            platforms. From high-performance{' '}
            <span className="text-[#61DAFB] font-semibold">Next.js &amp; TypeScript</span>{' '}
            interfaces and{' '}
            <span className="text-[#339933] font-semibold">Node.js / PostgreSQL</span>{' '}
            APIs to containerized{' '}
            <span className="text-[#d4bfff] font-semibold">Docker, Nginx &amp; VPS</span>{' '}
            production deployments.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
            {solutionBadges.map((item) => (
              <Link
                key={item.label}
                href={`/#${item.sectionId}`}
                onClick={(e) => handleSectionLinkClick(e, item.sectionId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-on-surface/[0.04] border border-on-surface/10 text-xs font-semibold text-on-surface-variant hover:border-primary/40 hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-[15px] text-primary">
                  {item.icon}
                </span>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
            <Link
              href="/#projects"
              onClick={(e) => handleSectionLinkClick(e, 'projects')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-primary hover:bg-primary-container text-white text-xs sm:text-sm tracking-wider font-bold shadow-[0_0_24px_rgba(0,102,255,0.45)] transition-all duration-300"
            >
              <span className="material-symbols-outlined text-[18px]">layers</span>
              EXPLORE PROJECTS
            </Link>

            <Link
              href="/#contact"
              onClick={(e) => handleSectionLinkClick(e, 'contact')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 border border-[#4d1f85] bg-[#1a0b33]/80 hover:bg-[#4d1f85]/80 text-[#d4bfff] rounded-xl transition-all duration-300 backdrop-blur-md text-xs sm:text-sm tracking-wider font-bold shadow-[0_0_20px_rgba(77,31,133,0.35)]"
            >
              <span className="material-symbols-outlined text-[18px]">mail</span>
              CONTACT ME
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-on-surface/[0.04] hover:bg-on-surface/[0.09] border border-on-surface/15 text-on-surface text-xs sm:text-sm tracking-wider font-semibold transition-all"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">description</span>
              RESUME
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-3 max-w-xl mx-auto lg:mx-0">
            {heroStats.map((stat, idx) => (
              <StatCard key={stat.label} stat={stat} index={idx} />
            ))}
          </div>

          <div className="flex lg:hidden items-center justify-center gap-3 pt-1">
            {[
              { icon: <FaGithub size={17} />, url: 'https://github.com/noorispeace1', label: 'GitHub' },
              { icon: <FaLinkedin size={17} />, url: 'https://www.linkedin.com/in/ahosanul-haque-noor-b4a02b2a5', label: 'LinkedIn' },
              { icon: <FaYoutube size={17} />, url: 'https://www.youtube.com/@AhosanulHaqueNoor-j5i', label: 'YouTube' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.url}
                target="_blank"
                aria-label={item.label}
                className="w-10 h-10 rounded-xl bg-on-surface/[0.05] border border-on-surface/15 text-on-surface-variant hover:text-[#d4bfff] hover:border-primary/50 flex items-center justify-center transition-all"
              >
                {item.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Portrait & Cyber Visual */}
        <div className="lg:col-span-5 relative flex justify-center items-center z-10 py-6 sm:py-8">
          <div className="absolute w-[250px] h-[250px] sm:w-[330px] sm:h-[330px] md:w-[390px] md:h-[390px] rounded-full border border-[#4d1f85]/40 -z-10 pointer-events-none" />
          <div className="absolute w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] md:w-[460px] md:h-[460px] rounded-full border border-[#4d1f85]/20 -z-10 border-dashed pointer-events-none" />

          <div className="hidden lg:block absolute right-[88%] top-1/2 -translate-y-1/2 w-16 h-[1px] bg-[#4d1f85]">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3.5 h-[2px] bg-[#a370f7] shadow-[0_0_10px_#a370f7]" />
          </div>

          <div className="relative flex items-center justify-center">
            <div
              ref={imageRef}
              className="relative w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] md:w-[320px] md:h-[320px] rounded-[2.25rem] sm:rounded-[3rem] overflow-hidden border border-[#4d1f85]/60 shadow-[0_0_40px_rgba(77,31,133,0.35)] bg-[#1a0b33]"
            >
              <Image
                src="https://i.ibb.co.com/cctyTNsz/my.jpg"
                alt="Ahosanul Haque Noor"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 220px, (max-width: 768px) 270px, 320px"
                priority
              />
              <div
                className="absolute inset-0 pointer-events-none opacity-35 mix-blend-overlay"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.8) 2px, rgba(0,0,0,0.8) 4px)',
                }}
              />
            </div>

            <div className="hidden sm:flex absolute -top-3 -left-4 bg-[#0e0a1a]/90 backdrop-blur-md border border-primary/40 px-3 py-1.5 rounded-xl items-center gap-2 shadow-lg z-20">
              <span className="material-symbols-outlined text-[15px] text-primary">terminal</span>
              <span className="text-[10px] font-mono font-bold text-on-surface tracking-wider">
                ERP • AMS • VPS
              </span>
            </div>

            <div
              ref={badgeRef}
              className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-right-4 bg-[#1a0b33]/95 backdrop-blur-md border border-[#4d1f85] px-3.5 py-2 rounded-xl flex items-center gap-2.5 shadow-[0_0_15px_rgba(77,31,133,0.5)] z-20 whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,1)]" />
              <span className="text-[10px] sm:text-xs text-[#d4bfff] font-dot tracking-[0.15em] uppercase">
                SYSTEM_ONLINE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
