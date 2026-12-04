"use client";
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';
import { skillsData, skillCategories } from '@/data/skillsData';
import type { Skill, SkillFilterCategory } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

const BackgroundAnimation = dynamic(() => import('./BackgroundAnimation'), {
  ssr: false,
});

const SkillCard = ({ skill }: { skill: Skill }) => {
  const Icon = skill.icon;
  return (
    <div
      className="skill-card group relative flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl bg-on-surface/[0.03] hover:bg-on-surface/[0.06] border border-on-surface/10 hover:border-primary/50 transition-all duration-300 cursor-pointer backdrop-blur-md hover:-translate-y-1 shadow-sm hover:shadow-[0_8px_25px_-5px_rgba(var(--primary-rgb),0.3)]"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
        style={{ backgroundColor: skill.color }}
      />

      <div
        className="relative z-10 text-3xl sm:text-4xl md:text-5xl transition-all duration-300 group-hover:scale-110"
        style={{ color: 'var(--fallback-color, #a370f7)' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = skill.color;
          const prev = e.currentTarget.previousElementSibling as HTMLElement | null;
          if (prev) prev.style.opacity = '0.2';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--fallback-color, #a370f7)';
          const prev = e.currentTarget.previousElementSibling as HTMLElement | null;
          if (prev) prev.style.opacity = '0';
        }}
      >
        <Icon />
      </div>

      <span className="relative z-10 text-xs sm:text-sm font-semibold tracking-wide text-on-surface-variant group-hover:text-on-surface mt-2 sm:mt-3 text-center transition-colors">
        {skill.name}
      </span>
    </div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<SkillFilterCategory>('All Technologies');
  const containerRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const visibleCategories =
    activeCategory === 'All Technologies'
      ? skillCategories.filter((c) => c !== 'All Technologies')
      : [activeCategory];

  const categoryCounts = skillCategories.reduce<Record<string, number>>((acc, cat) => {
    acc[cat] =
      cat === 'All Technologies'
        ? skillsData.length
        : skillsData.filter((s) => s.category === cat).length;
    return acc;
  }, {});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-title',
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.skills-filter',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.04,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, scale: 0.85, y: 12 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.45,
          stagger: {
            amount: 0.25,
            from: 'start',
          },
          ease: 'power2.out',
          overwrite: true,
          clearProps: 'transform,opacity',
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="relative pt-24 sm:pt-32 pb-16 min-h-[85vh] flex flex-col items-center w-full overflow-hidden"
      ref={containerRef}
    >
      <BackgroundAnimation />

      <h2 className="skills-title relative z-10 text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#d4bfff] mb-8 sm:mb-12 font-display tracking-tighter drop-shadow-[0_0_20px_rgba(var(--primary-rgb),0.5)] text-center px-4">
        My Skills
      </h2>

      <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10 sm:mb-14 px-4 max-w-5xl w-full">
        {skillCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`skills-filter px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
              activeCategory === category
                ? 'bg-primary/20 text-primary border border-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]'
                : 'text-on-surface-variant hover:text-on-surface bg-on-surface/[0.03] hover:bg-on-surface/10 border border-on-surface/10'
            }`}
          >
            {activeCategory === category && (
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            )}
            <span>{category}</span>
            <span className="text-[10px] font-mono opacity-75">({categoryCounts[category]})</span>
          </button>
        ))}
      </div>

      <div ref={gridRef} className="relative z-10 w-full max-w-6xl px-4 space-y-10">
        {visibleCategories.map((category) => {
          const categorySkills = skillsData.filter((skill) => skill.category === category);
          return (
            <div key={category} className="space-y-4">
              <div className="flex items-center justify-between border-b border-on-surface/10 pb-2.5">
                <h3 className="text-base sm:text-lg font-display font-bold text-on-surface tracking-wide flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary-rgb),0.8)]" />
                  {category}
                </h3>
                <span className="text-xs font-mono text-on-surface-variant/80">
                  {categorySkills.length} skills
                </span>
              </div>

              <div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5"
                style={{ perspective: '1000px' }}
              >
                {categorySkills.map((skill) => (
                  <SkillCard key={`${category}-${skill.name}`} skill={skill} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
