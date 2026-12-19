export function initScrollAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targets = [
    ...Array.from(document.querySelectorAll('.skills__category')).map((el) => ({
      el,
      threshold: 0.5,
      rootMargin: '0px 0px -15% 0px',
    })),
    ...Array.from(document.querySelectorAll('.skills__extra')).map((el) => ({
      el,
      threshold: 0.8,
      rootMargin: '0px 0px -15% 0px',
    })),
    ...Array.from(document.querySelectorAll('.education')).map((el) => ({
      el,
      threshold: 0.6,
      rootMargin: '0px 0px -15% 0px',
    })),
  ];

  if (!targets.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach(({ el }) => el.classList.add('in-view'));
    return;
  }

  const remaining = new Set(targets.map(({ el }) => el));
  const observers = [];

  function reveal(el, observer) {
    if (!remaining.has(el)) return;
    el.classList.add('in-view');
    remaining.delete(el);
    if (observer) observer.unobserve(el);
    if (remaining.size === 0) {
      window.removeEventListener('scroll', revealAtBottom);
    }
  }

  function revealAtBottom() {
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (!atBottom) return;
    Array.from(remaining).forEach((el) => reveal(el));
    observers.forEach((obs) => obs.disconnect());
  }

  targets.forEach(({ el, threshold, rootMargin }) => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target, obs);
          }
        });
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    observers.push(observer);
  });

  window.addEventListener('scroll', revealAtBottom, { passive: true });
}
