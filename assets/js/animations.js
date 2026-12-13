/* ==========================================================================
   FRAME & VOWS — Subtle Editorial Animations & Header Scroll State
   ========================================================================== */

export function initAnimations() {
  document.documentElement.classList.add('js-ready');
  initHeaderScroll();
  initScrollReveal();
}

function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => {
    if (window.scrollY > 36) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

export function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
}
