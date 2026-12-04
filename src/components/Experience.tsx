"use client";
import GlassCard from './GlassCard';
import { motion } from 'framer-motion';
import type { ExperienceItem } from '@/types/portfolio';

const experiences: ExperienceItem[] = [
  {
    role: 'Full Stack & DevOps Engineer',
    company: 'WebQ',
    type: 'Full-Time Job',
    period: '1 Year',
    icon: 'deployed_code',
    accent: {
      topLine: 'from-emerald-400 via-cyan-400 to-primary',
      orb: 'bg-emerald-500',
      iconBox: 'from-emerald-500/25 to-cyan-500/15 border-emerald-400/30 text-emerald-300',
      pill: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300',
      dot: 'bg-emerald-400',
    },
    summary:
      'Led full-stack web delivery and end-to-end DevOps & VPS infrastructure management for production applications.',
    bullets: [
      'Provisioned & maintained Linux (Ubuntu) VPS servers with Nginx reverse proxies & SSL.',
      'Containerized apps with Docker and automated zero-downtime CI/CD deployments.',
      'Built scalable Next.js, Node.js, and database-backed production features.',
    ],
    highlights: ['VPS Deployment', 'DevOps & CI/CD', 'Docker', 'Nginx', 'Linux (Ubuntu)', 'Next.js & Node.js'],
    certificate: null,
  },
  {
    role: 'Software & DevOps Intern',
    company: 'TechArenaX',
    type: 'Internship',
    period: '6 Months',
    icon: 'terminal',
    accent: {
      topLine: 'from-[#a370f7] via-fuchsia-400 to-primary',
      orb: 'bg-[#a370f7]',
      iconBox: 'from-[#a370f7]/25 to-fuchsia-500/15 border-[#a370f7]/35 text-[#d4bfff]',
      pill: 'bg-[#a370f7]/15 border-[#a370f7]/35 text-[#d4bfff]',
      dot: 'bg-[#d4bfff]',
    },
    summary:
      'Engineered modern frontend & full-stack features while supporting cloud/VPS server deployments and release automation.',
    bullets: [
      'Developed responsive Next.js & TypeScript modules and API integrations.',
      'Managed Dockerized builds, Nginx routing configs, and VPS staging/prod deploys.',
      'Streamlined GitHub Actions workflows, environment configs, and server monitoring.',
    ],
    highlights: ['Next.js', 'TypeScript', 'VPS Deployment', 'Docker', 'Nginx', 'GitHub Actions'],
    certificate: null,
  },
  {
    role: 'MERN & Next.js Full Stack Trainee',
    company: 'Programming Hero',
    type: 'Certification',
    period: '2024 — 2025',
    icon: 'workspace_premium',
    accent: {
      topLine: 'from-cyan-400 via-sky-400 to-blue-500',
      orb: 'bg-cyan-500',
      iconBox: 'from-cyan-500/25 to-blue-500/15 border-cyan-400/30 text-cyan-300',
      pill: 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300',
      dot: 'bg-cyan-400',
    },
    summary:
      'Completed intensive full-stack engineering training covering UI architecture, REST APIs, auth, and cloud deployment.',
    bullets: [
      'Built end-to-end MERN & Next.js apps with role-based auth and payment flows.',
      'Mastered state management, MongoDB aggregation, and production deployment.',
    ],
    highlights: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux'],
    certificate: '/certificate/Ph%20certificate.pdf',
  },
  {
    role: 'Full Stack & Self-Taught Developer',
    company: 'Independent & Open-Source Projects',
    type: 'Projects',
    period: '2022 — Present',
    icon: 'rocket_launch',
    accent: {
      topLine: 'from-primary via-indigo-400 to-[#a370f7]',
      orb: 'bg-primary',
      iconBox: 'from-primary/25 to-indigo-500/15 border-primary/35 text-primary',
      pill: 'bg-primary/15 border-primary/35 text-primary',
      dot: 'bg-primary',
    },
    summary:
      'Designed, architected, and shipped 35+ full-stack ERP, AMS, SaaS, and e-commerce web platforms across Vercel and VPS.',
    bullets: [
      'Built multi-tenant SaaS, AI/RAG backends, and relational Prisma/PostgreSQL APIs.',
      'Managed custom domains, Docker Compose stacks, and reverse-proxy setups.',
    ],
    highlights: ['JavaScript (ES6+)', 'TypeScript', 'PostgreSQL', 'Prisma', 'Vercel & VPS'],
    certificate: null,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="space-y-8 pt-20 sm:pt-28">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-l-4 border-primary pl-4 mt-8"
      >
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary font-bold block mb-1">
            Career &amp; Deployment Track
          </span>
          <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-on-surface">
            Work Experience
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-on-surface-variant font-mono">
          Full Stack • DevOps • VPS Infrastructure
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
        {experiences.map((exp, idx) => (
          <GlassCard
            key={`${exp.company}-${idx}`}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#121324]/95 via-[#0c0e17]/95 to-[#090b12]/95 border border-white/10 hover:border-primary/50 hover:shadow-[0_12px_40px_-10px_rgba(0,102,255,0.35)] transition-all duration-500 flex flex-col justify-between"
          >
            <div className={`h-[3px] w-full bg-gradient-to-r ${exp.accent.topLine}`} />
            <div
              className={`absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl opacity-15 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none ${exp.accent.orb}`}
            />

            <div className="relative z-10 p-5 sm:p-7 flex flex-col justify-between flex-1 gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-gradient-to-br border flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 ${exp.accent.iconBox}`}
                    >
                      <span className="material-symbols-outlined text-[22px] sm:text-[24px]">
                        {exp.icon}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-base sm:text-xl font-display font-bold text-white group-hover:text-primary transition-colors leading-snug">
                        {exp.role}
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-primary/90 mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider shrink-0 ${exp.accent.pill}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${exp.accent.dot}`} />
                    {exp.type} • {exp.period}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-2 pt-1">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-on-surface-variant/90 leading-relaxed"
                    >
                      <span className="material-symbols-outlined text-[15px] text-primary shrink-0 mt-0.5">
                        arrow_right_alt
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {exp.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/25 text-[10px] font-mono font-bold text-[#c9d7ff] uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {exp.certificate && (
                  <a
                    href={exp.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-cyan-300 text-xs font-bold transition-all shrink-0"
                  >
                    <span className="material-symbols-outlined text-[15px]">verified</span>
                    <span>Certificate</span>
                    <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                  </a>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

export default Experience;
