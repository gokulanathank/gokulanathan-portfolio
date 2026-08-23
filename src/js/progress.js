/* ============================================
   LEFT-SIDE SCROLL PROGRESS NAVIGATION
   ============================================ */

export function initProgress() {
    if (window.innerWidth < 768) return; // Hide on mobile

    // ── HTML INJECTION ──
    const progressHTML = `
    <nav class="scroll-nav" aria-label="Scroll Progress">
      <div class="scroll-nav__track">
        <div class="scroll-nav__fill" id="scroll-fill"></div>
      </div>
      <div class="scroll-nav__label" id="scroll-label">
        <span class="scroll-nav__dot"></span>
        <span class="scroll-nav__text" id="scroll-text">HOME</span>
      </div>
    </nav>
  `;
    document.body.insertAdjacentHTML('beforeend', progressHTML);

    const style = document.createElement('style');
    style.textContent = `
    .scroll-nav {
      position: fixed;
      left: 3vw;
      top: 50%;
      transform: translateY(-50%);
      height: 40vh;
      display: flex;
      align-items: center;
      z-index: 9000;
      mix-blend-mode: difference;
    }
    .scroll-nav__track {
      position: relative;
      width: 1px;
      height: 100%;
      background: rgba(220, 220, 230, 0.1);
      margin-left: 5px;
    }
    .scroll-nav__fill {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 0%;
      background: var(--accent);
      transition: height 0.1s linear;
    }
    .scroll-nav__label {
      position: absolute;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 12px;
      left: 1px;
      transform: translateY(-50%);
      transition: top 0.1s linear;
      top: 0%;
    }
    .scroll-nav__dot {
      width: 9px;
      height: 9px;
      background: var(--bg);
      border: 1px solid var(--accent);
      border-radius: 50%;
      transition: transform 0.3s ease, background 0.3s ease;
    }
    .scroll-nav__label:hover .scroll-nav__dot {
      background: var(--accent);
      transform: scale(1.2);
    }
    .scroll-nav__text {
      font-family: var(--font-mono);
      font-size: 9px;
      letter-spacing: 0.1em;
      color: var(--text);
      text-transform: uppercase;
      opacity: 0.6;
      transition: opacity 0.3s ease, transform 0.3s ease;
      white-space: nowrap;
    }
    .scroll-nav__label:hover .scroll-nav__text {
      opacity: 1;
      transform: translateX(3px);
    }
    @media (max-width: 1024px) {
      .scroll-nav { left: 2vw; }
    }
  `;
    document.head.appendChild(style);

    // ── SCROLL FILL LOGIC ──
    const fill = document.getElementById('scroll-fill');
    const labelObj = document.getElementById('scroll-label');
    const textObj = document.getElementById('scroll-text');

    window.addEventListener('scroll', () => {
        // Calculate total scrollable height
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPos = window.scrollY;

        let scrolled = (scrollPos / docHeight) * 100;
        if (scrolled < 0) scrolled = 0;
        if (scrolled > 100) scrolled = 100;

        // The line fills progressively
        fill.style.height = `${scrolled}%`;
        // The active label tracks the line visually downward
        labelObj.style.top = `${scrolled}%`;
    }, { passive: true });

    // ── SECTION TRACKING ──
    // Identify the target sections
    const sections = [
        { id: 'hero', name: 'HOME' },
        { id: 'about', name: 'ABOUT' },
        { id: 'work', name: 'PROJECTS' },
        { id: 'contact', name: 'CONTACT' }
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Look up name
                const match = sections.find(s => s.id === entry.target.id);
                if (match && textObj.innerText !== match.name) {
                    // Subtle fade/vertical animation when swapping labels
                    textObj.style.opacity = '0';
                    textObj.style.transform = 'translateY(5px)';

                    setTimeout(() => {
                        textObj.innerText = match.name;
                        textObj.style.opacity = '0.6';
                        textObj.style.transform = 'translateY(0)';
                    }, 200); // 200ms swap
                }
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: "-20% 0px -20% 0px"
    });

    sections.forEach(sec => {
        const el = document.getElementById(sec.id);
        if (el) observer.observe(el);
    });

    // ── CLICK TO SCROLL ──
    labelObj.addEventListener('click', () => {
        // Scroll directly to the active visible fragment smoothly
        const currentName = textObj.innerText;
        const targetSec = sections.find(s => s.name === currentName);
        if (targetSec) {
            const el = document.getElementById(targetSec.id);
            if (el) {
                window.scrollTo({
                    top: el.offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
}
