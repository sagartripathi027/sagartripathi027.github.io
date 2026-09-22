/**
 * scene.js — Main Three.js Scene Controller
 * Manages the full-width cinematic space canvas, camera parallax, dynamic lighting,
 * and responsive rendering loops.
 */
import * as THREE from 'three';
import { createStarfield, createHologramGlobe, updateHologramGlobe } from './particles.js';
import { initMouseParallax, updateParallaxCamera } from './effects.js';

let scene;
let camera;
let renderer;
let clock;
let animationFrameId = null;
let isVisible = true;
let prefersReducedMotion = false;
let globeElements = null;
let globePointLight = null;

/**
 * Initialize Hero 3D Experience
 * @param {HTMLElement} canvasElement - Canvas element to render into
 * @param {HTMLElement} heroSection - Parent hero section for intersection monitoring
 */
export function initHeroThreeScene(canvasElement, heroSection) {
  if (!canvasElement) return;

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  prefersReducedMotion = mediaQuery.matches;
  mediaQuery.addEventListener('change', () => {
    prefersReducedMotion = mediaQuery.matches;
  });

  const isMobile = window.innerWidth < 768;

  // 1. Scene & Clock
  scene = new THREE.Scene();
  clock = new THREE.Clock();

  // 2. Camera Setup (Covers full-width panoramic view)
  const width = canvasElement.clientWidth || window.innerWidth;
  const height = canvasElement.clientHeight || window.innerHeight;
  camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
  camera.position.set(0, 0, 8.8);

  // 3. Renderer Setup
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvasElement,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    console.warn('WebGL is not supported or failed to initialize:', err);
    return;
  }

  renderer.setSize(width, height, false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 4. Atmospheric Blue, Cyan & Violet Point Lights
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.55);
  scene.add(ambientLight);

  // Glowing Cyan Light illuminating globe and mountains
  const isDesktop = window.innerWidth >= 992;
  const gx = isDesktop ? 3.2 : 0;
  globePointLight = new THREE.PointLight(0x00f5ff, 4.2, 40);
  globePointLight.position.set(gx, 0.25, 3.8);
  scene.add(globePointLight);

  // Violet Rim Accent Light
  const violetLight = new THREE.PointLight(0xc084fc, 3.0, 30);
  violetLight.position.set(gx + 1.8, 2.5, 2.8);
  scene.add(violetLight);

  // Deep Blue Cosmic Fill Light
  const blueFillLight = new THREE.PointLight(0x38bdf8, 2.4, 35);
  blueFillLight.position.set(-3.5, 0.5, 4.0);
  scene.add(blueFillLight);

  // 5. Populate Scene Elements
  createStarfield(scene, isMobile);
  globeElements = createHologramGlobe(scene, isMobile);

  // 6. Interactive Mouse Parallax Controller
  initMouseParallax(heroSection || window, camera);

  // 7. Performance: Pause rendering when hero is not visible
  if (heroSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        isVisible = entry.isIntersecting;
        if (isVisible && !animationFrameId) {
          clock.start();
          renderLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }

  // 8. Responsive Resize Handler
  function onWindowResize() {
    if (!renderer || !canvasElement) return;
    const newWidth = canvasElement.clientWidth || window.innerWidth;
    const newHeight = canvasElement.clientHeight || window.innerHeight;

    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(newWidth, newHeight, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const desktop = window.innerWidth >= 992;
    if (globeElements && globeElements.globeGroup) {
      globeElements.globeGroup.position.x = desktop ? 3.2 : 0;
      globeElements.globeGroup.position.y = desktop ? 0.25 : 1.1;
    }
    if (globePointLight) {
      globePointLight.position.x = desktop ? 3.2 : 0;
    }
  }

  window.addEventListener('resize', onWindowResize, { passive: true });

  // 9. Animation Loop
  function renderLoop() {
    if (!isVisible) {
      animationFrameId = null;
      return;
    }

    animationFrameId = requestAnimationFrame(renderLoop);

    const delta = Math.min(clock.getDelta(), 0.1);
    const elapsedTime = clock.getElapsedTime();

    updateHologramGlobe(delta, elapsedTime, globeElements);
    updateParallaxCamera(camera, prefersReducedMotion);

    renderer.render(scene, camera);
  }

  renderLoop();
}
