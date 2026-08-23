/* ============================================
   INTELLIGENCE FLOW — Signature Visual
   ============================================
   Subtle connecting lines between sections.
   ============================================ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initIntelligenceFlow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const sections = document.querySelectorAll('.section');
  if (!sections.length) return;

  // Add a single accent dot between sections
  const style = document.createElement('style');
  style.textContent = `
    .flow-dot {
      position: absolute;
      bottom: -3px;
      left: 50%;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--color-accent-soft);
      transform: translateX(-50%);
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  sections.forEach((section, i) => {
    if (i === sections.length - 1) return;
    const dot = document.createElement('div');
    dot.className = 'flow-dot';
    dot.setAttribute('aria-hidden', 'true');
    section.appendChild(dot);

    gsap.from(dot, {
      scrollTrigger: {
        trigger: dot,
        start: 'top 92%',
      },
      scale: 0,
      duration: 0.4,
      ease: 'power2.out',
    });
  });
}
