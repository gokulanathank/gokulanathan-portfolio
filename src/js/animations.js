/* ============================================
   ANIMATIONS — Intentional Motion
   ============================================
   Every animation communicates something.
   Small y-offsets. Short durations. No bounce.
   ============================================ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    // ── Hero entrance (after preloader) ──
    const heroTl = gsap.timeline({ delay: 0.15 });

    heroTl
        // Ambient Flow appears smoothly
        .from('.hero__portrait::before', { opacity: 0, duration: 2.0, ease: 'power2.out' })
        // Photo reveal with organic gradient mask logic
        .fromTo('.hero__portrait-img-wrap', {
            clipPath: 'inset(100% 0 0 0)',
        }, {
            clipPath: 'inset(0% 0 0 0)',
            duration: 0.8,
            ease: 'power3.inOut',
        }, '-=0.1')
        // Photo settles (scale from slightly larger to base 1.22 scale in CSS happens naturally via animation)
        .from('.hero__portrait-img', {
            scale: 1.35,
            duration: 1.2,
            ease: 'power2.out',
        }, '<')
        // Typography completes
        .from('.hero__role', {
            opacity: 0,
            y: 10,
            duration: 0.4,
            ease: 'power3.out',
        }, '-=0.6')
        .from('.hero__name', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power3.out',
        }, '-=0.2')
        .from('.hero__desc', {
            opacity: 0,
            y: 12,
            duration: 0.4,
            ease: 'power3.out',
        }, '-=0.25')
        .from('.hero__actions', {
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out',
        }, '-=0.15')
        .from(['.hero__portrait-label', '.hero__scroll', '.hero__coord', '.hero__portrait-meta', '.blueprint-crosshair'], {
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
        }, '-=0.2');

    // ── Mouse-Driven Cinematic Depth (Parallax) ──
    const portraitWrap = document.querySelector('.hero__portrait-wrap');

    // Acquire background layers globally once
    const bgGrid = document.querySelector('.editorial-bg__grid');
    const bgCanvas = document.getElementById('blueprint-canvas');
    const bgAtmo = document.getElementById('bg-atmosphere');

    if (portraitWrap && !window.matchMedia('(max-width: 991px)').matches) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;

            // Normalized bounds -1 to 1
            const nx = (clientX - cx) / cx;
            const ny = (clientY - cy) / cy;

            // Portrait foreground (strongest parallax offset)
            gsap.to(portraitWrap, {
                rotationY: nx * 4,
                rotationX: ny * -4,
                x: nx * -12,
                y: ny * -12,
                duration: 1.5,
                ease: 'power2.out'
            });

            // Deep background layer translations imitating R3F perspective distance
            if (bgGrid) {
                gsap.to(bgGrid, { x: nx * 6, y: ny * 6, duration: 2, ease: 'power2.out' });
            }
            if (bgCanvas) {
                gsap.to(bgCanvas, { x: nx * 4, y: ny * 4, duration: 2.2, ease: 'power2.out' });
            }
            if (bgAtmo) {
                gsap.to(bgAtmo, { x: nx * 8, y: ny * 8, duration: 1.8, ease: 'power2.out' });
            }
        });
    }

    // ── Portrait scroll parallax — subtle depth ──
    const portraitImg = document.querySelector('.hero__portrait-img');
    if (portraitImg) {
        gsap.to(portraitImg, {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
            },
            y: 30,
            scale: 1.03,
            ease: 'none',
        });
    }

    // Text moves slightly faster than portrait (parallax depth)
    const heroText = document.querySelector('.hero__text');
    if (heroText) {
        gsap.to(heroText, {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
            },
            y: -15,
            ease: 'none',
        });
    }

    // ── Scroll-triggered reveals ──

    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            scrollTrigger: {
                trigger: header,
                start: 'top 86%',
            },
            opacity: 0,
            y: 12,
            stagger: 0.06,
            duration: 0.4,
            ease: 'power3.out',
        });
    });

    // About — intro block
    const aboutIntro = document.querySelector('.about__intro-block');
    if (aboutIntro) {
        gsap.from(aboutIntro.children, {
            scrollTrigger: { trigger: aboutIntro, start: 'top 84%' },
            opacity: 0,
            y: 15,
            stagger: 0.08,
            duration: 0.5,
            ease: 'power3.out',
        });
    }

    // What I Work Across
    const acrossModules = gsap.utils.toArray('.across-module');
    if (acrossModules.length) {
        gsap.from(acrossModules, {
            scrollTrigger: { trigger: '.across-grid', start: 'top 84%' },
            opacity: 0,
            y: 20,
            stagger: 0.1,
            duration: 0.5,
            ease: 'power3.out',
        });
    }

    // Exploring Accordion Reveal
    const exploreAccordion = document.querySelector('.explore-accordion');
    if (exploreAccordion) {
        gsap.from(exploreAccordion, {
            scrollTrigger: { trigger: exploreAccordion, start: 'top 84%' },
            opacity: 0,
            y: 15,
            duration: 0.5,
            ease: 'power3.out',
        });
    }

    // Background (Timeline)
    const timelineRows = gsap.utils.toArray('.timeline-row');
    if (timelineRows.length) {
        gsap.from(timelineRows, {
            scrollTrigger: { trigger: '.background-timeline', start: 'top 84%' },
            opacity: 0,
            y: 15,
            stagger: 0.08,
            duration: 0.5,
            ease: 'power3.out',
        });
    }

    // What I Build Transition
    const buildCats = gsap.utils.toArray('.build-cat');
    if (buildCats.length) {
        gsap.from(buildCats, {
            scrollTrigger: { trigger: '.build-categories', start: 'top 84%' },
            opacity: 0,
            x: -15,
            stagger: 0.1,
            duration: 0.5,
            ease: 'power3.out',
        });
    }

    // Contact Grid Entrance
    const contactLeft = document.querySelector('.contact-left');
    if (contactLeft) {
        gsap.from(contactLeft.children, {
            scrollTrigger: { trigger: '.contact-section', start: 'top 84%' },
            opacity: 0,
            y: 15,
            stagger: 0.08,
            duration: 0.5,
            ease: 'power3.out',
        });
    }
    const contactRight = document.querySelector('.contact-right');
    if (contactRight) {
        gsap.from(contactRight, {
            scrollTrigger: { trigger: '.contact-section', start: 'top 80%' },
            opacity: 0,
            scale: 0.95,
            duration: 0.8,
            ease: 'power3.out',
        });
    }

    // ── V2 DOM INTERACTIONS ──
    const exploreToggle = document.getElementById('explore-toggle');
    const exploreWrap = document.getElementById('explore-content-wrap');
    if (exploreToggle && exploreWrap) {
        let isOpen = false;
        exploreToggle.addEventListener('click', () => {
            isOpen = !isOpen;
            if (isOpen) {
                exploreWrap.style.height = exploreWrap.scrollHeight + 'px';
                exploreToggle.style.color = 'var(--accent)';
                document.getElementById('explore-icon').textContent = '−';
            } else {
                exploreWrap.style.height = '0px';
                exploreToggle.style.color = '';
                document.getElementById('explore-icon').textContent = '+';
            }
        });
    }

    // Radial Interactive Object (Contact)
    const contactRadial = document.getElementById('contact-radial');
    const radialRings = document.querySelectorAll('.radial-ring');
    const orbitalLabels = document.querySelectorAll('.orbital-label');
    const radialText = document.getElementById('radial-text');
    const radialCenter = document.getElementById('radial-center');

    if (contactRadial) {
        let rx = 0, ry = 0, tx = 0, ty = 0;

        contactRadial.addEventListener('mousemove', (e) => {
            const rect = contactRadial.getBoundingClientRect();
            tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        });

        contactRadial.addEventListener('mouseleave', () => { tx = 0; ty = 0; });

        const loop = () => {
            rx += (tx - rx) * 0.05;
            ry += (ty - ry) * 0.05;
            contactRadial.style.transform = `rotateY(${rx * 12}deg) rotateX(${ry * -12}deg)`;
            radialRings.forEach((ring, index) => {
                ring.style.transform = `translate(${rx * (index + 2) * 5}px, ${ry * (index + 2) * 5}px)`;
            });
            orbitalLabels.forEach((label, index) => {
                label.style.transform = `translate(${rx * (index + 1) * -4}px, ${ry * (index + 1) * -4}px)`;
            });
            requestAnimationFrame(loop);
        };
        loop();

        if (radialCenter) {
            radialCenter.addEventListener('mouseenter', () => radialText.textContent = 'INITIATE CONNECTION');
            radialCenter.addEventListener('mouseleave', () => radialText.textContent = 'CONNECT');
            radialCenter.addEventListener('click', () => window.location.href = 'mailto:gokulanathan75@gmail.com');
        }
    }

    // Pipeline Capability Interactive Highlight
    const techItems = document.querySelectorAll('.skill-pill');

    if (techItems.length) {
        techItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const relatedAttr = item.getAttribute('data-related');
                if (relatedAttr) {
                    const relatedIds = relatedAttr.split(',').map(s => s.trim());
                    techItems.forEach(t => {
                        const tId = t.getAttribute('data-id');
                        if (t !== item && relatedIds.includes(tId)) {
                            t.classList.add('is-linked');
                        }
                    });
                }
            });
            item.addEventListener('mouseleave', () => {
                techItems.forEach(t => t.classList.remove('is-linked'));
            });
        });
    }

    // Blueprint deep layer fragments
    const techBlueprints = gsap.utils.toArray('.blueprint-tech');
    if (techBlueprints.length) {
        gsap.from(techBlueprints, {
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.5,
            },
            y: (i, el) => -30 - (i * 10), // super subtle parallax upward
            ease: 'none',
        });

        // initial reveal
        gsap.from(techBlueprints, {
            opacity: 0,
            duration: 1.5,
            stagger: 0.2,
            ease: 'power2.inOut',
            delay: 1, // reveal after main hero contents
        });
    }
}
