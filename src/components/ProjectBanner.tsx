"use client";
import React from 'react';
import { FaGithub } from 'react-icons/fa';
import type { Project } from '@/types/portfolio';

type BannerThemeKey =
  | 'healthcare'
  | 'saas'
  | 'ecommerce'
  | 'fintech'
  | 'devops'
  | 'education'
  | 'creative';

interface ThemePalette {
  bg: string;
  orbA: string;
  orbB: string;
  accent: string;
  border: string;
  chipBg: string;
  barColor: string;
  icon: string;
  label: string;
}

const THEME_PALETTES: Record<BannerThemeKey, ThemePalette> = {
  healthcare: {
    bg: 'from-[#06283d] via-[#0b1f3a] to-[#080d18]',
    orbA: 'bg-cyan-400/35',
    orbB: 'bg-emerald-400/25',
    accent: 'text-cyan-300',
    border: 'border-cyan-400/30',
    chipBg: 'bg-cyan-400/15',
    barColor: 'from-cyan-400 to-emerald-400',
    icon: 'monitor_heart',
    label: 'Healthcare & AI System',
  },
  saas: {
    bg: 'from-[#17123b] via-[#0f172a] to-[#090c14]',
    orbA: 'bg-primary/40',
    orbB: 'bg-[#a370f7]/30',
    accent: 'text-[#b3c5ff]',
    border: 'border-primary/35',
    chipBg: 'bg-primary/15',
    barColor: 'from-primary to-[#a370f7]',
    icon: 'space_dashboard',
    label: 'SaaS & Analytics UI',
  },
  ecommerce: {
    bg: 'from-[#2a1236] via-[#171128] to-[#0a0c14]',
    orbA: 'bg-fuchsia-500/30',
    orbB: 'bg-amber-400/20',
    accent: 'text-fuchsia-300',
    border: 'border-fuchsia-400/30',
    chipBg: 'bg-fuchsia-500/15',
    barColor: 'from-fuchsia-400 to-amber-300',
    icon: 'storefront',
    label: 'Commerce & Brand Experience',
  },
  fintech: {
    bg: 'from-[#072b28] via-[#0d192b] to-[#080c14]',
    orbA: 'bg-emerald-400/30',
    orbB: 'bg-sky-400/25',
    accent: 'text-emerald-300',
    border: 'border-emerald-400/30',
    chipBg: 'bg-emerald-500/15',
    barColor: 'from-emerald-400 to-cyan-400',
    icon: 'account_balance',
    label: 'Fintech & Verification',
  },
  devops: {
    bg: 'from-[#1c1033] via-[#111322] to-[#080a10]',
    orbA: 'bg-[#a370f7]/35',
    orbB: 'bg-cyan-400/20',
    accent: 'text-[#d4bfff]',
    border: 'border-[#a370f7]/35',
    chipBg: 'bg-[#a370f7]/15',
    barColor: 'from-[#a370f7] to-cyan-400',
    icon: 'terminal',
    label: 'Backend, AI & DevOps',
  },
  education: {
    bg: 'from-[#102142] via-[#13132b] to-[#090c14]',
    orbA: 'bg-blue-500/35',
    orbB: 'bg-violet-400/25',
    accent: 'text-sky-300',
    border: 'border-sky-400/30',
    chipBg: 'bg-sky-500/15',
    barColor: 'from-sky-400 to-indigo-400',
    icon: 'school',
    label: 'Learning & Community Hub',
  },
  creative: {
    bg: 'from-[#281526] via-[#161229] to-[#0a0c14]',
    orbA: 'bg-rose-400/30',
    orbB: 'bg-indigo-400/25',
    accent: 'text-rose-300',
    border: 'border-rose-400/30',
    chipBg: 'bg-rose-500/15',
    barColor: 'from-rose-400 to-violet-400',
    icon: 'auto_awesome',
    label: 'Interactive Experience',
  },
};

const getThemeKey = (project: Project): BannerThemeKey => {
  const text = `${project.title} ${project.desc} ${project.tags.join(' ')}`.toLowerCase();
  if (text.includes('healthcare') || text.includes('hospital') || text.includes('novamed')) {
    return 'healthcare';
  }
  if (text.includes('bank') || text.includes('fintech') || text.includes('verify')) {
    return 'fintech';
  }
  if (
    text.includes('fashion') ||
    text.includes('menswear') ||
    text.includes('shop') ||
    text.includes('store') ||
    text.includes('clothing') ||
    text.includes('cleaners') ||
    text.includes('hawker')
  ) {
    return 'ecommerce';
  }
  if (
    text.includes('scholar') ||
    text.includes('skillsphere') ||
    text.includes('contesthub') ||
    text.includes('utkorsho')
  ) {
    return 'education';
  }
  if (
    project.category === 'Backend & AI' ||
    text.includes('docker') ||
    text.includes('nginx') ||
    text.includes('rest api')
  ) {
    return 'devops';
  }
  if (
    text.includes('three.js') ||
    text.includes('travel') ||
    text.includes('pixgen') ||
    text.includes('design') ||
    text.includes('aurelia')
  ) {
    return 'creative';
  }
  return 'saas';
};

interface BannerMockupArtProps {
  themeKey: BannerThemeKey;
  palette: ThemePalette;
  project: Project;
}

const BannerMockupArt = ({ themeKey, palette, project }: BannerMockupArtProps) => {
  if (themeKey === 'devops') {
    return (
      <div className="w-full max-w-[270px] sm:max-w-[310px] rounded-xl bg-[#090b12]/90 border border-white/15 p-3 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/75">
            <span className={`material-symbols-outlined text-[13px] ${palette.accent}`}>terminal</span>
            <span>pipeline.yml</span>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            200 OK
          </span>
        </div>
        <div className="space-y-1.5 font-mono text-[10px]">
          <div className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.04]">
            <span className="text-white/70">$ build --prod</span>
            <span className="text-emerald-400">✓ ready</span>
          </div>
          <div className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.04]">
            <span className="text-white/70">service: {project.tags[0] || 'API'}</span>
            <span className={palette.accent}>active</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mt-2">
            <div className={`h-full w-4/5 rounded-full bg-gradient-to-r ${palette.barColor}`} />
          </div>
        </div>
      </div>
    );
  }

  if (themeKey === 'ecommerce') {
    return (
      <div className="w-full max-w-[275px] sm:max-w-[320px] grid grid-cols-3 gap-2">
        {[0, 1, 2].map((slot) => (
          <div
            key={slot}
            className={`rounded-xl bg-[#0c0e17]/90 border border-white/15 p-2.5 shadow-xl backdrop-blur-md flex flex-col justify-between h-24 ${
              slot === 1 ? '-translate-y-1.5 border-white/25' : ''
            }`}
          >
            <div className={`h-10 rounded-lg bg-gradient-to-br ${palette.barColor} opacity-35`} />
            <div className="space-y-1">
              <div className="h-1.5 w-4/5 rounded bg-white/30" />
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-1/2 rounded bg-white/15" />
                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${palette.barColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (themeKey === 'healthcare') {
    return (
      <div className="w-full max-w-[275px] sm:max-w-[320px] rounded-xl bg-[#090d16]/90 border border-white/15 p-3 shadow-2xl backdrop-blur-md space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono text-white/80 uppercase tracking-wider">
              Clinical Telemetry
            </span>
          </div>
          <span className={`text-[10px] font-mono font-bold ${palette.accent}`}>99.9%</span>
        </div>
        <svg viewBox="0 0 220 42" className="w-full h-9 overflow-visible">
          <path
            d="M0 24 L40 24 L52 10 L62 34 L74 16 L84 24 L130 24 L142 8 L152 36 L164 18 L174 24 L220 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={palette.accent}
          />
        </svg>
        <div className="grid grid-cols-3 gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <div
              key={tag}
              className="px-2 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[9px] font-mono text-white/75 truncate text-center"
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[275px] sm:max-w-[320px] rounded-xl bg-[#090c14]/90 border border-white/15 p-3 shadow-2xl backdrop-blur-md space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${palette.barColor}`} />
          <span className="text-[10px] font-mono text-white/80">workspace.app</span>
        </div>
        <div className="flex gap-1">
          <span className="w-6 h-1.5 rounded-full bg-white/15" />
          <span className={`w-4 h-1.5 rounded-full bg-gradient-to-r ${palette.barColor}`} />
        </div>
      </div>

      <div className="flex items-end gap-1.5 h-11 pt-1 px-1">
        {[42, 68, 55, 88, 64, 95, 76, 84].map((h, i) => (
          <div key={i} className="flex-1 bg-white/[0.06] rounded-t-sm h-full flex items-end overflow-hidden">
            <div
              className={`w-full rounded-t-sm bg-gradient-to-t ${palette.barColor} opacity-80`}
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <div className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/10 flex items-center justify-between">
          <span className="text-[9px] font-mono text-white/60">STACK</span>
          <span className={`text-[9px] font-mono font-bold ${palette.accent} truncate ml-1`}>
            {project.tags[0] || 'Next.js'}
          </span>
        </div>
        <div className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/10 flex items-center justify-between">
          <span className="text-[9px] font-mono text-white/60">MODE</span>
          <span className="text-[9px] font-mono font-bold text-white/85">
            {project.serverGithub ? 'FULL-STACK' : 'WEB APP'}
          </span>
        </div>
      </div>
    </div>
  );
};

const ProjectBanner = ({ project }: { project: Project }) => {
  const themeKey = getThemeKey(project);
  const palette = THEME_PALETTES[themeKey];

  return (
    <div
      className={`relative w-full h-full pt-7 overflow-hidden bg-gradient-to-br ${palette.bg} flex flex-col justify-between p-4 sm:p-5`}
    >
      <div
        className={`absolute -top-10 -left-10 w-44 h-44 rounded-full blur-3xl pointer-events-none transition-transform duration-700 group-hover:scale-125 ${palette.orbA}`}
      />
      <div
        className={`absolute -bottom-12 -right-8 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-transform duration-700 group-hover:scale-125 ${palette.orbB}`}
      />

      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 pt-1.5">
        <span
          className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md ${palette.border} ${palette.chipBg} ${palette.accent}`}
        >
          <span className="material-symbols-outlined text-[13px]">{palette.icon}</span>
          <span className="truncate max-w-[140px] sm:max-w-none">{palette.label}</span>
        </span>

        {project.link ? (
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Vercel Live
          </span>
        ) : (
          <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-white/85 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0 backdrop-blur-md">
            <FaGithub size={11} />
            GitHub
          </span>
        )}
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-2 group-hover:scale-[1.03] transition-transform duration-500 ease-out">
        <BannerMockupArt themeKey={themeKey} palette={palette} project={project} />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0a0d14] to-transparent pointer-events-none" />
    </div>
  );
};

export default ProjectBanner;
