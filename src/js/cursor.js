/* ============================================
   PREMIUM CUSTOM CURSOR SYSTEM
   ============================================ */

export function initCursor() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(pointer: fine)').matches) return; // Desktop only

  // ── 1. DOM SETUP ──
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';

  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.innerHTML = '<span class="cursor-ring__text">VIEW ↗</span>';

  document.body.appendChild(dot);
  document.body.appendChild(ring);

  const style = document.createElement('style');
  style.textContent = `
    .cursor-dot {
      position: fixed;
      top: 0; left: 0;
      width: 4px; height: 4px;
      background: var(--text);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      mix-blend-mode: difference;
    }
    .cursor-ring {
      position: fixed;
      top: 0; left: 0;
      width: 28px; height: 28px;
      border: 1px solid rgba(220, 220, 230, 0.4);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: translate(-50%, -50%);
      transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                  height 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                  border-color 0.3s ease,
                  background-color 0.3s ease,
                  opacity 0.2s ease;
      opacity: 0;
      backdrop-filter: blur(2px);
    }
    .cursor-ring__text {
      color: #0a0a0c;
      font-family: var(--font-mono);
      font-size: 8px;
      font-weight: 600;
      letter-spacing: 0.1em;
      opacity: 0;
      transition: opacity 0.2s ease;
      transform: translateY(1px);
    }
    .cursor-ring.is-hover {
      width: 45px; height: 45px;
      border-color: var(--accent);
      background: rgba(196, 148, 60, 0.05); /* very faint accent */
    }
    .cursor-ring.is-view {
      width: 60px; height: 60px;
      background: var(--text); /* Solid white/ivory */
      border-color: var(--text);
      mix-blend-mode: normal;
    }
    .cursor-ring.is-view .cursor-ring__text {
      opacity: 1;
    }
    .cursor-ring.is-about {
      width: 40px; height: 40px;
      border-color: var(--accent);
      background: rgba(196, 148, 60, 0.05);
    }
    .cursor-dot.is-about {
      background: var(--accent);
      mix-blend-mode: normal;
      box-shadow: 0 0 4px var(--accent-softer);
    }
    
    body:has(.cursor-dot) { cursor: none; }
    body:has(.cursor-dot) a,
    body:has(.cursor-dot) button,
    body:has(.cursor-dot) .project-item { cursor: none; }

    /* Word Wake Hover Effect */
    .word-wake {
      display: inline-block;
      transition: color 0.4s ease, text-shadow 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .word-wake:hover {
      color: var(--accent);
      text-shadow: 0 0 12px rgba(196, 148, 60, 0.4);
      transform: scale(1.02) translateY(-1px);
      z-index: 2;
    }
  `;
  document.head.appendChild(style);

  // ── 2. WORD WAKE TEXT SPLITTING ──
  function wrapWords(element) {
    if (!element) return;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
      if (node.nodeValue.trim().length === 0) return;
      const words = node.nodeValue.split(/(\s+)/);
      const fragment = document.createDocumentFragment();
      words.forEach(word => {
        if (word.trim().length > 0) {
          const span = document.createElement('span');
          span.className = 'word-wake';
          span.textContent = word;
          fragment.appendChild(span);
        } else {
          fragment.appendChild(document.createTextNode(word));
        }
      });
      node.parentNode.replaceChild(fragment, node);
    });
  }

  wrapWords(document.querySelector('.hero__desc'));
  wrapWords(document.querySelector('.about__lead'));
  wrapWords(document.querySelector('.about__body'));

  // ── 3. CURSOR PHYSICS ──
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let dotX = mx, dotY = my;
  let ringX = mx, ringY = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    ring.style.opacity = '1';
    dot.style.opacity = '1';

    // Background Atmospheric Glow Parallax Connection
    const bg = document.querySelector('.editorial-bg');
    if (bg) {
      // Map mouse position to a very subtle 48% -> 52% gradient center
      const xPercent = 48 + (mx / window.innerWidth) * 4;
      const yPercent = 38 + (my / window.innerHeight) * 4;
      bg.style.background = `radial-gradient(circle at ${xPercent}% ${yPercent}%, rgba(25, 23, 21, 1) 0%, #0a0a0c 80%)`;
    }
  });

  document.addEventListener('mouseleave', () => {
    ring.style.opacity = '0';
    dot.style.opacity = '0';
  });

  (function loop() {
    // Tight loop for dot
    dotX += (mx - dotX) * 0.3;
    dotY += (my - dotY) * 0.3;
    // Lax loop for ring (movement delay)
    ringX += (mx - ringX) * 0.12;
    ringY += (my - ringY) * 0.12;

    dot.style.transform = `translate(calc(-50% + ${dotX}px), calc(-50% + ${dotY}px))`;
    ring.style.transform = `translate(calc(-50% + ${ringX}px), calc(-50% + ${ringY}px))`;
    requestAnimationFrame(loop);
  })();

  // ── 4. MAGENTIC BUTTONS & HOVERS ──
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
  });

  document.querySelectorAll('.project-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('is-view');
      dot.style.opacity = '0'; // Hide dot inside view cursor
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('is-view');
      dot.style.opacity = '1';
    });
  });

  // About Section Special Hovers
  document.querySelectorAll('.focus-item, .across-module, .explore-toggle, .build-cat').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('is-about');
      dot.classList.add('is-about');
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('is-about');
      dot.classList.remove('is-about');
    });
  });

  // Magnetic CTA Logic
  document.querySelectorAll('.hero__cta, .rail-item, .radial-center').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.1; // Max 2-5px limit
      const y = (e.clientY - rect.top - rect.height / 2) * 0.1;
      btn.style.transform = `translate(${x}px, ${y}px)`;
      btn.style.transition = 'none';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px)`;
      btn.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
  });
}
