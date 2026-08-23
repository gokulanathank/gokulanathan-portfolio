/* ============================================
   PROJECT INSPECTION MODE — 3D TILT & HUD
   ============================================ */

export function initProjectInspection() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 768) return;

    const projects = document.querySelectorAll('.project-item');

    projects.forEach((item) => {
        // 1. Data-safe HUD construction
        const num = item.querySelector('.project-item__num')?.innerText || '00';
        const status = item.querySelector('.status')?.innerText || 'ACTIVE';

        const hud = document.createElement('div');
        hud.className = 'project-hud';
        hud.innerHTML = `
      <span class="project-hud__row">PROJECT ${num}</span>
      <span class="project-hud__row">STATUS / ${status.toUpperCase()}</span>
      <span class="project-hud__row" style="color: var(--text); padding-top: 4px; font-weight: bold; border: none;">VIEW PROJECT ↗</span>
    `;
        item.appendChild(hud);

        // 2. Hardware Accelerated Hover Loop
        item.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

        // Safely trap images if they exist without breaking
        const img = item.querySelector('img');
        if (img) {
            img.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }

        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Exact ±3 degree requirement limit
            const rotateX = ((y - centerY) / centerY) * -3;
            const rotateY = ((x - centerX) / centerX) * 3;

            item.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
            item.style.transition = 'none'; // Lock transition during raw movement

            // Opposite direction parallax (depth requirement)
            if (img) {
                const moveX = ((x - centerX) / centerX) * -8;
                const moveY = ((y - centerY) / centerY) * -8;
                img.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.03)`;
                img.style.transition = 'none';
            }
        });

        item.addEventListener('mouseleave', () => {
            item.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            item.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;

            if (img) {
                img.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                img.style.transform = `translate(0px, 0px) scale(1)`;
            }
        });
    });
}
