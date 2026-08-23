/* ============================================
   MAIN ENTRY
   ============================================ */

import './styles/index.css';
import { initPreloader } from './js/preloader.js';
import { initNavbar } from './js/navbar.js';
import { initSmoothScroll } from './js/smooth-scroll.js';
import { initAnimations } from './js/animations.js';
import { initCaseStudy } from './js/case-study.js';
import { initCursor } from './js/cursor.js';
import { initProgress } from './js/progress.js';
import { initBackground } from './js/background.js';
import { initSkills } from './js/skills.js';
import { initBlueprint3D } from './js/blueprint3d.js';
import { initProjectInspection } from './js/project-inspection.js';

document.addEventListener('DOMContentLoaded', () => {
  initPreloader(() => {
    initSmoothScroll();
    initNavbar();
    initAnimations();
    initCaseStudy();
    initSkills();
    initBackground();
    initBlueprint3D();
    initProjectInspection();

    // Custom cursor & progress navigation — desktop pointer devices only
    if (window.matchMedia('(pointer: fine)').matches) {
      initCursor();
      initProgress();
    }
  });
});
