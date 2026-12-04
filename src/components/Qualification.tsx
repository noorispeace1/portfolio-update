"use client";
import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';
import SectionHeader from './SectionHeader';

interface EducationEntry {
  year: string;
  title: string;
  institution: string;
}

interface QualificationExperienceEntry {
  year: string;
  title: string;
  subtitle?: string;
  company: string;
  skills?: string[];
  certificate?: string;
}

const educationItems: EducationEntry[] = [
  { year: '2021 - 2023', title: 'Higher School Certificate (HSC)', institution: 'Govt M.U College.Kaliganj,Jhenaidah' },
  { year: '2023 - 2024', title: 'University Certificate (BSC)', institution: 'Green University Of Bangladesh' },
];

const qualificationExperiences: QualificationExperienceEntry[] = [
  {
    year: '1 Year • Full-Time',
    title: 'Full Stack & DevOps Engineer',
    subtitle: 'DevOps, CI/CD & VPS Server Deployment',
    company: 'WebQ',
    skills: ['VPS Deployment', 'Docker', 'Nginx', 'CI/CD', 'Linux', 'Next.js', 'Node.js'],
  },
  {
    year: '6 Months • Internship',
    title: 'Software & DevOps Intern',
    subtitle: 'Web Development & Cloud/VPS Deployment',
    company: 'TechArenaX',
    skills: ['Next.js', 'TypeScript', 'Docker', 'Nginx', 'VPS Deployment', 'GitHub Actions'],
  },
  {
    year: '2026',
    title: 'ILC Elevation Round Participant',
    subtitle: 'International Leadership Competition 1.0',
    company: 'Organized by YSDI Trust, LDA & Youth Hub',
    skills: ['Leadership', 'Communication', 'Problem Solving', 'Strategic Thinking'],
    certificate: '/certificate/Ahosanul-Haque-Noor-14-6996E1EEA2154-2026-02-19-16-11-58%20(2).pdf',
  },
  {
    year: '2024 - 2025',
    title: 'Mern Stack Web Development Learner',
    company: 'Programming Hero',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'Firebase'],
    certificate: '/certificate/Ph%20certificate.pdf',
  },
];

const Qualification = () => {
  return (
    <section
      id="qualification"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-32 relative"
    >
      <SectionHeader
        subtitle="My personal journey"
        title="Qualification"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-on-surface/10 hidden md:block" />

        {/* Education */}
        <div className="space-y-10 sm:space-y-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-10 md:justify-end"
          >
            <h2 className="text-xl sm:text-2xl font-semibold text-on-surface font-display">
              Education
            </h2>
            <span className="material-symbols-outlined text-primary text-2xl sm:text-3xl">
              school
            </span>
          </motion.div>

          {educationItems.map((item, idx) => (
            <div key={idx} className="relative flex md:justify-end">
              <GlassCard
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 sm:p-6 lg:p-8 rounded-xl w-full max-w-md group hover:border-primary/40 transition-all duration-300"
              >
                <div className="text-primary text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2">
                  {item.year}
                </div>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-on-surface mb-1 sm:mb-2 font-display">
                  {item.title}
                </h3>

                <p className="text-on-surface-variant text-xs sm:text-sm">
                  {item.institution}
                </p>
              </GlassCard>

              <div className="absolute top-1/2 -right-3 translate-x-1/2 -translate-y-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full hidden md:block shadow-[0_0_15px_rgba(179,197,255,0.8)]" />
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="space-y-10 sm:space-y-14 md:mt-20">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-10"
          >
            <span className="material-symbols-outlined text-primary text-2xl sm:text-3xl">
              work
            </span>

            <h2 className="text-xl sm:text-2xl font-semibold text-on-surface font-display">
              Experience
            </h2>
          </motion.div>

          {qualificationExperiences.map((item, idx) => (
            <div key={idx} className="relative flex">
              <GlassCard
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (idx + 3) * 0.1 }}
                className="p-4 sm:p-6 lg:p-8 rounded-xl w-full max-w-md group hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="text-primary text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 flex items-center justify-between">
                    <span>{item.year}</span>
                  </div>

                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-on-surface mb-1 font-display">
                    {item.title}
                  </h3>

                  {item.subtitle && (
                    <p className="text-xs sm:text-sm font-semibold text-primary mb-1">
                      {item.subtitle}
                    </p>
                  )}

                  <p className="text-on-surface-variant text-xs sm:text-sm font-medium mb-3">
                    {item.company}
                  </p>

                  {item.skills && (
                    <div className="flex flex-wrap gap-1.5 my-3">
                      {item.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-primary bg-primary/10 border border-primary/20 rounded-full transition-colors hover:bg-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {item.certificate && (
                  <div className="mt-4 pt-3 border-t border-on-surface/10 flex items-center justify-between">
                    <a
                      href={item.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-white bg-primary/10 hover:bg-primary border border-primary/30 hover:border-primary px-3.5 py-1.5 rounded-lg transition-all duration-300 shadow-[0_0_10px_rgba(var(--primary-rgb),0.2)] group-hover:shadow-[0_0_15px_rgba(var(--primary-rgb),0.4)]"
                    >
                      <span className="material-symbols-outlined text-[16px]">verified</span>
                      <span>Certificate</span>
                      <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                    </a>
                  </div>
                )}
              </GlassCard>

              <div className="absolute top-1/2 -left-3 -translate-x-1/2 -translate-y-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full hidden md:block shadow-[0_0_15px_rgba(179,197,255,0.8)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Qualification;
