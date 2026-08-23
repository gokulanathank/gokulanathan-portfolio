/* ============================================
   NAVBAR
   ============================================ */

export function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('[data-nav]');
    const sections = document.querySelectorAll('section[id]');

    if (!navbar) return;

    let lastY = 0;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;

        navbar.classList.toggle('is-scrolled', y > 80);
        navbar.classList.toggle('is-hidden', y > lastY && y > 200);

        lastY = y;
    }, { passive: true });

    // Scroll spy
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link =>
                    link.classList.toggle('is-active', link.dataset.nav === id)
                );
            }
        });
    }, { rootMargin: '-20% 0px -80% 0px' });

    sections.forEach(s => observer.observe(s));

    // Mobile toggle
    toggle?.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('is-open');
        toggle.classList.toggle('is-active', open);
        document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileMenu?.querySelectorAll('a').forEach(a =>
        a.addEventListener('click', () => {
            mobileMenu.classList.remove('is-open');
            toggle.classList.remove('is-active');
            document.body.style.overflow = '';
        })
    );
}
