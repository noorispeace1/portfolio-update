"use client";
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Qualification from '@/components/Qualification';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import DecorativeSection from '@/components/DecorativeSection';
import Footer from '@/components/Footer';
import Experience from '@/components/Experience';

export default function Home() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual';
    }

    if (window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
        return () => clearTimeout(timer);
      }
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-primary-container selection:text-white">
      {/* Glow Elements */}
      <div className="absolute blur-[80px] -z-10 opacity-15 bg-primary w-[500px] h-[500px] top-[-100px] left-[-100px] rounded-full" />
      <div className="absolute blur-[80px] -z-10 opacity-15 bg-secondary-container w-[400px] h-[400px] bottom-0 right-[-100px] rounded-full" />

      <Navbar />

      <main className="max-w-7xl mx-auto pt-20 px-4 md:px-8">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Qualification />
        <Contact />
        <DecorativeSection />
      </main>

      <Footer />
    </div>
  );
}
