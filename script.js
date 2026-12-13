/* ==========================================================================
   YASH THAKKAR — PORTFOLIO SCRIPT
   --------------------------------------------------------------------------
   What this file does:
     1. SETTINGS ............ the few values you may want to edit
     2. Helpers ............. tiny functions used everywhere
     3. GitHub projects ..... fetch, filter, sort and draw the project cards
     4. Hero stats .......... live repo / star / language counters
     5. Constellation ....... the repo "sky" behind the hero text
     6. Page behaviour ...... mobile menu, active link, scroll reveal, toast
   Plain JavaScript only. No libraries.
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. SETTINGS — edit these
   ========================================================================== */
const CONFIG = {
  username: 'CODERYASH2909',   // your GitHub username
  defaultSort: 'updated',      // 'updated' (recently updated) or 'stars'
  excludeRepos: ['myapp-2', 'myapp2'], // repo names to hide, e.g. ['CODERYASH2909'] hides your profile README repo
  maxProjects: 100,            // GitHub returns at most 100 per request
  cacheMinutes: 10,            // remember the last result so refreshing doesn't hit GitHub's rate limit
};

/* Want a project on the page that is NOT on GitHub (or a private one)?
   Add it here. Leave the list empty if you don't need it.
   Example:
   {
     name: 'My Private App',
     description: 'What it does in one sentence.',
     url: 'https://example.com/code',     // "View Code" button
     homepage: 'https://example.com',     // "Live Demo" button (optional, use '' to hide)
     language: 'Python',
     topics: ['flask', 'sqlite'],
     stars: 0,
     forks: 0,
     updated: '2026-01-15',               // any date, used for sorting
   }
*/
const MANUAL_PROJECTS = [];

const PROJECT_DETAILS = {
  mailagent: {
    technologies: ['Google Apps Script', 'Gmail API', 'Google Calendar API', 'Gemini API', 'JavaScript'],
    summary: 'A serverless AI assistant that turns Gmail and Calendar activity into a daily briefing.',
    problem: 'Important messages, meetings, action items, and deadlines can be scattered across inbox and calendar updates.',
    solution: 'Reads recent Gmail messages and calendar events, uses an AI model to classify and summarize them, then emails a structured briefing.',
    architecture: 'Google Apps Script → Gmail/Calendar APIs → Gemini API → daily email briefing.',
    takeaway: 'Combining inbox and calendar context in one scheduled, structured summary makes follow-up tasks easier to spot.',
  },
  portfolio: {
    technologies: ['HTML', 'CSS', 'JavaScript', 'GitHub REST API'],
    summary: 'A responsive portfolio that presents projects, skills, and contact information.',
    problem: 'Provide one place to explore project work and learn about the developer.',
    solution: 'Built a responsive static website that loads public GitHub repositories, then supports sorting and language filtering.',
    architecture: 'HTML/CSS/JavaScript → GitHub REST API → interactive project cards and repository constellation.',
    takeaway: 'Fetching repository data at runtime keeps the project showcase connected to the public GitHub profile.',
  },
  panfightarena: {
    technologies: ['Django', 'Django Channels', 'WebSockets', 'JavaScript', 'SQLite', 'PostgreSQL'],
    summary: 'A real-time multiplayer pen-fighting game with browser physics and AI opponents.',
    problem: 'Keep multiplayer matches responsive and synchronized while supporting both AI-powered single-player matches and browser-based gameplay.',
    solution: 'Built opponents with multiple difficulty levels, AI move selection, browser physics, and server-handled multiplayer matches.',
    architecture: 'JavaScript browser game → Django Channels/WebSockets → server-side match handling → SQLite/PostgreSQL.',
    takeaway: 'Separating server-side match handling from browser gameplay helps keep multiplayer state synchronized with low latency.',
  },
  penfightarena: {
    technologies: ['Django', 'Django Channels', 'WebSockets', 'JavaScript', 'SQLite', 'PostgreSQL'],
    summary: 'A real-time multiplayer pen-fighting game with browser physics and AI opponents.',
    problem: 'Keep multiplayer matches responsive and synchronized while supporting both AI-powered single-player matches and browser-based gameplay.',
    solution: 'Built opponents with multiple difficulty levels, AI move selection, browser physics, and server-handled multiplayer matches.',
    architecture: 'JavaScript browser game → Django Channels/WebSockets → server-side match handling → SQLite/PostgreSQL.',
    takeaway: 'Separating server-side match handling from browser gameplay helps keep multiplayer state synchronized with low latency.',
  },
  virtualoutfitadvisor: {
    technologies: ['Python', 'Django', 'YOLOv8', 'OpenCV', 'PostgreSQL', 'TypeScript'],
    summary: 'An AI wardrobe app for clothing recognition, personalized outfit suggestions, and virtual try-on.',
    problem: 'Make it easier to organize clothing and find outfit ideas that fit the user’s preferences and the weather.',
    solution: 'Uses YOLOv8 and OpenCV for garment analysis, a decision-tree recommendation engine, and virtual try-on previews.',
    architecture: 'TypeScript interface → JWT-authenticated Django REST APIs → Python/OpenCV clothing analysis and recommendations → PostgreSQL.',
    takeaway: 'Combining clothing recognition with wardrobe metadata enables recommendations based on both preferences and weather.',
  },
  floppybirdai: {
    technologies: ['Python', 'Flask', 'Genetic Algorithm', 'HTML5', 'CSS3', 'JavaScript'],
    summary: 'A Flappy Bird AI that learns when to flap by evolving a small perceptron model.',
    problem: 'Create an agent that can make real-time gameplay decisions without relying on deep learning.',
    solution: 'A four-input perceptron chooses when to flap, while a genetic algorithm evolves its weights.',
    architecture: 'HTML5/CSS/JavaScript game → Flask/Python model → genetic algorithm weight optimization.',
    takeaway: 'A compact perceptron and evolutionary optimization can produce game-playing behavior without deep learning.',
  },
  rockpaperscissors: {
    technologies: ['Python', 'Machine Learning'],
    summary: 'A starter repository for the freeCodeCamp Machine Learning with Python Rock Paper Scissors challenge.',
    problem: 'Complete the challenge by building a Rock Paper Scissors player that can compete against different opponent strategies.',
    solution: 'The repository currently contains the challenge starter scaffold and links to the freeCodeCamp instructions.',
    architecture: 'Python project scaffold → Rock Paper Scissors challenge implementation.',
    takeaway: 'The README identifies this as a starter project; implementation details will be added as the challenge is completed.',
  },
  hostelleavemanagementsystem: {
    technologies: ['Django', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    summary: 'A role-based portal for students to request hostel leave and admins to manage approvals.',
    problem: 'Replace a manual leave-request process with a clear workflow for students and administrators.',
    solution: 'Built student request submission, admin approval management, and CRUD operations for leave records.',
    architecture: 'Bootstrap web interface → Django role-based application → MySQL leave-request data.',
    takeaway: 'Role-based access and a defined request-to-approval workflow keep student and admin tasks organized.',
  },
  guniconferenceplatform: {
    technologies: ['Web Development', 'Responsive UI/UX'],
    summary: 'A responsive conference site for schedules, speakers, and registration.',
    problem: 'Make conference information easy to find and navigate across devices.',
    solution: 'Developed a responsive information platform covering the event schedule, speakers, and registration.',
    architecture: 'Responsive web interface → conference schedules, speaker information, and registration content.',
    takeaway: 'Clear information structure and responsive design make event details easier to access on any screen.',
  },
};

/* Dot colours for the language labels. Add more if you like. */
const LANGUAGE_COLORS = {
  JavaScript: '#F1E05A', TypeScript: '#3178C6', Python: '#4B8BBE', Java: '#E76F51',
  'C++': '#F34B7D', C: '#8A9199', 'C#': '#7BC96F', HTML: '#E34C26', CSS: '#9B6CFF',
  SCSS: '#C6538C', Shell: '#89E051', Go: '#00ADD8', Rust: '#DEA584', PHP: '#8892BF',
  Kotlin: '#A97BFF', Swift: '#F05138', Dart: '#00B4AB', Ruby: '#CC342D',
  Jupyter: '#F37626', 'Jupyter Notebook': '#F37626', Vue: '#41B883', SQL: '#E38C00',
};
const DEFAULT_LANGUAGE_COLOR = '#8B93A7';

/* ==========================================================================
   2. HELPERS
   ========================================================================== */
const $  = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* Builds an element safely (text is never treated as HTML).
   el('p', { class: 'x', text: 'Hi' }, childNode) */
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

/* Small inline SVG icons (static strings, safe to insert as HTML) */
const ICONS = {
  star: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  fork: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="6" cy="5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="19" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 7.2v1.3a2.5 2.5 0 0 0 2.5 2.5h7a2.5 2.5 0 0 0 2.5-2.5V7.2M12 11v5.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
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

/* "3 days ago", "last month" ... */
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

/* Only allow normal web links in the "Live Demo" button */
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

/* Counts a number up from 0 (or just sets it if the visitor prefers less motion) */
function animateNumber(element, target) {
  if (!element) return;
  if (prefersReducedMotion.matches || target === 0) {
    element.textContent = String(target);
    return;
  }
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   3. GITHUB PROJECTS
   ========================================================================== */
const API_URL =
  `https://api.github.com/users/${encodeURIComponent(CONFIG.username)}/repos?sort=updated&per_page=${CONFIG.maxProjects}`;
const CACHE_KEY = `portfolio-repos-${CONFIG.username}`;

const projectState = {
  all: [],                    // every project we know about
  sort: CONFIG.defaultSort,   // 'updated' | 'stars'
  language: 'all',            // language filter
};

const grid       = $('#projects-grid');
const stateBox   = $('#projects-state');
const countText  = $('#projects-count');
const statusText = $('#projects-status');
const langSelect = $('#lang-filter');
const projectDialog = $('#project-dialog');
const dialogTitle = $('#project-dialog-title');
const dialogSummary = $('#project-dialog-summary');
const dialogTechnologies = $('#project-dialog-technologies');
const dialogProblem = $('#project-dialog-problem');
const dialogSolution = $('#project-dialog-solution');
const dialogArchitecture = $('#project-dialog-architecture');
const dialogTakeaway = $('#project-dialog-takeaway');
const dialogRepoLink = $('#project-dialog-repo');
const dialogDemoLink = $('#project-dialog-demo');

/* --- 3a. Cache (so reloading the page doesn't use up GitHub's request limit) --- */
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
  } catch { /* storage might be blocked; that's fine */ }
}

/* --- 3b. Turn GitHub's big repo object into the small shape we need --- */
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

/* --- 3c. Fetch from GitHub --- */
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
    if (cached) return cached.data.map(withProjectDetails); // offline: show the last good result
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
    .filter((repo) => !repo.fork)                                   // no forks
    .filter((repo) => !CONFIG.excludeRepos.includes(repo.name))     // no hidden repos
    .map(normalizeRepo);

  writeCache(repos);
  return repos;
}

/* --- 3d. Sorting + filtering --- */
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

/* --- 3e. Drawing --- */
function buildCard(project) {
  const card = el('article', { class: 'card', 'data-reveal': '' });

  // Name + "updated" time
  card.append(
    el('div', { class: 'card__top' },
      el('h3', { class: 'card__name', text: project.name }),
      project.updated ? el('span', { class: 'card__date', text: timeAgo(project.updated) }) : null
    )
  );

  // Description
  card.append(
    project.description
      ? el('p', { class: 'card__desc', text: project.description })
      : el('p', { class: 'card__desc card__desc--empty', text: 'No description added yet.' })
  );

  // Technologies
  const technologies = project.technologies || (project.language ? [project.language] : []);
  if (technologies.length) {
    card.append(
      el('ul', { class: 'project__technologies', 'aria-label': 'Technologies' },
        technologies.map((technology) => el('li', { text: technology })))
    );
  }

  // Repository stars and forks
  const stats = el('div', { class: 'card__stats' });
  const starSpan = el('span', { title: `${project.stars} stars` }, icon('star'), String(project.stars));
  starSpan.setAttribute('aria-label', `${project.stars} stars`);
  const forkSpan = el('span', { title: `${project.forks} forks` }, icon('fork'), String(project.forks));
  forkSpan.setAttribute('aria-label', `${project.forks} forks`);
  stats.append(starSpan, forkSpan);
  card.append(stats);

  // Buttons ("Live Demo" only appears when a homepage URL exists)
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

  // Cursor-following glow
  card.addEventListener('pointermove', (event) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - box.left}px`);
    card.style.setProperty('--my', `${event.clientY - box.top}px`);
  });

  return card;
}

function openProjectDetails(project) {
  const details = project.details || {};
  dialogTitle.textContent = project.name;
  dialogSummary.textContent = details.summary || project.description || 'No project summary has been added yet.';
  dialogTechnologies.replaceChildren(
    ...(project.technologies || (project.language ? [project.language] : []))
      .map((technology) => el('li', { text: technology }))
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

$('#project-dialog-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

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
  grid.replaceChildren(...list.map(buildCard));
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

/* --- 3f. Start everything --- */
async function initProjects() {
  showSkeletons();
  try {
    const fromGitHub = await loadProjects();
    projectState.all = [...fromGitHub, ...MANUAL_PROJECTS.map((p) => ({ topics: [], stars: 0, forks: 0, homepage: '', language: '', description: '', ...p }))];
    fillLanguageFilter();
    renderProjects();
    updateHeroStats(projectState.all);
    constellation.setProjects(projectState.all);
  } catch (error) {
    showError(error);
    // Still show any manually added projects in the hero stats
    updateHeroStats([]);
  }
}

/* Sort buttons + language filter */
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
langSelect.addEventListener('change', () => {
  projectState.language = langSelect.value;
  if (projectState.all.length) renderProjects();
});

/* ==========================================================================
   4. HERO STATS (live counters)
   ========================================================================== */
function updateHeroStats(projects) {
  const stars = projects.reduce((sum, p) => sum + p.stars, 0);
  const languages = new Set(projects.map((p) => p.language).filter(Boolean)).size;
  animateNumber($('#stat-repos'), projects.length);
  animateNumber($('#stat-stars'), stars);
  animateNumber($('#stat-langs'), languages);
}

/* ==========================================================================
   5. CONSTELLATION — each GitHub repo becomes a point in the hero background
      • bigger point = more stars   • colour = main language
      • hover = name tooltip        • click = opens the repo
   ========================================================================== */
function createConstellation() {
  const hero   = $('#home');
  const canvas = $('#constellation');
  const tip    = $('#node-tip');
  if (!hero || !canvas || !canvas.getContext) return { setProjects() {} };

  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, dpr = 1;
  let nodes = [];
  let links = [];
  let hovered = null;
  let isVisible = true;
  let frameId = 0;
  const pointer = { x: -9999, y: -9999 };

  /* Same name always gives the same position, so the sky is stable between visits */
  function hashString(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }
  function seededRandom(seed) {
    let a = seed;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function withAlpha(hex, alpha) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  /* Build nodes. `ambient` nodes are faint placeholders shown before data arrives. */
  function buildNodes(items, ambient) {
    nodes = items.map((item, index) => {
      const random = seededRandom(hashString(item.name + index));
      return {
        item, ambient,
        rx: random(), ry: random(),                 // relative position 0..1
        phase: random() * Math.PI * 2,
        speed: 0.35 + random() * 0.45,
        radius: ambient ? 2 + random() * 2 : Math.min(11, 4.5 + Math.sqrt(item.stars) * 2.2),
        color: ambient ? '#6EE7FF' : languageColor(item.language),
        bx: 0, by: 0, x: 0, y: 0,
      };
    });
    layout();
  }

  /* Decide where each node sits, nudge overlaps apart, and pick which nodes to connect */
  function layout() {
    const wide = width >= 900;
    const x0 = wide ? width * 0.52 : width * 0.06;
    const x1 = wide ? width * 0.95 : width * 0.94;
    const y0 = wide ? height * 0.14 : height * 0.10;
    const y1 = wide ? height * 0.70 : height * 0.94;

    nodes.forEach((n) => {
      n.bx = x0 + n.rx * (x1 - x0);
      n.by = y0 + n.ry * (y1 - y0);
    });

    // Push overlapping nodes apart
    for (let pass = 0; pass < 40; pass++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          let dx = b.bx - a.bx, dy = b.by - a.by;
          const dist = Math.hypot(dx, dy) || 0.01;
          const minDist = a.radius + b.radius + 38;
          if (dist < minDist) {
            const push = (minDist - dist) / 2;
            dx /= dist; dy /= dist;
            a.bx -= dx * push; a.by -= dy * push;
            b.bx += dx * push; b.by += dy * push;
          }
        }
      }
      nodes.forEach((n) => {
        n.bx = Math.min(x1, Math.max(x0, n.bx));
        n.by = Math.min(y1, Math.max(y0, n.by));
      });
    }

    // Link every node to its two nearest neighbours
    const seen = new Set();
    links = [];
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => ({ j, d: i === j ? Infinity : Math.hypot(a.bx - b.bx, a.by - b.by) }))
        .sort((p, q) => p.d - q.d)
        .slice(0, 2)
        .forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!seen.has(key)) { seen.add(key); links.push([i, j]); }
        });
    });
  }

  function resize() {
    const box = hero.getBoundingClientRect();
    width = box.width;
    height = box.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layout();
    draw(performance.now());
  }

  function updatePositions(time) {
    const seconds = prefersReducedMotion.matches ? 0 : time / 1000;
    nodes.forEach((n) => {
      n.x = n.bx + Math.sin(seconds * n.speed + n.phase) * 6;
      n.y = n.by + Math.cos(seconds * n.speed * 0.8 + n.phase) * 6;
      if (!prefersReducedMotion.matches) {          // gently lean toward the cursor
        const dx = pointer.x - n.x, dy = pointer.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 170 && dist > 0.1) {
          const pull = (1 - dist / 170) * 10;
          n.x += (dx / dist) * pull;
          n.y += (dy / dist) * pull;
        }
      }
    });
  }

  function findHovered() {
    let best = null, bestDist = Infinity;
    nodes.forEach((n) => {
      if (n.ambient) return;
      const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
      if (dist < n.radius + 14 && dist < bestDist) { best = n; bestDist = dist; }
    });
    return best;
  }

  function showTip() {
    if (!hovered) { tip.hidden = true; hero.style.cursor = ''; return; }
    const { item } = hovered;
    tip.replaceChildren(
      el('strong', { text: item.name }),
      el('span', { text: [item.language, `${item.stars} stars`].filter(Boolean).join(', ') })
    );
    tip.hidden = false;
    const maxX = width - tip.offsetWidth - 8;
    tip.style.transform = `translate(${Math.max(8, Math.min(hovered.x + 16, maxX))}px, ${Math.max(8, hovered.y - 14)}px)`;
    hero.style.cursor = 'pointer';
  }

  function draw(time) {
    updatePositions(time);
    const previous = hovered;
    hovered = findHovered();
    if (hovered !== previous || hovered) showTip();

    ctx.clearRect(0, 0, width, height);
    const faint = width < 900 ? 0.5 : 1;      // on phones the sky sits behind the text, so dim it

    // Lines
    links.forEach(([i, j]) => {
      const a = nodes[i], b = nodes[j];
      const active = hovered && (a === hovered || b === hovered);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = active ? 'rgba(110, 231, 255, 0.6)' : `rgba(167, 139, 250, ${0.16 * faint})`;
      ctx.lineWidth = active ? 1.5 : 1;
      ctx.stroke();
    });

    // Points
    nodes.forEach((n) => {
      const isHot = n === hovered;
      const glowRadius = n.radius * (isHot ? 6 : 4);
      const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowRadius);
      glow.addColorStop(0, withAlpha(n.color, (n.ambient ? 0.22 : 0.45) * faint));
      glow.addColorStop(1, withAlpha(n.color, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(n.x, n.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = withAlpha(n.color, (n.ambient ? 0.6 : 1) * faint);
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fill();

      if (isHot) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
  }

  /* Animation loop (paused when the hero is off-screen or the tab is hidden) */
  function loop(time) {
    draw(time);
    frameId = requestAnimationFrame(loop);
  }
  function start() {
    if (frameId || prefersReducedMotion.matches || !isVisible || document.hidden) return;
    frameId = requestAnimationFrame(loop);
  }
  function stop() {
    cancelAnimationFrame(frameId);
    frameId = 0;
  }

  /* Pointer interaction */
  function setPointer(event) {
    const box = hero.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    if (!frameId) draw(performance.now());      // static mode: redraw on demand
    else { hovered = findHovered(); showTip(); }
  }
  hero.addEventListener('pointermove', setPointer);
  hero.addEventListener('pointerdown', setPointer);
  hero.addEventListener('pointerleave', () => {
    pointer.x = pointer.y = -9999;
    hovered = null;
    showTip();
    if (!frameId) draw(performance.now());
  });
  hero.addEventListener('click', (event) => {
    if (hovered && hovered.item.url && !event.target.closest('a, button')) {
      window.open(hovered.item.url, '_blank', 'noopener');
    }
  });

  /* Wire up observers */
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    isVisible ? start() : stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  prefersReducedMotion.addEventListener('change', () => { stop(); start(); draw(performance.now()); });

  /* First paint: faint placeholder points, then real repos replace them */
  resize();
  buildNodes(Array.from({ length: 16 }, (_, i) => ({ name: `placeholder-${i}`, stars: 0, language: '' })), true);
  draw(performance.now());
  start();

  return {
    setProjects(projects) {
      const top = projects
        .slice()
        .sort((a, b) => b.stars - a.stars || new Date(b.updated) - new Date(a.updated))
        .slice(0, 40);
      if (top.length) buildNodes(top, false);
      draw(performance.now());
    },
  };
}

const constellation = createConstellation();

/* ==========================================================================
   6. PAGE BEHAVIOUR
   ========================================================================== */

/* --- 6a. Mobile menu --- */
const header     = $('#site-header');
const navToggle  = $('#nav-toggle');
const navMenu    = $('#nav-menu');

function setMenu(open) {
  navMenu.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('is-open')));
navMenu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
    setMenu(false);
    navToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) setMenu(false);
});

/* --- 6b. Nav pill gets more solid after scrolling --- */
function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* --- 6c. Highlight the nav link of the section you're reading --- */
const navLinks = $$('.nav__menu a[href^="#"]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${entry.target.id}`;
      link.classList.toggle('is-active', active && !link.classList.contains('nav__cta'));
      if (active) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach((section) => sectionObserver.observe(section));

/* --- 6d. Scroll reveal (a small rise-in as things enter the screen) --- */
const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

function revealNew(elements) {
  elements.forEach((element, index) => {
    if (!revealObserver || prefersReducedMotion.matches) {
      element.classList.add('is-visible');
      return;
    }
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 60}ms`;
    revealObserver.observe(element);
  });
}
revealNew($$('[data-reveal]').filter((element) => !grid.contains(element)));

/* --- 6e. Placeholder links (email, LinkedIn, resume) --- */
const toast = $('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 4500);
}
$$('a[data-placeholder]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showToast('This is a placeholder. Update this link in index.html (look for "data-placeholder"), then delete that attribute.');
  });
});

/* --- 6f. Avatar fallback + footer year --- */
const avatar = $('#avatar');
if (avatar) {
  avatar.addEventListener('error', () => {
    avatar.replaceWith(el('div', { class: 'avatar__fallback', 'aria-hidden': 'true', text: 'YT' }));
  });
}
const year = $('#year');
if (year) year.textContent = String(new Date().getFullYear());

/* --- 6g. Go! --- */
initProjects();
