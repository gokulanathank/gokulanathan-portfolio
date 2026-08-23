/* ============================================
   SKILLS — Category Tab Interaction
   ============================================ */

export function initSkills() {
    const container = document.getElementById('skills-universe');
    if (!container) return;

    const buttons = container.querySelectorAll('.skills__cat-btn');
    const panels = container.querySelectorAll('.skills__panel-items');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.skillCat;

            // Update buttons
            buttons.forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');

            // Update panels
            panels.forEach(p => {
                if (p.dataset.cat === cat) {
                    p.hidden = false;
                    // Re-trigger animation
                    p.style.animation = 'none';
                    p.offsetHeight; // force reflow
                    p.style.animation = '';
                } else {
                    p.hidden = true;
                }
            });
        });
    });
}
