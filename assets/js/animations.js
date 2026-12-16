/* ============================================================
   IBRAHIM ELSHISHTAWY — PORTFOLIO ENGINE v4.1
   Varied Per-Element Scroll Animations (animations.js)
   Each section/element enters with its own distinct style while
   keeping all images static on hover and never hiding content.
   ============================================================ */

'use strict';

function setupScrollTriggers() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const PRESETS = {
    'fade-up':     { y: 28, opacity: 0, duration: 0.65, ease: 'power2.out' },
    'slide-left':  { x: -34, opacity: 0, duration: 0.65, ease: 'power3.out' },
    'slide-right': { x: 34, opacity: 0, duration: 0.65, ease: 'power3.out' },
    'zoom-in':     { scale: 0.94, opacity: 0, duration: 0.6, ease: 'back.out(1.25)' },
    'drop-in':     { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out' },
    'tilt-up':     { y: 24, rotateX: 8, opacity: 0, duration: 0.7, ease: 'power3.out', transformPerspective: 900 }
  };

  // 1. Hero immediate staggered entrance
  const heroLeft = document.querySelector('#hero [data-anim="hero-left"]');
  const heroRight = document.querySelector('#hero [data-anim="hero-right"]');
  if (heroLeft) {
    gsap.from(heroLeft, { x: -24, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' });
  }
  if (heroRight) {
    gsap.from(heroRight, { x: 24, scale: 0.96, opacity: 0, duration: 0.75, delay: 0.12, ease: 'power3.out', clearProps: 'transform,opacity' });
  }

  // 2. Per-element varied scroll animations via data-anim
  const animEls = document.querySelectorAll('[data-anim]:not([data-anim="hero-left"]):not([data-anim="hero-right"])');
  animEls.forEach((el, idx) => {
    const type = el.getAttribute('data-anim') || 'fade-up';
    const cfg = PRESETS[type] || PRESETS['fade-up'];

    gsap.from(el, {
      ...cfg,
      delay: (idx % 3) * 0.06,
      immediateRender: false,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true
      }
    });
  });

  // 3. Experience timeline nodes slide from left
  gsap.utils.toArray('.timeline-node').forEach((node) => {
    gsap.from(node, {
      x: -26,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      immediateRender: false,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: node,
        start: 'top 92%',
        once: true
      }
    });
  });

  ScrollTrigger.refresh();
}

window.setupScrollTriggers = setupScrollTriggers;
