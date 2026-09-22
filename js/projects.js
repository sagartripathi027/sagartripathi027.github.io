/**
 * projects.js — Interactive 3D Project Flip Cards
 * Handles desktop hover, mobile/tablet tap-to-flip, keyboard navigation,
 * and preserves clickability of external links.
 */

export function initProjectCards() {
  const cards = document.querySelectorAll('.project-flip-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    // Click / Tap listener
    card.addEventListener('click', (e) => {
      // If clicking an external link (GitHub or Live Demo), let it navigate naturally
      if (e.target.closest('a')) {
        return;
      }

      // If clicking the flip-back button on the back face
      if (e.target.closest('.btn-flip-back')) {
        e.stopPropagation();
        card.classList.remove('is-flipped');
        return;
      }

      // On touch devices or screen widths <= 1024px, toggle flip on tap
      const isTouchOrSmall = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 1024;
      if (isTouchOrSmall) {
        // Close other flipped cards for a clean user experience
        cards.forEach((c) => {
          if (c !== card) c.classList.remove('is-flipped');
        });
        card.classList.toggle('is-flipped');
      }
    });

    // Keyboard accessibility: Enter or Space flips the card
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (!e.target.closest('a') && !e.target.closest('button')) {
          e.preventDefault();
          card.classList.toggle('is-flipped');
        }
      }
    });
  });
}

