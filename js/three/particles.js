/**
 * particles.js — Interactive Cinematic Glowing Digital Planet, Kinetic Orbital Rings & Starfield
 * Recreates the target design: deep-space nebula atmosphere, luminous planetary core,
 * bright digital data grids, multiple kinetic orbital rings with traveling particle swarms.
 */
import * as THREE from 'three';

let globeGroup;
let starSystem;
let ringMesh1, ringMesh2, ringMesh3;
let ringParticles1, ringParticles2;
let floatingDust;
let coronaSprite;
let surfaceNodes;
let baseSphereMesh;
let kernelMesh;

/**
 * Creates soft glowing circular textures for particles and nodes
 */
function createCircleGlowTexture(colorInner = 'rgba(0, 245, 255, 1)', colorOuter = 'rgba(0, 245, 255, 0)') {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, colorInner);
  gradient.addColorStop(0.35, colorInner);
  gradient.addColorStop(0.7, colorOuter);
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(32, 32, 32, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates radiant atmospheric planetary corona aura behind the digital planet
 */
function createAtmosphericCoronaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  gradient.addColorStop(0.12, 'rgba(0, 245, 255, 0.85)');
  gradient.addColorStop(0.32, 'rgba(0, 140, 255, 0.55)');
  gradient.addColorStop(0.58, 'rgba(139, 92, 246, 0.28)');
  gradient.addColorStop(0.80, 'rgba(2, 6, 23, 0.08)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a procedural digital globe texture with glowing continent network clusters and data coordinates
 */
function createDigitalGlobeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Deep space ocean gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  bgGrad.addColorStop(0, '#020924');
  bgGrad.addColorStop(0.5, '#041642');
  bgGrad.addColorStop(1, '#020924');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 2048, 1024);

  // Fine Latitude lines (parallels)
  ctx.strokeStyle = 'rgba(0, 245, 255, 0.18)';
  ctx.lineWidth = 1.2;
  for (let lat = 64; lat < 1024; lat += 64) {
    ctx.beginPath();
    ctx.moveTo(0, lat);
    ctx.lineTo(2048, lat);
    ctx.stroke();
  }

  // Fine Longitude lines (meridians)
  for (let lon = 64; lon < 2048; lon += 64) {
    ctx.beginPath();
    ctx.moveTo(lon, 0);
    ctx.lineTo(lon, 1024);
    ctx.stroke();
  }

  // Equator luminous highlight
  ctx.strokeStyle = 'rgba(0, 245, 255, 0.45)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(0, 512);
  ctx.lineTo(2048, 512);
  ctx.stroke();

  // Procedural Digital Continents (clusters of glowing data hubs & connecting cybernetic tracks)
  const continentHubs = [
    // North America region
    { cx: 500, cy: 320, rx: 220, ry: 130, count: 90 },
    // South America region
    { cx: 660, cy: 640, rx: 140, ry: 190, count: 65 },
    // Europe / UK region
    { cx: 1080, cy: 260, rx: 150, ry: 110, count: 70 },
    // Asia region
    { cx: 1420, cy: 340, rx: 240, ry: 160, count: 110 },
    // Africa region
    { cx: 1120, cy: 540, rx: 160, ry: 180, count: 80 },
    // Australia region
    { cx: 1680, cy: 680, rx: 140, ry: 100, count: 50 },
  ];

  // Pseudo-random deterministic distribution
  let seed = 12345;
  function pseudoRand() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  continentHubs.forEach(({ cx, cy, rx, ry, count }) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const angle = pseudoRand() * Math.PI * 2;
      const dist = Math.sqrt(pseudoRand());
      const px = Math.floor(cx + Math.cos(angle) * rx * dist);
      const py = Math.floor(cy + Math.sin(angle) * ry * dist);

      if (px >= 0 && px < 2048 && py >= 0 && py < 1024) {
        pts.push({ x: px, y: py });

        // Glowing node
        ctx.fillStyle = pseudoRand() > 0.3 ? '#00f5ff' : '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, pseudoRand() > 0.7 ? 2.5 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Interconnect nearby points with cybernetic grid tracks
    ctx.lineWidth = 0.8;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < Math.min(i + 5, pts.length); j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dSq = dx * dx + dy * dy;
        if (dSq < 6500) {
          ctx.strokeStyle = 'rgba(0, 200, 255, 0.45)';
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates panoramic deep-space starfield across the full hero
 */
export function createStarfield(scene, isMobile = false) {
  const starCount = isMobile ? 220 : 550;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 52;
    positions[i3 + 1] = (Math.random() - 0.5) * 30;
    positions[i3 + 2] = -4 - Math.random() * 22;

    const tint = Math.random();
    if (tint > 0.75) {
      colors[i3] = 0.0; colors[i3 + 1] = 0.96; colors[i3 + 2] = 1.0; // electric cyan
    } else if (tint > 0.5) {
      colors[i3] = 0.35; colors[i3 + 1] = 0.65; colors[i3 + 2] = 1.0; // laser blue
    } else if (tint > 0.3) {
      colors[i3] = 0.78; colors[i3 + 1] = 0.52; colors[i3 + 2] = 0.98; // violet
    } else {
      colors[i3] = 0.95; colors[i3 + 1] = 0.98; colors[i3 + 2] = 1.0; // diamond white
    }
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    map: createCircleGlowTexture('rgba(255, 255, 255, 1)', 'rgba(0, 210, 255, 0.5)'),
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  starSystem = new THREE.Points(geometry, material);
  scene.add(starSystem);
  return starSystem;
}

/**
 * Creates the large glowing digital planet with luminous atmospheric aura,
 * digital continent network, 3D latitude/longitude cage, and kinetic orbital rings.
 */
export function createHologramGlobe(scene, isMobile = false) {
  globeGroup = new THREE.Group();

  const radius = isMobile ? 1.85 : 2.4;

  // 1. Atmospheric Planetary Corona Aura (Radiant billboard glow behind the planet)
  const coronaMat = new THREE.SpriteMaterial({
    map: createAtmosphericCoronaTexture(),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.95,
  });
  coronaSprite = new THREE.Sprite(coronaMat);
  coronaSprite.scale.set(radius * 3.7, radius * 3.7, 1);
  coronaSprite.position.set(0, 0, -0.2);
  globeGroup.add(coronaSprite);

  // 2. Solid Luminous Digital Planet Core (with textured continents & internal glow)
  const globeGeo = new THREE.SphereGeometry(radius * 0.988, 64, 64);
  const globeTexture = createDigitalGlobeTexture();
  const globeMat = new THREE.MeshPhongMaterial({
    map: globeTexture,
    emissive: 0x0044aa,
    emissiveIntensity: 0.85,
    color: 0x06183d,
    shininess: 70,
    transparent: true,
    opacity: 0.96,
  });
  baseSphereMesh = new THREE.Mesh(globeGeo, globeMat);
  globeGroup.add(baseSphereMesh);

  // 3. 3D Latitude & Longitude Luminous Cage (Cyan Additive Grid)
  const latLongGeo = new THREE.SphereGeometry(radius * 1.008, 40, 40);
  const latLongMat = new THREE.MeshBasicMaterial({
    color: 0x00f5ff,
    wireframe: true,
    transparent: true,
    opacity: 0.40,
    blending: THREE.AdditiveBlending,
  });
  const latLongMesh = new THREE.Mesh(latLongGeo, latLongMat);
  globeGroup.add(latLongMesh);

  // 4. Geodesic Triangulation Wireframe Overlay
  const geodesicGeo = new THREE.IcosahedronGeometry(radius * 1.016, 3);
  const geodesicMat = new THREE.MeshBasicMaterial({
    color: 0x00d2ff,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
  });
  const geodesicMesh = new THREE.Mesh(geodesicGeo, geodesicMat);
  globeGroup.add(geodesicMesh);

  // 5. Surface Neural / Network Data Hotspots (Bright pulsating nodes)
  const nodeCount = isMobile ? 100 : 220;
  const nodeGeo = new THREE.BufferGeometry();
  const nodePos = new Float32Array(nodeCount * 3);

  for (let i = 0; i < nodeCount; i++) {
    const i3 = i * 3;
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = radius * (1.008 + Math.random() * 0.025);

    nodePos[i3] = r * Math.sin(phi) * Math.cos(theta);
    nodePos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    nodePos[i3 + 2] = r * Math.cos(phi);
  }

  nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
  const nodeMat = new THREE.PointsMaterial({
    size: isMobile ? 0.24 : 0.32,
    map: createCircleGlowTexture('rgba(0, 245, 255, 1)', 'rgba(0, 210, 255, 0.6)'),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  surfaceNodes = new THREE.Points(nodeGeo, nodeMat);
  globeGroup.add(surfaceNodes);

  // 6. Inner Pulsating Energy Kernel (Violet Core)
  const kernelGeo = new THREE.IcosahedronGeometry(radius * 0.46, 1);
  const kernelMat = new THREE.MeshBasicMaterial({
    color: 0xc084fc,
    wireframe: true,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
  });
  kernelMesh = new THREE.Mesh(kernelGeo, kernelMat);
  globeGroup.add(kernelMesh);

  // 7. MULTIPLE KINETIC ORBITAL RINGS
  // Ring 1: Primary Neon Cyan Track (tilted ~22°)
  const ring1Geo = new THREE.TorusGeometry(radius * 1.48, 0.024, 16, 160);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0x00f5ff,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
  });
  ringMesh1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ringMesh1.rotation.x = Math.PI / 2.75;
  ringMesh1.rotation.y = Math.PI / 7.5;
  globeGroup.add(ringMesh1);

  // Ring 1 Traveling Particle Swarm
  const pCount1 = isMobile ? 40 : 75;
  const pGeo1 = new THREE.BufferGeometry();
  const pPos1 = new Float32Array(pCount1 * 3);
  for (let i = 0; i < pCount1; i++) {
    const angle = (i / pCount1) * Math.PI * 2;
    const r = radius * 1.48;
    pPos1[i * 3] = r * Math.cos(angle);
    pPos1[i * 3 + 1] = r * Math.sin(angle);
    pPos1[i * 3 + 2] = (Math.random() - 0.5) * 0.06;
  }
  pGeo1.setAttribute('position', new THREE.BufferAttribute(pPos1, 3));
  ringParticles1 = new THREE.Points(pGeo1, new THREE.PointsMaterial({
    size: 0.18,
    color: 0x00f5ff,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    map: createCircleGlowTexture('rgba(0, 245, 255, 1)', 'rgba(0, 245, 255, 0.5)'),
    depthWrite: false,
  }));
  ringMesh1.add(ringParticles1);

  // Ring 2: Neon Violet / Magenta Energy Orbit (tilted ~62°)
  const ring2Geo = new THREE.TorusGeometry(radius * 1.76, 0.020, 16, 160);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0xc084fc,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
  });
  ringMesh2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ringMesh2.rotation.x = -Math.PI / 3.1;
  ringMesh2.rotation.y = Math.PI / 4.2;
  globeGroup.add(ringMesh2);

  // Ring 2 Traveling Particle Swarm
  const pCount2 = isMobile ? 30 : 55;
  const pGeo2 = new THREE.BufferGeometry();
  const pPos2 = new Float32Array(pCount2 * 3);
  for (let i = 0; i < pCount2; i++) {
    const angle = (i / pCount2) * Math.PI * 2;
    const r = radius * 1.76;
    pPos2[i * 3] = r * Math.cos(angle);
    pPos2[i * 3 + 1] = r * Math.sin(angle);
    pPos2[i * 3 + 2] = (Math.random() - 0.5) * 0.05;
  }
  pGeo2.setAttribute('position', new THREE.BufferAttribute(pPos2, 3));
  ringParticles2 = new THREE.Points(pGeo2, new THREE.PointsMaterial({
    size: 0.16,
    color: 0xc084fc,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    map: createCircleGlowTexture('rgba(192, 132, 252, 1)', 'rgba(168, 85, 247, 0.5)'),
    depthWrite: false,
  }));
  ringMesh2.add(ringParticles2);

  // Ring 3: Outer Sweeping Electric Blue Orbit
  const ring3Geo = new THREE.TorusGeometry(radius * 2.05, 0.014, 16, 160);
  const ring3Mat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.58,
    blending: THREE.AdditiveBlending,
  });
  ringMesh3 = new THREE.Mesh(ring3Geo, ring3Mat);
  ringMesh3.rotation.x = Math.PI / 5.2;
  ringMesh3.rotation.y = -Math.PI / 3.2;
  globeGroup.add(ringMesh3);

  // 8. Floating Cosmic Data Dust Cloud
  const dustCount = isMobile ? 40 : 95;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const dist = radius * (1.15 + Math.random() * 1.2);
    dustPos[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
    dustPos[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
    dustPos[i * 3 + 2] = dist * Math.cos(phi);
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  floatingDust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.14,
    color: 0x00f5ff,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    map: createCircleGlowTexture('rgba(0, 245, 255, 1)', 'rgba(0, 245, 255, 0.4)'),
  }));
  globeGroup.add(floatingDust);

  // Initial positioning in right section of hero
  const isDesktop = window.innerWidth >= 992;
  globeGroup.position.set(isDesktop ? 3.25 : 0, isDesktop ? 0.25 : 1.1, 0);
  scene.add(globeGroup);

  return { globeGroup, geodesicMesh, latLongMesh, kernelMesh, ringMesh1, ringMesh2, ringMesh3, coronaSprite, baseSphereMesh };
}

/**
 * Updates planet rotation, orbital ring kinetics, particle swarms, and atmospheric breathing pulse
 */
export function updateHologramGlobe(delta, time, globeElements) {
  if (!globeGroup) return;

  // Planet rotation
  if (baseSphereMesh) {
    baseSphereMesh.rotation.y += delta * 0.14;
  }
  if (globeElements && globeElements.latLongMesh) {
    globeElements.latLongMesh.rotation.y += delta * 0.14;
  }
  if (globeElements && globeElements.geodesicMesh) {
    globeElements.geodesicMesh.rotation.y -= delta * 0.08;
  }

  // Inner kernel reverse spin
  if (kernelMesh) {
    kernelMesh.rotation.x -= delta * 0.22;
    kernelMesh.rotation.z += delta * 0.18;
    const kPulse = 1.0 + Math.sin(time * 2.0) * 0.08;
    kernelMesh.scale.set(kPulse, kPulse, kPulse);
  }

  // Kinetic orbital rings rotation
  if (ringMesh1) {
    ringMesh1.rotation.z += delta * 0.22;
  }
  if (ringMesh2) {
    ringMesh2.rotation.z -= delta * 0.16;
  }
  if (ringMesh3) {
    ringMesh3.rotation.z += delta * 0.11;
  }

  // Atmospheric Corona Breathing Pulse
  if (coronaSprite) {
    const pulse = 1.0 + Math.sin(time * 1.5) * 0.06;
    const isMobile = window.innerWidth < 768;
    const baseScale = isMobile ? 1.85 * 3.7 : 2.4 * 3.7;
    coronaSprite.scale.set(baseScale * pulse, baseScale * pulse, 1);
  }

  // Gentle floating vertical oscillation
  const isDesktop = window.innerWidth >= 992;
  globeGroup.position.y = (isDesktop ? 0.25 : 1.1) + Math.sin(time * 1.3) * 0.07;

  // Starfield subtle cosmic drift
  if (starSystem) {
    starSystem.rotation.y = time * 0.004;
  }

  // Ambient floating data dust
  if (floatingDust) {
    floatingDust.rotation.y = -time * 0.025;
    floatingDust.rotation.x = time * 0.012;
  }
}
