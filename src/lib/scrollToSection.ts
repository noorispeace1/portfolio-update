import type React from 'react';

/**
 * Smoothly scrolls to a section on the home page when already on `/`,
 * falling back to standard Next.js navigation from subpages like `/resume`.
 */
export function handleSectionLinkClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  sectionId: string,
  onAfterClick?: () => void
): void {
  onAfterClick?.();

  if (typeof window === 'undefined') return;
  if (window.location.pathname !== '/' && window.location.pathname !== '') return;

  if (sectionId === 'hero') {
    e.preventDefault();
    window.history.pushState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const element = document.getElementById(sectionId);
  if (element) {
    e.preventDefault();
    window.history.pushState(null, '', `/#${sectionId}`);
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
