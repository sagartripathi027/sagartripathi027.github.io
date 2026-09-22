/**
 * animations.js — Scroll Reveal and Interaction Animations
 */

export function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .project-flip-card, .skill-category-card, .cert-dash-card');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px 80px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }
}
