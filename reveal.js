/* Copyright (c) 2026 Mustafa Uzumeri. All rights reserved. */

/**
 * Scroll reveal animation script.
 * Observes elements with class 'reveal' and adds 'reveal--visible' when they enter viewport.
 *
 * A block shows as soon as its top edge is 40px inside the screen, whatever its height. (Until
 * 2026-12-12 it waited for 15% of the block, so a block several screens tall stayed blank until the
 * reader had scrolled hundreds of pixels into it.) Blocks that arrive together fade in one after
 * another, 80ms apart and at most 240ms late. (The delay used to grow with a block's position on
 * the page, so the fortieth block waited over three seconds.)
 */
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');

  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      let batch = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(batch, 3) * 80}ms`;
          batch += 1;
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  reveals.forEach((el) => observer.observe(el));
})();
