/**
 * effects.js — Interactive Parallax & Floating Tech Badge Physics
 * Controls mouse tilt on Three.js camera/scene and coordinates DOM floating tags.
 */

const mouseState = {
  targetX: 0,
  targetY: 0,
  currentX: 0,
  currentY: 0,
};

/**
 * Setup smooth mouse parallax tracking across viewport
 */
export function initMouseParallax(containerElement, camera) {
  const onMouseMove = (event) => {
    // Window-wide normalized coordinates
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = -(event.clientY / window.innerHeight) * 2 + 1;

    mouseState.targetX = x;
    mouseState.targetY = y;

    // Apply parallax translation to floating technology tags
    const floatingTags = document.querySelectorAll('.floating-tech-tag');
    floatingTags.forEach((tag, idx) => {
      const depth = parseFloat(tag.dataset.depth || (idx + 1) * 12);
      const moveX = mouseState.targetX * depth;
      const moveY = -mouseState.targetY * depth;
      tag.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });

    // Subtle parallax on silhouette
    const silhouette = document.querySelector('.hero-silhouette-layer');
    if (silhouette) {
      silhouette.style.transform = `translate3d(${mouseState.targetX * 8}px, ${-mouseState.targetY * 5}px, 0)`;
    }
  };

  const onMouseLeave = () => {
    mouseState.targetX = 0;
    mouseState.targetY = 0;

    const floatingTags = document.querySelectorAll('.floating-tech-tag');
    floatingTags.forEach((tag) => {
      tag.style.transform = 'translate3d(0, 0, 0)';
    });

    const silhouette = document.querySelector('.hero-silhouette-layer');
    if (silhouette) {
      silhouette.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseleave', onMouseLeave, { passive: true });

  return () => {
    window.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseleave', onMouseLeave);
  };
}

/**
 * Updates camera parallax tilt smoothly
 */
export function updateParallaxCamera(camera, prefersReducedMotion = false) {
  if (!camera) return;

  mouseState.currentX += (mouseState.targetX - mouseState.currentX) * 0.05;
  mouseState.currentY += (mouseState.targetY - mouseState.currentY) * 0.05;

  if (prefersReducedMotion) return;

  // Gentle camera tilt
  camera.position.x = mouseState.currentX * 0.6;
  camera.position.y = mouseState.currentY * 0.4;
  camera.lookAt(0, 0.2, 0);
}
