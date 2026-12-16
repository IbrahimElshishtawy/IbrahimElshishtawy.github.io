/* ============================================================
   IBRAHIM ELSHISHTAWY — PORTFOLIO ENGINE v4.0
   Lightweight, Non-Blocking Scroll Animations (animations.js)
   Never hides content permanently on hash jumps or slow scrolls.
   ============================================================ */

'use strict';

function setupScrollTriggers() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.bento-reveal').forEach((el) => {
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      immediateRender: false,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true
      }
    });
  });

  gsap.utils.toArray('.timeline-node').forEach((node) => {
    gsap.from(node, {
      x: -18,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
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
