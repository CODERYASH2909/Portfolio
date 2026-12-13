/* ==========================================================================
   YASH THAKKAR — 3D DUAL-THEME PORTFOLIO SCRIPT
   --------------------------------------------------------------------------
   1. SETTINGS & PROJECT DETAILS
   2. HELPERS
   3. THEME MANAGER (Dark / Light with persistence + 3D sync)
   4. 3D TILT ENGINE (CSS 3D perspective + specular sheen on cards)
   5. GLOBAL 3D WEBGL SCENE (Three.js + offline 3D projection fallback)
   6. GITHUB PROJECTS & DETAIL MODAL
   7. PAGE BEHAVIOUR (Nav, Scroll Progress, Reveal, Toast)
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. SETTINGS & PROJECT DETAILS
   ========================================================================== */
const CONFIG = {
  username: 'CODERYASH2909',
  defaultSort: 'updated',
  excludeRepos: ['myapp-2', 'myapp2'],
  maxProjects: 100,
  cacheMinutes: 10,
};

const MANUAL_PROJECTS = [];

const PROJECT_DETAILS = {
  mailagent: {
    technologies: ['Google Apps Script', 'Gmail API', 'Google Calendar API', 'Gemini API', 'JavaScript'],
    summary: 'A serverless AI assistant that turns Gmail and Calendar activity into a daily briefing.',
    problem: 'Important messages, meetings, action items, and deadlines can be scattered across inbox and calendar updates.',
    solution: 'Reads recent Gmail messages and calendar events, uses an AI model to classify and summarize them, then emails a structured briefing.',
    architecture: 'Google Apps Script -> Gmail/Calendar APIs -> Gemini API -> daily email briefing.',
    takeaway: 'Combining inbox and calendar context in one scheduled, structured summary makes follow-up tasks easier to spot.',
  },
  portfolio: {
    technologies: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'GitHub REST API'],
    summary: 'An interactive 3D-animated portfolio with dual dark/light themes and live GitHub project integration.',
    problem: 'Provide an engaging, comfortable-to-read showcase to explore engineering work and architecture breakdowns.',
    solution: 'Built a responsive WebGL 3D stage with CSS 3D card depth, dual-theme ergonomics, and live GitHub repository loading.',
    architecture: 'HTML/CSS 3D + Three.js WebGL -> GitHub REST API -> interactive 3D repo orbit, cards, and engineering modal.',
    takeaway: 'Pairing hardware-accelerated 3D visuals with restrained, comfortable contrast keeps the UI expressive yet readable.',
  },
  panfightarena: {
    technologies: ['Django', 'Django Channels', 'WebSockets', 'JavaScript', 'SQLite', 'PostgreSQL'],
    summary: 'A real-time multiplayer pen-fighting game with browser physics and AI opponents.',
    problem: 'Keep multiplayer matches responsive and synchronized while supporting both AI-powered single-player matches and browser-based gameplay.',
    solution: 'Built opponents with multiple difficulty levels, AI move selection, browser physics, and server-handled multiplayer matches.',
    architecture: 'JavaScript browser game -> Django Channels/WebSockets -> server-side match handling -> SQLite/PostgreSQL.',
    takeaway: 'Separating server-side match handling from browser gameplay helps keep multiplayer state synchronized with low latency.',
  },
  penfightarena: {
    technologies: ['Django', 'Django Channels', 'WebSockets', 'JavaScript', 'SQLite', 'PostgreSQL'],
    summary: 'A real-time multiplayer pen-fighting game with browser physics and AI opponents.',
    problem: 'Keep multiplayer matches responsive and synchronized while supporting both AI-powered single-player matches and browser-based gameplay.',
    solution: 'Built opponents with multiple difficulty levels, AI move selection, browser physics, and server-handled multiplayer matches.',
    architecture: 'JavaScript browser game -> Django Channels/WebSockets -> server-side match handling -> SQLite/PostgreSQL.',
    takeaway: 'Separating server-side match handling from browser gameplay helps keep multiplayer state synchronized with low latency.',
  },
  virtualoutfitadvisor: {
    technologies: ['Python', 'Django', 'YOLOv8', 'OpenCV', 'PostgreSQL', 'TypeScript'],
    summary: 'An AI wardrobe app for clothing recognition, personalized outfit suggestions, and virtual try-on.',
    problem: 'Make it easier to organize clothing and find outfit ideas that fit the user’s preferences and the weather.',
    solution: 'Uses YOLOv8 and OpenCV for garment analysis, a decision-tree recommendation engine, and virtual try-on previews.',
    architecture: 'TypeScript interface -> JWT-authenticated Django REST APIs -> Python/OpenCV clothing analysis and recommendations -> PostgreSQL.',
    takeaway: 'Combining clothing recognition with wardrobe metadata enables recommendations based on both preferences and weather.',
  },
  floppybirdai: {
    technologies: ['Python', 'Flask', 'Genetic Algorithm', 'HTML5', 'CSS3', 'JavaScript'],
    summary: 'A Flappy Bird AI that learns when to flap by evolving a small perceptron model.',
    problem: 'Create an agent that can make real-time gameplay decisions without relying on deep learning.',
    solution: 'A four-input perceptron chooses when to flap, while a genetic algorithm evolves its weights.',
    architecture: 'HTML5/CSS/JavaScript game -> Flask/Python model -> genetic algorithm weight optimization.',
    takeaway: 'A compact perceptron and evolutionary optimization can produce game-playing behavior without deep learning.',
  },
  rockpaperscissors: {
    technologies: ['Python', 'Machine Learning'],
    summary: 'A starter repository for the freeCodeCamp Machine Learning with Python Rock Paper Scissors challenge.',
    problem: 'Complete the challenge by building a Rock Paper Scissors player that can compete against different opponent strategies.',
    solution: 'The repository currently contains the challenge starter scaffold and links to the freeCodeCamp instructions.',
    architecture: 'Python project scaffold -> Rock Paper Scissors challenge implementation.',
    takeaway: 'The README identifies this as a starter project; implementation details will be added as the challenge is completed.',
  },
  hostelleavemanagementsystem: {
    technologies: ['Django', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    summary: 'A role-based portal for students to request hostel leave and admins to manage approvals.',
    problem: 'Replace a manual leave-request process with a clear workflow for students and administrators.',
    solution: 'Built student request submission, admin approval management, and CRUD operations for leave records.',
    architecture: 'Bootstrap web interface -> Django role-based application -> MySQL leave-request data.',
    takeaway: 'Role-based access and a defined request-to-approval workflow keep student and admin tasks organized.',
  },
  guniconferenceplatform: {
    technologies: ['Web Development', 'Responsive UI/UX'],
    summary: 'A responsive conference site for schedules, speakers, and registration.',
    problem: 'Make conference information easy to find and navigate across devices.',
    solution: 'Developed a responsive information platform covering the event schedule, speakers, and registration.',
    architecture: 'Responsive web interface -> conference schedules, speaker information, and registration content.',
    takeaway: 'Clear information structure and responsive design make event details easier to access on any screen.',
  },
};

const LANGUAGE_COLORS = {
  JavaScript: '#E6D463', TypeScript: '#569CD6', Python: '#5C9FD6', Java: '#E07D62',
  'C++': '#E56B90', C: '#8E99A8', 'C#': '#7BC96F', HTML: '#DE6E52', CSS: '#9B7EE8',
  SCSS: '#C66B98', Shell: '#89D86B', Go: '#45B8D8', Rust: '#D99B78', PHP: '#8C96C6',
  Kotlin: '#A988F5', Swift: '#E86E56', Dart: '#46BFB6', Ruby: '#CF534D',
  Jupyter: '#EA8648', 'Jupyter Notebook': '#EA8648', Vue: '#55BC8A', SQL: '#DF9C38',
};
const DEFAULT_LANGUAGE_COLOR = '#8D99AE';

/* ==========================================================================
   2. HELPERS
   ========================================================================== */
const $  = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === false || value == null) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child != null && child !== false) node.append(child);
  }
  return node;
}

const ICONS = {
  star: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  fork: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><circle cx="6" cy="5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="19" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 7.2v1.3a2.5 2.5 0 0 0 2.5 2.5h7a2.5 2.5 0 0 0 2.5-2.5V7.2M12 11v5.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

function icon(name) {
  const span = el('span', { 'aria-hidden': 'true' });
  span.innerHTML = ICONS[name];
  span.style.display = 'inline-flex';
  return span;
}

function languageColor(language) {
  return LANGUAGE_COLORS[language] || DEFAULT_LANGUAGE_COLOR;
}

function timeAgo(dateString) {
  const then = new Date(dateString).getTime();
  if (Number.isNaN(then)) return '';
  const seconds = Math.round((then - Date.now()) / 1000);
  const units = [
    ['year', 31536000], ['month', 2592000], ['week', 604800],
    ['day', 86400], ['hour', 3600], ['minute', 60],
  ];
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return 'just now';
}

function cleanUrl(value) {
  if (!value) return '';
  let text = String(value).trim();
  if (!/^https?:\/\//i.test(text)) text = 'https://' + text;
  try {
    const url = new URL(text);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

/* ==========================================================================
   3. THEME MANAGER
   ========================================================================== */
const themeToggleBtn   = $('#theme-toggle');
const themeToggleLabel = $('#theme-toggle-label');
const metaThemeColor   = $('#meta-theme-color');

function getTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function applyTheme(theme, persist = true) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', normalized);

  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', normalized === 'light' ? '#F5F3EE' : '#0F131A');
  }

  if (themeToggleBtn) {
    const isLight = normalized === 'light';
    themeToggleBtn.setAttribute('aria-pressed', String(isLight));
    themeToggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }
  if (themeToggleLabel) {
    themeToggleLabel.textContent = normalized === 'light' ? 'Light' : 'Dark';
  }

  if (persist) {
    try {
      localStorage.setItem('portfolio-theme', normalized);
    } catch { /* ignore storage errors */ }
  }

  if (scene3D && typeof scene3D.setTheme === 'function') {
    scene3D.setTheme(normalized);
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
  });
}

/* ==========================================================================
   4. 3D TILT ENGINE
   ========================================================================== */
function attachTilt(elements) {
  elements.forEach((card) => {
    if (card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';

    const maxTilt = Number(card.dataset.tiltMax || 8);

    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || prefersReducedMotion.matches) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;

      card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ==========================================================================
   5. GLOBAL 3D WEBGL SCENE (Three.js + offline 3D Canvas fallback)
   ========================================================================== */
const THEME_PALETTES = {
  dark: {
    primary:   0x7dd3c8,
    secondary: 0x9fa8f8,
    warm:      0xe7b98a,
    particle:  0xb9c7e0,
    wireAlpha: 0.34,
    coreAlpha: 0.16,
    ringAlpha: 0.28,
    partAlpha: 0.55,
  },
  light: {
    primary:   0x1d7a74,
    secondary: 0x545ce0,
    warm:      0xb87333,
    particle:  0x4f5b70,
    wireAlpha: 0.28,
    coreAlpha: 0.10,
    ringAlpha: 0.24,
    partAlpha: 0.38,
  },
};

function createScene3D() {
  const canvas     = $('#scene-3d');
  const tip        = $('#node-tip');
  const heroVisual = $('.hero__visual');
  if (!canvas) return { setProjects() {}, setTheme() {} };

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, screenX: -9999, screenY: -9999 };
  let scrollProgress = 0;
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY;
  let currentTheme = getTheme();
  let projectsData = [];

  function updateScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    scrollVelocity = Math.min(1.5, Math.abs(window.scrollY - lastScrollY) * 0.015);
    lastScrollY = window.scrollY;
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  window.addEventListener('pointermove', (event) => {
    pointer.screenX = event.clientX;
    pointer.screenY = event.clientY;
    pointer.targetX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointer.targetY = -(event.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.screenX = -9999;
    pointer.screenY = -9999;
    if (tip) tip.hidden = true;
  });

  /* ---------- 5a. Hardware-Accelerated Three.js Scene ---------- */
  if (typeof window.THREE !== 'undefined') {
    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      renderer = null;
    }

    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 9.6);

      // Ambient + soft directional lights for subtle faceted shading
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
      scene.add(ambientLight);
      const keyLight = new THREE.DirectionalLight(0x7dd3c8, 1.1);
      keyLight.position.set(5, 6, 7);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0x9fa8f8, 0.8);
      fillLight.position.set(-6, -4, 4);
      scene.add(fillLight);

      const pal = THEME_PALETTES[currentTheme];

      // Procedural soft circular bokeh sprite (eliminates WebGL square points)
      function createBokehTexture() {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 64;
        const g = c.getContext('2d');
        const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.55)');
        grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.12)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
        const tex = new THREE.CanvasTexture(c);
        tex.needsUpdate = true;
        return tex;
      }
      const bokehTex = createBokehTexture();

      /* --- Layer 1: Flowing 3D Parametric Silk Ribbons (zero square grids) --- */
      const ribbonGroup = new THREE.Group();
      ribbonGroup.position.set(0, 0, -3.6);
      scene.add(ribbonGroup);

      const RIBBON_SEGS = 96;
      const ribbonDefs = [
        { color: pal.primary,   ampY: 1.55, ampZ: 1.4, freq: 0.24, phase: 0.0,  width: 0.42, yOffset: -0.4, speed: 0.55 },
        { color: pal.secondary, ampY: 1.85, ampZ: 1.7, freq: 0.20, phase: 2.1,  width: 0.34, yOffset:  0.3, speed: 0.45 },
        { color: pal.warm,      ampY: 1.25, ampZ: 1.1, freq: 0.28, phase: 4.2,  width: 0.24, yOffset: -0.9, speed: 0.65 },
      ];

      const ribbons = ribbonDefs.map((def) => {
        // Triangle-strip ribbon mesh (smooth organic silk curve, no wireframe squares)
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array((RIBBON_SEGS + 1) * 2 * 3);
        const indices = [];
        for (let i = 0; i < RIBBON_SEGS; i++) {
          const a = i * 2;
          const b = a + 1;
          const c = a + 2;
          const d = a + 3;
          indices.push(a, b, c, b, d, c);
        }
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setIndex(indices);

        const mat = new THREE.MeshBasicMaterial({
          color: def.color,
          transparent: true,
          opacity: currentTheme === 'light' ? 0.11 : 0.13,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const mesh = new THREE.Mesh(geo, mat);
        ribbonGroup.add(mesh);

        // Luminous center spine curve tracing the ribbon
        const spineGeo = new THREE.BufferGeometry();
        const spinePos = new Float32Array((RIBBON_SEGS + 1) * 3);
        spineGeo.setAttribute('position', new THREE.BufferAttribute(spinePos, 3));
        const spineMat = new THREE.LineBasicMaterial({
          color: def.color,
          transparent: true,
          opacity: currentTheme === 'light' ? 0.30 : 0.36,
        });
        const spine = new THREE.Line(spineGeo, spineMat);
        ribbonGroup.add(spine);

        return { def, geo, mat, spineGeo, spineMat };
      });

      function updateRibbons(phase) {
        const spanX = 24;
        ribbons.forEach(({ def, geo, spineGeo }) => {
          const pos = geo.attributes.position.array;
          const sPos = spineGeo.attributes.position.array;
          const t = phase * def.speed + def.phase;

          for (let i = 0; i <= RIBBON_SEGS; i++) {
            const u = i / RIBBON_SEGS;
            const x = (u - 0.5) * spanX;
            const envelope = Math.sin(u * Math.PI); // taper smoothly at edges
            const y = def.yOffset + Math.sin(x * def.freq + t) * def.ampY * (0.55 + 0.45 * envelope);
            const z = Math.cos(x * def.freq * 0.9 - t * 0.8) * def.ampZ * envelope;

            // Twist normal smoothly along the ribbon
            const twist = u * Math.PI * 2.2 + t * 0.6;
            const halfW = def.width * (0.35 + 0.65 * envelope);
            const dy = Math.cos(twist) * halfW;
            const dz = Math.sin(twist) * halfW;

            const vIdx = i * 6;
            pos[vIdx]     = x;
            pos[vIdx + 1] = y - dy;
            pos[vIdx + 2] = z - dz;
            pos[vIdx + 3] = x;
            pos[vIdx + 4] = y + dy;
            pos[vIdx + 5] = z + dz;

            const sIdx = i * 3;
            sPos[sIdx]     = x;
            sPos[sIdx + 1] = y;
            sPos[sIdx + 2] = z;
          }
          geo.attributes.position.needsUpdate = true;
          spineGeo.attributes.position.needsUpdate = true;
        });
      }
      updateRibbons(0);

      /* --- Layer 2: Layout-Aligned Hero 3D Gyroscope & Repo Orbit --- */
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      const coreGeo = new THREE.IcosahedronGeometry(1.12, 0);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: pal.primary,
        transparent: true,
        opacity: pal.coreAlpha,
        roughness: 0.25,
        metalness: 0.15,
        flatShading: true,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      sculpture.add(coreMesh);

      const innerGeo = new THREE.OctahedronGeometry(0.60, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: pal.warm,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      sculpture.add(innerMesh);

      const outerGeo = new THREE.IcosahedronGeometry(1.62, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: pal.secondary,
        wireframe: true,
        transparent: true,
        opacity: pal.wireAlpha,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      sculpture.add(outerMesh);

      const rings = [];
      const ringConfigs = [
        { r: 2.18, tube: 0.011, rx: 1.08, ry: 0.32, color: pal.primary },
        { r: 2.66, tube: 0.009, rx: -0.72, ry: 0.78, color: pal.secondary },
      ];
      ringConfigs.forEach((cfg) => {
        const ringGeo = new THREE.TorusGeometry(cfg.r, cfg.tube, 12, 96);
        const ringMat = new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: pal.ringAlpha,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.set(cfg.rx, cfg.ry, 0);
        sculpture.add(ring);
        rings.push(ring);
      });

      // Soft Circular Bokeh Depth Orbs (using bokehTex so zero squares render)
      const orbCount = 160;
      const orbPos = new Float32Array(orbCount * 3);
      for (let i = 0; i < orbCount; i++) {
        orbPos[i * 3]     = (Math.random() - 0.5) * 24;
        orbPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
        orbPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2.5;
      }
      const orbGeo = new THREE.BufferGeometry();
      orbGeo.setAttribute('position', new THREE.BufferAttribute(orbPos, 3));
      const orbMat = new THREE.PointsMaterial({
        color: pal.particle,
        map: bokehTex,
        size: 0.24,
        transparent: true,
        opacity: pal.partAlpha,
        depthWrite: false,
      });
      const orbPoints = new THREE.Points(orbGeo, orbMat);
      scene.add(orbPoints);

      // Orbiting GitHub Repository 3D Nodes
      const repoGroup = new THREE.Group();
      sculpture.add(repoGroup);
      let repoMeshes = [];
      let hoveredMesh = null;

      function rebuildRepoNodes(projects) {
        repoMeshes.forEach((m) => {
          m.geometry.dispose();
          m.material.dispose();
          repoGroup.remove(m);
        });
        repoMeshes = [];

        const slice = projects.slice(0, 20);
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        slice.forEach((proj, idx) => {
          const t = (idx + 0.5) / Math.max(1, slice.length);
          const inclination = Math.acos(1 - 2 * t);
          const azimuth = goldenAngle * idx;
          const radius = 2.05 + (idx % 3) * 0.36;

          const size = Math.min(0.12, 0.068 + Math.sqrt(proj.stars || 0) * 0.016);
          const geo = new THREE.SphereGeometry(size, 16, 16);
          const mat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(languageColor(proj.language)),
            transparent: true,
            opacity: 0.92,
          });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(
            radius * Math.sin(inclination) * Math.cos(azimuth),
            radius * Math.cos(inclination),
            radius * Math.sin(inclination) * Math.sin(azimuth)
          );
          mesh.userData = { project: proj, baseScale: 1 };
          repoGroup.add(mesh);
          repoMeshes.push(mesh);
        });
      }

      // Compute exact WebGL world position matching .hero__visual layout rect
      function syncHeroAnchor() {
        const vw = Math.max(1, window.innerWidth);
        const vh = Math.max(1, window.innerHeight);
        const fovRad = (camera.fov * Math.PI) / 180;
        const visH = 2 * Math.tan(fovRad / 2) * camera.position.z;
        const visW = visH * (vw / vh);

        if (!heroVisual) {
          return { x: vw >= 960 ? 2.4 : 0, y: 0, visibility: Math.max(0, 1 - scrollProgress * 3) };
        }

        const rect = heroVisual.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.44;
        const nx = cx / vw - 0.5;
        const ny = 0.5 - cy / vh;

        const visibility = Math.min(1, Math.max(0, (rect.bottom - 40) / Math.max(1, rect.height + 120)));
        return {
          x: nx * visW,
          y: ny * visH,
          visibility,
        };
      }

      // Raycasting for 3D repo node hover & click
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();

      function updateHover(heroVisibility) {
        if (!repoMeshes.length || pointer.screenX < 0 || heroVisibility < 0.25) {
          if (hoveredMesh) {
            hoveredMesh.scale.setScalar(1);
            hoveredMesh = null;
          }
          if (tip) tip.hidden = true;
          document.body.style.cursor = '';
          return;
        }

        ndc.x = (pointer.screenX / window.innerWidth) * 2 - 1;
        ndc.y = -(pointer.screenY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(repoMeshes, false);

        const nextHit = hits.length ? hits[0].object : null;
        if (hoveredMesh && hoveredMesh !== nextHit) {
          hoveredMesh.scale.setScalar(1);
        }
        hoveredMesh = nextHit;

        if (hoveredMesh && tip) {
          hoveredMesh.scale.setScalar(1.65);
          const proj = hoveredMesh.userData.project;
          tip.replaceChildren(
            el('strong', { text: proj.name }),
            el('span', { text: [proj.language || 'Code', `${proj.stars} stars`].join(' · ') })
          );
          tip.hidden = false;
          const tipX = Math.min(window.innerWidth - tip.offsetWidth - 12, Math.max(12, pointer.screenX + 16));
          const tipY = Math.min(window.innerHeight - tip.offsetHeight - 12, Math.max(12, pointer.screenY - 14));
          tip.style.transform = `translate3d(${tipX}px, ${tipY}px, 0)`;
          document.body.style.cursor = 'pointer';
        } else {
          if (tip) tip.hidden = true;
          document.body.style.cursor = '';
        }
      }

      window.addEventListener('click', (event) => {
        if (hoveredMesh && !event.target.closest('a, button, dialog, input, select')) {
          const proj = hoveredMesh.userData.project;
          if (proj && proj.url) window.open(proj.url, '_blank', 'noopener,noreferrer');
        }
      });

      function onResize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      }
      window.addEventListener('resize', onResize);

      let frameId = 0;
      const clock = new THREE.Clock();
      let waveScrollPhase = 0;

      function animate() {
        frameId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        const wide = window.innerWidth >= 960;

        pointer.x += (pointer.targetX - pointer.x) * 0.06;
        pointer.y += (pointer.targetY - pointer.y) * 0.06;
        scrollVelocity *= 0.9;

        // 1. Align Hero 3D Sculpture strictly with .hero__visual bounding box
        const anchor = syncHeroAnchor();
        const heroScale = (wide ? 1 : 0.82) * (0.55 + 0.45 * anchor.visibility);
        sculpture.position.x = anchor.x;
        sculpture.position.y = anchor.y;
        sculpture.position.z = -(1 - anchor.visibility) * 2.8;
        sculpture.scale.setScalar(heroScale);
        sculpture.visible = anchor.visibility > 0.02;

        // Fade Hero sculpture materials smoothly as it leaves viewport
        const vFade = Math.min(1, anchor.visibility * 1.15);
        const activePal = THEME_PALETTES[currentTheme] || THEME_PALETTES.dark;
        coreMat.opacity = activePal.coreAlpha * vFade;
        outerMat.opacity = activePal.wireAlpha * vFade;
        innerMat.opacity = 0.45 * vFade;
        rings.forEach((r) => { r.material.opacity = activePal.ringAlpha * vFade; });
        repoMeshes.forEach((m) => { m.material.opacity = 0.92 * vFade; });

        // 2. Flowing 3D Silk Ribbons & Soft Bokeh Orbs across all scrolled sections
        waveScrollPhase += dt * (0.7 + scrollVelocity * 2.2);
        if (!prefersReducedMotion.matches) {
          updateRibbons(waveScrollPhase + scrollProgress * 4.5);

          ribbonGroup.rotation.x = pointer.y * 0.08 + (scrollProgress - 0.5) * 0.16;
          ribbonGroup.rotation.y = pointer.x * 0.06;
          ribbonGroup.position.y = Math.sin(scrollProgress * Math.PI) * 0.45;

          // Hero sculpture rotation
          coreMesh.rotation.y += dt * 0.22;
          coreMesh.rotation.x += dt * 0.12;
          innerMesh.rotation.y -= dt * 0.34;
          innerMesh.rotation.z += dt * 0.18;
          outerMesh.rotation.y -= dt * 0.14;
          outerMesh.rotation.x = Math.sin(elapsed * 0.3) * 0.22;

          rings[0].rotation.z += dt * 0.22;
          rings[1].rotation.x += dt * 0.16;

          repoGroup.rotation.y += dt * 0.12;
          orbPoints.rotation.y = elapsed * 0.012 + pointer.x * 0.05;
          orbPoints.rotation.x = pointer.y * 0.04 - scrollProgress * 0.18;

          sculpture.rotation.y = pointer.x * 0.32;
          sculpture.rotation.x = -pointer.y * 0.2;
        }

        // Gentle centered camera parallax (never off-axis)
        camera.position.x += (pointer.x * 0.22 - camera.position.x) * 0.05;
        camera.position.y += (pointer.y * 0.16 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        updateHover(anchor.visibility);
        renderer.render(scene, camera);
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        } else if (!frameId) {
          clock.getDelta();
          animate();
        }
      });

      animate();

      return {
        setProjects(projects) {
          projectsData = projects;
          rebuildRepoNodes(projectsData);
        },
        setTheme(theme) {
          currentTheme = theme;
          const p = THEME_PALETTES[theme] || THEME_PALETTES.dark;
          const themeColors = [p.primary, p.secondary, p.warm];
          coreMat.color.setHex(p.primary);
          outerMat.color.setHex(p.secondary);
          innerMat.color.setHex(p.warm);
          rings[0].material.color.setHex(p.primary);
          rings[1].material.color.setHex(p.secondary);
          orbMat.color.setHex(p.particle);
          orbMat.opacity = p.partAlpha;
          ribbons.forEach((r, idx) => {
            const hex = themeColors[idx % themeColors.length];
            r.mat.color.setHex(hex);
            r.mat.opacity = theme === 'light' ? 0.11 : 0.13;
            r.spineMat.color.setHex(hex);
            r.spineMat.opacity = theme === 'light' ? 0.30 : 0.36;
          });
          keyLight.color.setHex(p.primary);
          fillLight.color.setHex(p.secondary);
        },
      };
    }
  }

  /* ---------- 5b. Offline / Software 3D Projection Fallback ---------- */
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setProjects() {}, setTheme() {} };

  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];
  const edges = [
    [0,1],[0,5],[0,7],[0,10],[0,11],[1,5],[1,7],[1,8],[1,9],
    [2,3],[2,4],[2,6],[2,10],[2,11],[3,4],[3,6],[3,8],[3,9],
    [4,5],[4,9],[4,11],[5,9],[5,11],[6,7],[6,8],[6,10],[7,8],[7,10],[8,9],[10,11],
  ];

  let w = 0, h = 0, dpr = 1, angle = 0;
  function resizeFallback() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeFallback);
  resizeFallback();

  function drawFallback() {
    requestAnimationFrame(drawFallback);
    if (!prefersReducedMotion.matches) angle += 0.006;

    ctx.clearRect(0, 0, w, h);
    const isLight = currentTheme === 'light';

    // Flowing organic silk curves (zero squares)
    const ribbonColors = isLight
      ? ['rgba(29, 122, 116, 0.18)', 'rgba(84, 92, 224, 0.16)', 'rgba(184, 115, 51, 0.14)']
      : ['rgba(125, 211, 200, 0.22)', 'rgba(159, 168, 248, 0.20)', 'rgba(231, 185, 138, 0.16)'];

    ribbonColors.forEach((stroke, idx) => {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const baseY = h * (0.45 + idx * 0.14);
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const x = u * w;
        const y = baseY + Math.sin(u * 5 + angle * 1.4 + idx * 2 + scrollProgress * 4) * (42 + idx * 14);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    // Hero-aligned polyhedron (tracks .hero__visual rect)
    const rect = heroVisual ? heroVisual.getBoundingClientRect() : null;
    const vis = rect ? Math.min(1, Math.max(0, (rect.bottom - 40) / Math.max(1, rect.height + 120))) : 1;
    if (vis <= 0.02) return;

    const cx = rect ? rect.left + rect.width * 0.5 : (w >= 960 ? w * 0.73 : w * 0.5);
    const cy = rect ? rect.top + rect.height * 0.44 : h * 0.48;
    const scale = Math.min(w, h) * 0.11 * (0.65 + 0.35 * vis);

    const ay = angle + pointer.targetX * 0.35;
    const ax = angle * 0.6 - pointer.targetY * 0.25;
    const cosY = Math.cos(ay), sinY = Math.sin(ay);
    const cosX = Math.cos(ax), sinX = Math.sin(ax);

    const projected = rawVerts.map(([vx, vy, vz]) => {
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;
      const y2 = vy * cosX - z1 * sinX;
      const z2 = vy * sinX + z1 * cosX;
      const persp = 5 / (5 + z2);
      return [cx + x1 * scale * persp, cy + y2 * scale * persp];
    });

    ctx.strokeStyle = isLight ? `rgba(29, 122, 116, ${0.26 * vis})` : `rgba(125, 211, 200, ${0.30 * vis})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    edges.forEach(([a, b]) => {
      ctx.moveTo(projected[a][0], projected[a][1]);
      ctx.lineTo(projected[b][0], projected[b][1]);
    });
    ctx.stroke();

    ctx.fillStyle = isLight ? `rgba(84, 92, 224, ${0.5 * vis})` : `rgba(159, 168, 248, ${0.6 * vis})`;
    projected.forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  drawFallback();

  return {
    setProjects(p) { projectsData = p; },
    setTheme(t) { currentTheme = t; },
  };
}

let scene3D = null;

/* ==========================================================================
   6. GITHUB PROJECTS & DETAIL MODAL
   ========================================================================== */
const API_URL =
  `https://api.github.com/users/${encodeURIComponent(CONFIG.username)}/repos?sort=updated&per_page=${CONFIG.maxProjects}`;
const CACHE_KEY = `portfolio-repos-${CONFIG.username}`;

const projectState = {
  all: [],
  sort: CONFIG.defaultSort,
  language: 'all',
};

const grid               = $('#projects-grid');
const stateBox           = $('#projects-state');
const countText          = $('#projects-count');
const statusText         = $('#projects-status');
const langSelect         = $('#lang-filter');
const projectDialog      = $('#project-dialog');
const dialogTitle        = $('#project-dialog-title');
const dialogSummary      = $('#project-dialog-summary');
const dialogTechnologies = $('#project-dialog-technologies');
const dialogProblem      = $('#project-dialog-problem');
const dialogSolution     = $('#project-dialog-solution');
const dialogArchitecture = $('#project-dialog-architecture');
const dialogTakeaway     = $('#project-dialog-takeaway');
const dialogRepoLink     = $('#project-dialog-repo');
const dialogDemoLink     = $('#project-dialog-demo');

function readCache() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    return saved && Array.isArray(saved.data) ? saved : null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
  } catch { /* storage blocked */ }
}

function normalizeRepo(repo) {
  return withProjectDetails({
    name: repo.name,
    description: repo.description || '',
    url: repo.html_url,
    homepage: cleanUrl(repo.homepage),
    language: repo.language || '',
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    updated: repo.pushed_at || repo.updated_at || '',
  });
}

function withProjectDetails(project) {
  const projectKey = project.name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const details = PROJECT_DETAILS[projectKey];
  return {
    ...project,
    description: details?.summary || project.description || '',
    technologies: details?.technologies || (project.language ? [project.language] : []),
    details,
  };
}

async function loadProjects() {
  const cached = readCache();
  const isFresh = cached && Date.now() - cached.time < CONFIG.cacheMinutes * 60000;
  if (isFresh) {
    return cached.data
      .filter((repo) => !CONFIG.excludeRepos.includes(repo.name))
      .map(withProjectDetails);
  }

  let response;
  try {
    response = await fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } });
  } catch {
    if (cached) return cached.data.map(withProjectDetails);
    throw Object.assign(new Error('network'), { kind: 'network' });
  }

  if (!response.ok) {
    if (cached) return cached.data.map(withProjectDetails);
    const limited = response.status === 429 ||
      (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0');
    const kind = limited ? 'rate' : response.status === 404 ? 'notfound' : 'http';
    throw Object.assign(new Error(kind), { kind });
  }

  const raw = await response.json();
  const repos = raw
    .filter((repo) => !repo.fork)
    .filter((repo) => !CONFIG.excludeRepos.includes(repo.name))
    .map(normalizeRepo);

  writeCache(repos);
  return repos;
}

function visibleProjects() {
  let list = projectState.all.slice();
  if (projectState.language !== 'all') {
    list = list.filter((p) => p.language === projectState.language);
  }
  const byDate = (a, b) => new Date(b.updated) - new Date(a.updated);
  if (projectState.sort === 'stars') {
    list.sort((a, b) => b.stars - a.stars || byDate(a, b));
  } else {
    list.sort(byDate);
  }
  return list;
}

function buildCard(project) {
  const card = el('article', {
    class: 'card card-3d',
    'data-reveal': '',
    'data-tilt': '',
    'data-tilt-max': '4',
  });

  card.append(el('div', { class: 'card-3d__shine', 'aria-hidden': 'true' }));

  card.append(
    el('div', { class: 'card__top' },
      el('h3', { class: 'card__name', text: project.name }),
      project.updated ? el('span', { class: 'card__date', text: timeAgo(project.updated) }) : null
    )
  );

  card.append(
    project.description
      ? el('p', { class: 'card__desc', text: project.description })
      : el('p', { class: 'card__desc card__desc--empty', text: 'No description added yet.' })
  );

  const technologies = project.technologies || (project.language ? [project.language] : []);
  if (technologies.length) {
    card.append(
      el('ul', { class: 'project__technologies', 'aria-label': 'Technologies' },
        technologies.map((tech) => el('li', { text: tech })))
    );
  }

  const stats = el('div', { class: 'card__stats' });
  if (project.language) {
    const dot = el('i', { class: 'lang-dot', 'aria-hidden': 'true' });
    dot.style.setProperty('--lang', languageColor(project.language));
    stats.append(el('span', {}, dot, project.language));
  }
  const starSpan = el('span', { title: `${project.stars} stars` }, icon('star'), String(project.stars));
  starSpan.setAttribute('aria-label', `${project.stars} stars`);
  const forkSpan = el('span', { title: `${project.forks} forks` }, icon('fork'), String(project.forks));
  forkSpan.setAttribute('aria-label', `${project.forks} forks`);
  stats.append(starSpan, forkSpan);
  card.append(stats);

  const actions = el('div', { class: 'card__actions' },
    el('button', {
      class: 'btn btn--ghost btn--small', type: 'button',
      'aria-label': `Show details for ${project.name}`,
      text: 'Details',
    }),
    el('a', {
      class: 'btn btn--ghost btn--small', href: project.url, target: '_blank',
      rel: 'noopener noreferrer', 'aria-label': `View code for ${project.name} on GitHub`,
      text: 'View Code',
    }),
    project.homepage
      ? el('a', {
          class: 'btn btn--primary btn--small', href: project.homepage, target: '_blank',
          rel: 'noopener noreferrer', 'aria-label': `Open live demo of ${project.name}`,
          text: 'Live Demo',
        })
      : null
  );
  actions.querySelector('button').addEventListener('click', () => openProjectDetails(project));
  card.append(actions);

  return card;
}

function openProjectDetails(project) {
  const details = project.details || {};
  dialogTitle.textContent = project.name;
  dialogSummary.textContent = details.summary || project.description || 'No project summary has been added yet.';
  dialogTechnologies.replaceChildren(
    ...(project.technologies || (project.language ? [project.language] : []))
      .map((tech) => el('li', { text: tech }))
  );
  dialogProblem.textContent = details.problem || 'Project challenge details have not been added yet.';
  dialogSolution.textContent = details.solution || project.description || 'Implementation details have not been added yet.';
  dialogArchitecture.textContent = details.architecture || 'Architecture details have not been added yet.';
  dialogTakeaway.textContent = details.takeaway || 'Key engineering takeaways have not been added yet.';
  dialogRepoLink.href = project.url;
  dialogDemoLink.hidden = !project.homepage;
  if (project.homepage) dialogDemoLink.href = project.homepage;
  projectDialog.showModal();
}

const closeBtn = $('#project-dialog-close');
if (closeBtn) closeBtn.addEventListener('click', () => projectDialog.close());
if (projectDialog) {
  projectDialog.addEventListener('click', (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

function showSkeletons() {
  grid.setAttribute('aria-busy', 'true');
  grid.replaceChildren(
    ...Array.from({ length: 6 }, () =>
      el('div', { class: 'card card--skeleton', 'aria-hidden': 'true' },
        el('div', { class: 'skel', style: 'width:55%;height:20px' }),
        el('div', { class: 'skel', style: 'width:100%' }),
        el('div', { class: 'skel', style: 'width:80%' }),
        el('div', { class: 'skel', style: 'width:35%;margin-top:auto' })
      )
    )
  );
  stateBox.hidden = true;
  countText.textContent = '';
  statusText.textContent = 'Loading projects from GitHub.';
}

function showMessage(title, body, actions = []) {
  grid.replaceChildren();
  grid.setAttribute('aria-busy', 'false');
  stateBox.replaceChildren(el('h3', { text: title }), el('p', { text: body }), ...actions);
  stateBox.hidden = false;
  countText.textContent = '';
  statusText.textContent = `${title} ${body}`;
}

function renderProjects() {
  const list = visibleProjects();
  grid.setAttribute('aria-busy', 'false');

  if (!projectState.all.length) {
    showMessage(
      'No public projects yet',
      'There are no public, non-forked repositories to show right now. New projects will appear here automatically once they are public.',
      [el('a', {
        class: 'btn btn--ghost', href: `https://github.com/${CONFIG.username}`,
        target: '_blank', rel: 'noopener noreferrer', text: 'Visit my GitHub profile',
      })]
    );
    return;
  }

  if (!list.length) {
    showMessage('No projects in this language', 'Choose "All languages" to see every project.');
    return;
  }

  stateBox.hidden = true;
  const cards = list.map(buildCard);
  grid.replaceChildren(...cards);
  attachTilt(cards);
  revealNew($$('[data-reveal]', grid));

  const label = list.length === 1 ? '1 project' : `${list.length} projects`;
  countText.textContent = label;
  statusText.textContent = `Showing ${label}.`;
}

function fillLanguageFilter() {
  const counts = {};
  projectState.all.forEach((p) => { if (p.language) counts[p.language] = (counts[p.language] || 0) + 1; });
  const languages = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));

  langSelect.replaceChildren(
    el('option', { value: 'all', text: 'All languages' }),
    ...languages.map((lang) => el('option', { value: lang, text: `${lang} (${counts[lang]})` }))
  );
  langSelect.value = projectState.language;
}

function showError(error) {
  const messages = {
    rate: 'GitHub allows only a limited number of requests per hour from one connection, and that limit has been reached. Try again in a little while.',
    notfound: `GitHub could not find the user "${CONFIG.username}". Check the username in script.js.`,
    network: 'The page could not reach GitHub. Check your internet connection and try again.',
    http: 'GitHub returned an unexpected response. Please try again.',
  };
  const retry = el('button', { class: 'btn btn--primary', type: 'button', text: 'Try again' });
  retry.addEventListener('click', initProjects);
  showMessage(
    'Projects could not be loaded',
    messages[error.kind] || messages.http,
    [
      retry,
      el('p', {}, 'Or ', el('a', {
        href: `https://github.com/${CONFIG.username}?tab=repositories`,
        target: '_blank', rel: 'noopener noreferrer', text: 'browse the repositories on GitHub',
      }), '.'),
    ]
  );
}

async function initProjects() {
  showSkeletons();
  try {
    const fromGitHub = await loadProjects();
    projectState.all = [
      ...fromGitHub,
      ...MANUAL_PROJECTS.map((p) => ({ topics: [], stars: 0, forks: 0, homepage: '', language: '', description: '', ...p })),
    ];
    fillLanguageFilter();
    renderProjects();
    if (scene3D) scene3D.setProjects(projectState.all);
  } catch (error) {
    showError(error);
  }
}

$$('.seg__btn').forEach((button) => {
  if (button.dataset.sort === projectState.sort) {
    $$('.seg__btn').forEach((b) => {
      const active = b === button;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }
  button.addEventListener('click', () => {
    projectState.sort = button.dataset.sort;
    $$('.seg__btn').forEach((b) => {
      const active = b === button;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (projectState.all.length) renderProjects();
  });
});

if (langSelect) {
  langSelect.addEventListener('change', () => {
    projectState.language = langSelect.value;
    if (projectState.all.length) renderProjects();
  });
}

/* ==========================================================================
   7. PAGE BEHAVIOUR
   ========================================================================== */
const header      = $('#site-header');
const navToggle   = $('#nav-toggle');
const navMenu     = $('#nav-menu');
const progressBar = $('#scroll-progress-bar');

function setMenu(open) {
  if (!navMenu || !navToggle) return;
  navMenu.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
if (navToggle) navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('is-open')));
if (navMenu) navMenu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu && navMenu.classList.contains('is-open')) {
    setMenu(false);
    navToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (header && !header.contains(event.target)) setMenu(false);
});

function onScroll() {
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  if (progressBar) {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const navLinks = $$('.nav__menu a[href^="#"]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', active && !link.classList.contains('nav__cta'));
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((section) => sectionObserver.observe(section));
}

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 })
  : null;

function revealNew(elements) {
  elements.forEach((element, index) => {
    if (!revealObserver || prefersReducedMotion.matches) {
      element.classList.add('is-visible');
      return;
    }
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
    revealObserver.observe(element);
  });
}

const toast = $('#toast');
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 4500);
}
$$('a[data-placeholder]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showToast('This is a placeholder. Update this link in index.html.');
  });
});

const avatar = $('#avatar');
if (avatar) {
  avatar.addEventListener('error', () => {
    avatar.replaceWith(el('div', { class: 'avatar__fallback', 'aria-hidden': 'true', text: 'YT' }));
  });
}
const year = $('#year');
if (year) year.textContent = String(new Date().getFullYear());

/* Initialize everything */
applyTheme(getTheme(), false);
scene3D = createScene3D();
attachTilt($$('[data-tilt]'));
revealNew($$('[data-reveal]').filter((element) => !grid.contains(element)));
initProjects();
