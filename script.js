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
  const canvas = $('#scene-3d');
  const tip    = $('#node-tip');
  if (!canvas) return { setProjects() {}, setTheme() {} };

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, screenX: -9999, screenY: -9999 };
  let scrollProgress = 0;
  let currentTheme = getTheme();
  let projectsData = [];

  function updateScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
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
      const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 9.2);

      // Ambient + soft directional lights for subtle faceted shading
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
      scene.add(ambientLight);
      const keyLight = new THREE.DirectionalLight(0x7dd3c8, 1.1);
      keyLight.position.set(5, 6, 7);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0x9fa8f8, 0.8);
      fillLight.position.set(-6, -4, 4);
      scene.add(fillLight);

      // Main sculpted 3D centerpiece group
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      const pal = THEME_PALETTES[currentTheme];

      // Inner faceted glass-like crystal
      const coreGeo = new THREE.IcosahedronGeometry(1.45, 0);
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

      // Inner octahedron accent
      const innerGeo = new THREE.OctahedronGeometry(0.75, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: pal.warm,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      sculpture.add(innerMesh);

      // Outer wireframe geodesic shell
      const outerGeo = new THREE.IcosahedronGeometry(2.05, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: pal.secondary,
        wireframe: true,
        transparent: true,
        opacity: pal.wireAlpha,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      sculpture.add(outerMesh);

      // Orbital rings
      const rings = [];
      const ringConfigs = [
        { r: 2.75, tube: 0.012, rx: 1.1, ry: 0.35, color: pal.primary },
        { r: 3.35, tube: 0.01,  rx: -0.75, ry: 0.8, color: pal.secondary },
        { r: 3.9,  tube: 0.008, rx: 0.35, ry: -1.1, color: pal.warm },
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

      // Ambient 3D starfield particles
      const starCount = 340;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        starPos[i * 3]     = (Math.random() - 0.5) * 24;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
        starPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({
        color: pal.particle,
        size: 0.055,
        transparent: true,
        opacity: pal.partAlpha,
      });
      const starPoints = new THREE.Points(starGeo, starMat);
      scene.add(starPoints);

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

        const slice = projects.slice(0, 22);
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        slice.forEach((proj, idx) => {
          const t = (idx + 0.5) / Math.max(1, slice.length);
          const inclination = Math.acos(1 - 2 * t);
          const azimuth = goldenAngle * idx;
          const radius = 2.65 + (idx % 3) * 0.55;

          const size = Math.min(0.14, 0.075 + Math.sqrt(proj.stars || 0) * 0.018);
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

      // Raycasting for 3D repo node hover & click
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();

      function updateHover() {
        if (!repoMeshes.length || pointer.screenX < 0 || window.scrollY > window.innerHeight * 0.85) {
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

      function animate() {
        frameId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        const wide = window.innerWidth >= 960;

        pointer.x += (pointer.targetX - pointer.x) * 0.06;
        pointer.y += (pointer.targetY - pointer.y) * 0.06;

        // Scroll-driven 3D camera & centerpiece choreography
        const heroX = wide ? 2.35 : 0;
        const targetX = heroX * (1 - scrollProgress * 1.45) + Math.sin(scrollProgress * Math.PI * 2) * (wide ? 1.35 : 0.35);
        const targetY = (wide ? 0.15 : 0.55) - scrollProgress * 0.9;
        const targetZ = (wide ? 0 : -1.1) - Math.sin(scrollProgress * Math.PI) * 1.6;

        sculpture.position.x += (targetX - sculpture.position.x) * 0.06;
        sculpture.position.y += (targetY - sculpture.position.y) * 0.06;
        sculpture.position.z += (targetZ - sculpture.position.z) * 0.06;

        // Smooth rotation + cursor parallax
        if (!prefersReducedMotion.matches) {
          coreMesh.rotation.y += dt * 0.22;
          coreMesh.rotation.x += dt * 0.12;
          innerMesh.rotation.y -= dt * 0.35;
          innerMesh.rotation.z += dt * 0.18;
          outerMesh.rotation.y -= dt * 0.14;
          outerMesh.rotation.x = Math.sin(elapsed * 0.3) * 0.25;

          rings[0].rotation.z += dt * 0.22;
          rings[1].rotation.x += dt * 0.16;
          rings[2].rotation.y -= dt * 0.19;

          repoGroup.rotation.y += dt * 0.12;
          starPoints.rotation.y = elapsed * 0.018 + pointer.x * 0.08;
          starPoints.rotation.x = pointer.y * 0.05;

          sculpture.rotation.y = pointer.x * 0.35 + scrollProgress * 1.4;
          sculpture.rotation.x = -pointer.y * 0.22 + scrollProgress * 0.6;
        }

        camera.position.x += (pointer.x * 0.35 - camera.position.x) * 0.05;
        camera.position.y += (pointer.y * 0.25 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        updateHover();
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
          coreMat.color.setHex(p.primary);
          coreMat.opacity = p.coreAlpha;
          outerMat.color.setHex(p.secondary);
          outerMat.opacity = p.wireAlpha;
          innerMat.color.setHex(p.warm);
          rings[0].material.color.setHex(p.primary);
          rings[1].material.color.setHex(p.secondary);
          rings[2].material.color.setHex(p.warm);
          rings.forEach((r) => { r.material.opacity = p.ringAlpha; });
          starMat.color.setHex(p.particle);
          starMat.opacity = p.partAlpha;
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
    const cx = (w >= 960 ? w * 0.73 : w * 0.5) - scrollProgress * (w * 0.25);
    const cy = h * 0.48 - scrollProgress * 80;
    const scale = Math.min(w, h) * 0.14;

    const ay = angle + pointer.targetX * 0.4 + scrollProgress * 1.5;
    const ax = angle * 0.6 - pointer.targetY * 0.3;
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

    ctx.strokeStyle = isLight ? 'rgba(29, 122, 116, 0.25)' : 'rgba(125, 211, 200, 0.28)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    edges.forEach(([a, b]) => {
      ctx.moveTo(projected[a][0], projected[a][1]);
      ctx.lineTo(projected[b][0], projected[b][1]);
    });
    ctx.stroke();

    ctx.fillStyle = isLight ? 'rgba(84, 92, 224, 0.5)' : 'rgba(159, 168, 248, 0.6)';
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
    'data-tilt-max': '7',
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
