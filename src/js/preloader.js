// ============================================
// PRELOADER — Native G Identity Sequence
// ============================================

import gsap from 'gsap';
import { isReturningVisitor, markVisited } from './utils.js';

export function initPreloader(onComplete) {
    const preloader = document.getElementById('preloader');
    const main = document.querySelector('main');

    // UI References
    const introVeil = document.getElementById('intro-veil');

    const introName = document.getElementById('intro-name');
    const introG = document.getElementById('intro-g'); // G Wrapper
    const introRest = document.getElementById('intro-rest');
    const introTags = document.getElementById('intro-tags');
    const introProgressWrap = document.querySelector('.preloader__progress');
    const introProgressLine = document.getElementById('intro-progress');

    if (!preloader || !introName) {
        onComplete?.();
        return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const isReturning = isReturningVisitor();

    document.body.style.overflow = 'hidden';

    const finish = () => {
        document.body.style.overflow = '';
        markVisited();
        onComplete?.();
    };

    if (prefersReducedMotion || (isReturning && isMobile)) {
        gsap.to(preloader, {
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out',
            onComplete: () => {
                preloader.remove();
                finish();
            }
        });
        return;
    }

    gsap.set(main, { opacity: 0 });

    const tl = gsap.timeline({
        onComplete: () => {
            preloader.remove();
            finish();
        }
    });

    const timeScale = isReturning ? 1.4 : 1;
    tl.timeScale(timeScale);

    // Initial Preparation
    // 1. Calculate typographic target offset dynamically
    const gRect = introG.getBoundingClientRect();
    const cxViewport = window.innerWidth / 2;
    const cxG = gRect.left + (gRect.width / 2);
    const centerOffset = cxViewport - cxG;

    // 2. Hide rest of typography explicitly
    gsap.set(introRest, { opacity: 0 });
    gsap.set(introTags, { opacity: 0, y: 10 });
    gsap.set(introProgressWrap, { opacity: 0 });

    // 3. Typographic 'G' stays perfectly mapped but scaled down 
    gsap.set(introG, { x: centerOffset, opacity: 0, scale: 0.4, transformOrigin: 'center center' });

    // ===================================
    // NATIVE G GROWTH REVEAL
    // ===================================

    // 1. Small G smoothly fades in centrally
    tl.to(introG, { opacity: 1, duration: 0.6, ease: 'power2.out' }, "+=0.25")

        // 2. Reveal backdrop smoothly concurrently to enhance depth
        .to(introVeil, { opacity: 0, duration: 1.5, ease: 'power2.inOut' }, "-=0.2")

        // 3. G physically grows into final approved layout mass perfectly
        .to(introG, { scale: 1, duration: 1.0, ease: 'power2.out' }, "-=1.0")

        // 4. Transform native pan exactly translating back zero aligning into default string DOM block
        .to(introG, { x: 0, duration: 0.8, ease: 'power3.inOut' }, "+=0.15")

        // 5. Uninterrupted typographical word string reveal exactly blending side-by-side
        .to(introRest, { opacity: 1, duration: 0.6, ease: 'power2.out' }, "-=0.35")

        // ===================================
        // EXISTING IDENTITY PIPELINE
        // ===================================

        // 6. Sub Tag Line reveals 
        .to(introTags, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, "-=0.2")

        // 7. Horizontal track line expansion
        .to(introProgressWrap, { opacity: 1, duration: 0.3 }, "-=0.2")
        .to(introProgressLine, { width: '100%', duration: 1, ease: 'power1.inOut' }, "-=0.1")

        // 8. Hero native drop-in pulling portfolio wrapper perfectly out
        .to(introProgressWrap, { opacity: 0, duration: 0.3, ease: 'power3.in' }, "+=0.15")
        .to([introName, introTags], { y: -20, opacity: 0, duration: 0.6, ease: 'power3.in' }, "-=0.2")
        .to(main, { opacity: 1, duration: 1.2, ease: 'power2.inOut' }, "-=0.2");
}
