/**
 * main.js — Main Application Entry Point
 * Orchestrates Three.js scene, responsive navigation, and scroll animations.
 */
import { initHeroThreeScene } from './three/scene.js';
import { initNavigation } from './navigation.js';
import { initScrollAnimations } from './animations.js';
import { initProjectCards } from './projects.js';
import { initOrbitalNetwork } from './orbital-network.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Responsive Navigation
  initNavigation();

  // 2. Initialize Three.js 3D Hero Scene
  const canvasElement = document.getElementById('hero-canvas');
  const heroSection = document.getElementById('hero');
  if (canvasElement) {
    initHeroThreeScene(canvasElement, heroSection);
  }

  // 3. Initialize Scroll Reveal Animations
  initScrollAnimations();

  // 4. Initialize Interactive 3D Project Flip Cards
  initProjectCards();

  // 5. Initialize Dedicated Orbital Concept Sections
  initOrbitalNetwork('#backend', { theme: 'backend' });
  initOrbitalNetwork('#ai-ml', { theme: 'aiml' });
});

