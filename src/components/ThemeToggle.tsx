"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type ThemeMode = 'dark' | 'light';

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'dark';
  return window.localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    const newTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    window.localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle bg-surface/50 backdrop-blur-md border border-on-surface/10 text-on-surface hover:bg-primary/20 hover:border-primary/30 transition-all duration-300 group"
      aria-label="Toggle Theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 0 : 180, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 10 }}
        className="flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-[24px]">
          {theme === 'dark' ? 'dark_mode' : 'light_mode'}
        </span>
      </motion.div>
    </button>
  );
};

export default ThemeToggle;
