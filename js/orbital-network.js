/**
 * orbital-network.js — Interactive Orbital Node Architecture
 * Scoped to each dedicated section container.
 * Computes radial alternating node positions, draws dynamic SVG connection lines,
 * animates traveling energy pulses, and binds interactive hover tooltips.
 */

export function initOrbitalNetwork(sectionTarget, { theme = 'backend' } = {}) {
  const section = typeof sectionTarget === 'string' ? document.querySelector(sectionTarget) : sectionTarget;
  if (!section) return;

  const stageWrapper = section.querySelector('.orbital-stage-wrapper');
  const centralCore = section.querySelector('.orbital-central-core');
  const connectionsSvg = section.querySelector('.orbital-connections-svg');
  const nodes = section.querySelectorAll('.orbital-node');

  if (!stageWrapper || !centralCore || nodes.length === 0) return;

  // Mathematical Node Layout (Radial Alternating Orbit)
  const nodeCount = nodes.length;
  const lineMap = new Map();

  function updateNetworkLayout() {
    const cx = stageWrapper.clientWidth / 2;
    const cy = stageWrapper.clientHeight / 2;

    const width = window.innerWidth;
    let rInner, rOuter;

    if (width > 1024) {
      rInner = 190;
      rOuter = 295;
    } else if (width > 768) {
      rInner = 150;
      rOuter = 235;
    } else if (width > 480) {
      rInner = 115;
      rOuter = 185;
    } else {
      // Mobile responsive: dynamically calculate based on cx and node size to guarantee containment
      const safeMargin = width <= 380 ? 32 : 36;
      rOuter = Math.min(150, Math.max(88, Math.floor(cx - safeMargin)));
      rInner = Math.max(52, Math.floor(rOuter * 0.60));
    }

    // Clear previous SVG lines
    connectionsSvg.innerHTML = '';

    nodes.forEach((node, idx) => {
      // Alternate between inner and outer orbits for clear breathing space
      const isOuter = idx % 2 === 1;
      const radius = isOuter ? rOuter : rInner;
      
      // Calculate angle with offset for symmetric distribution
      const angle = (idx / nodeCount) * Math.PI * 2 - Math.PI / 2;

      const nx = cx + Math.cos(angle) * radius;
      const ny = cy + Math.sin(angle) * radius;

      // Position Node
      node.style.left = `${nx}px`;
      node.style.top = `${ny}px`;
      node.style.animationDelay = `${(idx * 0.3).toFixed(2)}s`;

      // Draw SVG Connection Line from Core center (cx, cy) to Node (nx, ny)
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', cx);
      line.setAttribute('y1', cy);
      line.setAttribute('x2', nx);
      line.setAttribute('y2', ny);
      line.setAttribute('class', 'node-connection-line');
      connectionsSvg.appendChild(line);

      // Draw animated traveling data pulse line
      const pulseLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      pulseLine.setAttribute('x1', cx);
      pulseLine.setAttribute('y1', cy);
      pulseLine.setAttribute('x2', nx);
      pulseLine.setAttribute('y2', ny);
      pulseLine.setAttribute('class', 'data-pulse-line');
      pulseLine.style.animationDelay = `${(idx * 0.25).toFixed(2)}s`;
      connectionsSvg.appendChild(pulseLine);

      lineMap.set(node, line);
    });
  }

  // Initial layout calculation
  updateNetworkLayout();

  // Resize listener
  window.addEventListener('resize', updateNetworkLayout, { passive: true });

  // 3. Interactive Hover Highlights
  nodes.forEach((node) => {
    node.addEventListener('mouseenter', () => {
      const line = lineMap.get(node);
      if (line) {
        line.classList.add('is-active');
      }
    });

    node.addEventListener('mouseleave', () => {
      const line = lineMap.get(node);
      if (line) {
        line.classList.remove('is-active');
      }
    });
  });
}

