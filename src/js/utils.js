/* ============================================
   UTILITIES — Shared Helpers
   ============================================ */

const STORAGE_KEY = 'gk-portfolio-visited';

/**
 * Check if user has visited before (for preloader shortcut)
 */
export function isReturningVisitor() {
    try {
        return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
        return false;
    }
}

/**
 * Mark user as having visited
 */
export function markVisited() {
    try {
        localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
        // Silently fail if localStorage is unavailable
    }
}

/**
 * Check if reduced motion is preferred
 */
export function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Debounce utility
 */
export function debounce(fn, delay = 100) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}
