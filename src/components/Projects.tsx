"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';
import ProjectBanner from './ProjectBanner';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { projectsData } from '@/data/projectsData';
import type { Project } from '@/types/portfolio';

type FilterTab =
  | 'All'
  | 'Vercel Live'
  | 'GitHub Only'
  | 'Full Stack'
  | 'Next.js / React'
  | 'Backend & AI';

const categories: FilterTab[] = [
  'All',
  'Vercel Live',
  'GitHub Only',
  'Full Stack',
  'Next.js / React',
  'Backend & AI',
];
const INITIAL_VISIBLE_COUNT = 6;

const matchesCategoryFilter = (project: Project, activeCategory: FilterTab): boolean => {
  if (activeCategory === 'All') return true;
  if (activeCategory === 'Vercel Live') return Boolean(project.link);
  if (activeCategory === 'GitHub Only') return !project.link;
  if (activeCategory === 'Full Stack') return project.category === 'Full Stack';
  if (activeCategory === 'Next.js / React') {
    return (
      project.category === 'Next.js / React' ||
      project.tags.some((t) => t.includes('React') || t.includes('Next.js'))
    );
  }
  if (activeCategory === 'Backend & AI') {
    return (
      project.category === 'Backend & AI' ||
      Boolean(project.serverGithub) ||
      project.tags.some((t) =>
        ['Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'LangChain', 'OpenAI', 'Docker', 'Redis'].includes(t)
      )
    );
  }
  return project.category === activeCategory;
};

const formatHeaderHost = (project: Project): string => {
  if (project.link) {
    return project.link.replace(/^https?:\/\//, '').replace(/\/$/, '');
  }
  if (project.github) {
    return project.github.replace(/^https?:\/\//, '');
  }
  return project.title.toLowerCase().replace(/\s+/g, '-');
};

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [showAll, setShowAll] = useState<boolean>(false);
  const containerRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = matchesCategoryFilter(project, activeCategory);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.desc.toLowerCase().includes(q) ||
      project.category.toLowerCase().includes(q) ||
      project.tags.some((tag) => tag.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  const isDefaultView = activeCategory === 'All' && searchQuery.trim() === '';
  const visibleProjects =
    isDefaultView && !showAll
      ? filteredProjects.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredProjects;

  const categoryCounts = categories.reduce<Record<FilterTab, number>>((acc, cat) => {
    acc[cat] = projectsData.filter((p) => matchesCategoryFilter(p, cat)).length;
    return acc;
  }, {} as Record<FilterTab, number>);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header',
        { opacity: 0, y: -30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-header',
            start: 'top 85%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (gridRef.current && gridRef.current.children.length > 0) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 20, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [activeCategory, searchQuery, showAll]);

  return (
    <section id="projects" className="pt-28 pb-16" ref={containerRef}>
      <div className="projects-header">
        <SectionHeader
          subtitle={`Vercel & GitHub Portfolio (${projectsData.length} Projects)`}
          title="My Projects"
        />
      </div>

      {/* Filter & Search Controls */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-6 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="relative w-full lg:w-80">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search projects or stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-9 py-2.5 rounded-2xl bg-on-surface/[0.04] border border-on-surface/15 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary transition-all backdrop-blur-md placeholder:text-on-surface-variant/60"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
              aria-label="Clear search"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap justify-center lg:justify-end gap-2 w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                if (cat !== 'All') setShowAll(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeCategory === cat
                  ? 'bg-primary/20 text-primary border border-primary shadow-[0_0_15px_rgba(0,102,255,0.35)]'
                  : 'text-on-surface-variant hover:text-on-surface bg-on-surface/[0.03] hover:bg-on-surface/[0.08] border border-on-surface/10'
              }`}
            >
              <span>{cat}</span>
              <span className="text-[10px] font-mono opacity-75">({categoryCounts[cat]})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Count Status */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8 flex items-center justify-between text-xs font-mono text-on-surface-variant/80">
        <span>
          Showing {visibleProjects.length} of {filteredProjects.length} projects
        </span>
        {isDefaultView && filteredProjects.length > INITIAL_VISIBLE_COUNT && (
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="text-primary hover:underline font-semibold"
          >
            {showAll ? 'Collapse list' : `View all ${filteredProjects.length}`}
          </button>
        )}
      </div>

      {/* Uniform Projects Grid */}
      {visibleProjects.length > 0 ? (
        <>
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-8 max-w-7xl mx-auto"
          >
            {visibleProjects.map((project) => (
              <div
                key={project.title}
                className="gsap-project-card group relative flex flex-col overflow-hidden rounded-3xl bg-[#0a0d14]/90 backdrop-blur-2xl border border-on-surface/15 hover:border-primary/60 hover:shadow-[0_0_40px_rgba(0,102,255,0.35)] transition-all duration-500 shadow-2xl"
              >
                <div className="relative w-full h-[220px] sm:h-[250px] overflow-hidden bg-black/60 border-b border-on-surface/10">
                  <div className="absolute top-0 inset-x-0 z-20 h-7 bg-[#0c0e14]/90 backdrop-blur-md border-b border-white/10 px-3 flex items-center justify-between gap-2">
                    <div className="flex gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                    </div>
                    <span className="text-[10px] font-mono text-on-surface-variant/80 tracking-wide truncate">
                      {formatHeaderHost(project)}
                    </span>
                  </div>

                  {project.img ? (
                    <div className="relative w-full h-full pt-7 overflow-hidden">
                      <Image
                        src={project.img}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 650px"
                        className="object-cover object-top opacity-75 group-hover:opacity-100 group-hover:scale-108 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d14] via-transparent to-transparent opacity-80" />
                    </div>
                  ) : (
                    <ProjectBanner project={project} />
                  )}

                  {(project.link || project.github) && (
                    <Link
                      href={project.link || project.github || '#'}
                      target="_blank"
                      aria-label={`Open ${project.title}`}
                      className="absolute top-10 right-4 z-20 w-9 h-9 rounded-xl bg-primary/80 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-lg"
                    >
                      <span className="material-symbols-outlined text-white text-[18px]">arrow_outward</span>
                    </Link>
                  )}
                </div>

                <div className="p-5 sm:p-7 flex flex-col flex-grow justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[10px] font-mono font-bold text-primary uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-on-surface group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-on-surface-variant text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-2.5 border-t border-on-surface/10">
                    {project.link && (
                      <Link
                        target="_blank"
                        href={project.link}
                        className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,102,255,0.4)] flex items-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                        Live Demo
                      </Link>
                    )}

                    {project.github && (
                      <Link
                        target="_blank"
                        href={project.github}
                        className="px-3.5 py-2 rounded-xl bg-on-surface/10 hover:bg-on-surface/20 border border-on-surface/20 text-on-surface text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <FaGithub size={14} />
                        {project.serverGithub ? 'Client Code' : 'GitHub'}
                      </Link>
                    )}

                    {project.serverGithub && (
                      <Link
                        target="_blank"
                        href={project.serverGithub}
                        className="px-3.5 py-2 rounded-xl bg-[#4d1f85]/50 hover:bg-[#a370f7]/40 border border-[#a370f7]/30 text-[#d4bfff] text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <FaGithub size={14} />
                        Server Code
                      </Link>
                    )}

                    <div className="flex items-center gap-1.5 ml-auto">
                      <Link
                        target="_blank"
                        href="https://www.youtube.com/@AhosanulHaqueNoor-j5i"
                        className="w-8 h-8 rounded-lg bg-on-surface/5 hover:bg-red-500/20 text-on-surface-variant hover:text-red-500 border border-on-surface/10 flex items-center justify-center transition-all"
                        title="YouTube"
                      >
                        <FaYoutube size={14} />
                      </Link>
                      <Link
                        target="_blank"
                        href="https://www.linkedin.com/in/ahosanul-haque-noor-b4a02b2a5"
                        className="w-8 h-8 rounded-lg bg-on-surface/5 hover:bg-blue-500/20 text-on-surface-variant hover:text-blue-500 border border-on-surface/10 flex items-center justify-center transition-all"
                        title="LinkedIn"
                      >
                        <FaLinkedin size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {isDefaultView && filteredProjects.length > INITIAL_VISIBLE_COUNT && (
            <div className="mt-12 flex justify-center px-4">
              <button
                onClick={() => setShowAll((prev) => !prev)}
                className="px-6 py-3 rounded-2xl bg-primary/15 hover:bg-primary/25 border border-primary/40 text-primary font-display text-sm font-bold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(0,102,255,0.2)] hover:shadow-[0_0_28px_rgba(0,102,255,0.35)] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showAll ? 'expand_less' : 'expand_more'}
                </span>
                {showAll
                  ? 'Show Featured Projects Only'
                  : `Show All ${filteredProjects.length} Projects`}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16 text-on-surface-variant font-mono">
          <p className="text-lg">No projects match your search query.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
              setShowAll(false);
            }}
            className="mt-4 px-4 py-2 bg-primary/20 text-primary rounded-xl text-xs font-bold border border-primary/30 hover:bg-primary/30 transition-all"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
