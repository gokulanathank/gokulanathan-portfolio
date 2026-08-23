/* ============================================
   LIVING BACKGROUND — Atmosphere Controller
   ============================================
   Subtle tonal shifts as user scrolls between sections.
   Uses data-atmosphere attributes on sections.
   ============================================ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initBackground() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const atmosphere = document.getElementById('bg-atmosphere');
    if (!atmosphere) return;

    // Sections with atmosphere data
    const sections = document.querySelectorAll('[data-atmosphere]');

    sections.forEach(section => {
        const type = section.dataset.atmosphere;
        let gradient;

        switch (type) {
            case 'warm':
                gradient = 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(196,148,60,0.03), transparent 70%)';
                break;
            case 'technical':
                gradient = 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(80,90,120,0.03), transparent 70%)';
                break;
            case 'editorial':
                gradient = 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(196,148,60,0.02), transparent 70%)';
                break;
            case 'minimal':
                gradient = 'none';
                break;
            default:
                gradient = 'none';
        }

        ScrollTrigger.create({
            trigger: section,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => {
                atmosphere.style.background = gradient;
                gsap.to(atmosphere, { opacity: 1, duration: 1.5, ease: 'power2.out' });
            },
            onLeaveBack: () => {
                gsap.to(atmosphere, { opacity: 0, duration: 1, ease: 'power2.out' });
            },
        });
    });
}
