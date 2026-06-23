/* =========================================================
   home.js — Home Page Logic
   Project Showcase Hub
   =========================================================
   SECURITY: All DOM writes use createElement/textContent.
   No innerHTML. Search query is never reflected to the DOM.
   ========================================================= */

'use strict';

/* ── State ──────────────────────────────────────────────── */
let activeFilter = 'all';
let searchQuery  = '';

/* ── Filter Config ──────────────────────────────────────── */
const FILTER_CHIPS = [
  { id: 'all',           label: 'All',            match: () => true },
  { id: 'apps',          label: 'Apps',            match: p => p.type === 'App' },
  { id: 'extensions',    label: 'Extensions',      match: p => p.type === 'Chrome Extension' },
  { id: 'websites',      label: 'Websites',        match: p => p.type === 'Website' },
  { id: 'wordpress',     label: 'WordPress',       match: p => p.type.startsWith('WordPress') },
  { id: 'ai-tools',      label: 'AI Tools',        match: p => p.type === 'AI Tool' },
  { id: 'email',         label: 'Email Marketing', match: p => (p.purpose || []).some(x => x.toLowerCase().includes('email')) },
  { id: 'seo',           label: 'SEO Tools',       match: p => (p.purpose || []).some(x => x.toLowerCase().includes('seo')) },
  { id: 'productivity',  label: 'Productivity',    match: p => (p.purpose || []).some(x => x.toLowerCase().includes('productivity')) },
  { id: 'download',      label: 'Download Tools',  match: p => (p.purpose || []).some(x => x.toLowerCase().includes('download')) },
  { id: 'student',       label: 'Student Tools',   match: p => (p.purpose || []).some(x => x.toLowerCase().includes('student')) },
  { id: 'templates',     label: 'Templates',       match: p => p.type === 'Excel Template' },
  { id: 'books',         label: 'Books',           match: p => p.type === 'Book / Resource' },
  { id: 'completed',     label: 'Completed',       match: p => p.status === 'Completed' },
  { id: 'working',       label: 'Working',         match: p => p.status === 'Working' },
  { id: 'updating',      label: 'Updating',        match: p => p.status === 'Updating' },
  { id: 'future',        label: 'Future',          match: p => p.status === 'Will Be Working' },
];

/* ── Filtering & Search Logic ───────────────────────────── */

function getFilteredProjects() {
  const chip = FILTER_CHIPS.find(c => c.id === activeFilter) || FILTER_CHIPS[0];
  const q = searchQuery.trim().toLowerCase();

  return projects.filter(p => {
    const matchesFilter = chip.match(p);
    if (!matchesFilter) return false;
    if (!q) return true;

    // Search across multiple fields — all comparisons on raw data, not DOM
    const searchable = [
      p.name,
      p.type,
      p.shortDescription,
      p.fullDescription,
      ...(p.purpose  || []),
      ...(p.features || []),
    ].join(' ').toLowerCase();

    return searchable.includes(q);
  });
}

/* ── Card Rendering ─────────────────────────────────────── */

/**
 * Creates a single project card element using safe DOM APIs.
 * SECURITY: No innerHTML — all content set via textContent/setAttribute.
 */
function createProjectCard(project, isFeatured) {
  const a = document.createElement('a');
  a.href = 'project.html?id=' + encodeURIComponent(project.id);
  a.className = 'card project-card' + (isFeatured ? ' project-card--featured' : '');
  a.setAttribute('aria-label', 'View ' + project.name + ' project details');

  // ── Header ──
  const header = document.createElement('div');
  header.className = 'project-card__header';

  // Logo
  const logoWrap = createLogoElement(project.logo, project.name, 'project-card__logo-wrap');
  header.appendChild(logoWrap);

  // Badges column
  const badgesDiv = document.createElement('div');
  badgesDiv.className = 'project-card__badges';

  if (isFeatured) {
    const featuredBadge = document.createElement('span');
    featuredBadge.className = 'project-card__featured-badge';
    const starIco = icon('star');
    if (starIco) { starIco.setAttribute('width', '10'); starIco.setAttribute('height', '10'); featuredBadge.appendChild(starIco); }
    featuredBadge.appendChild(document.createTextNode(' Featured'));
    badgesDiv.appendChild(featuredBadge);
  }

  badgesDiv.appendChild(createBadge(project.status));
  header.appendChild(badgesDiv);
  a.appendChild(header);

  // ── Body ──
  const body = document.createElement('div');
  body.className = 'project-card__body';

  const name = document.createElement('h3');
  name.className = 'project-card__name';
  name.textContent = project.name;
  body.appendChild(name);

  const desc = document.createElement('p');
  desc.className = 'project-card__desc';
  desc.textContent = project.shortDescription;
  body.appendChild(desc);

  a.appendChild(body);

  // ── Footer ──
  const footer = document.createElement('div');
  footer.className = 'project-card__footer';

  const typeEl = document.createElement('span');
  typeEl.className = 'project-card__type';
  const tagIco = icon('tag');
  if (tagIco) { tagIco.setAttribute('width', '12'); tagIco.setAttribute('height', '12'); typeEl.appendChild(tagIco); }
  typeEl.appendChild(document.createTextNode(project.type));
  footer.appendChild(typeEl);

  const arrow = document.createElement('span');
  arrow.className = 'project-card__arrow';
  arrow.setAttribute('aria-hidden', 'true');
  const arrowIco = icon('arrowRight');
  if (arrowIco) arrow.appendChild(arrowIco);
  footer.appendChild(arrow);

  a.appendChild(footer);

  return a;
}

/* ── Render Projects Grid ───────────────────────────────── */

function renderProjects() {
  const grid    = document.getElementById('projects-grid');
  const countEl = document.getElementById('results-count');
  if (!grid) return;

  const filtered = getFilteredProjects();

  // Update count — textContent only, never reflects raw search string
  if (countEl) {
    const strong = document.createElement('strong');
    strong.textContent = String(filtered.length);
    countEl.replaceChildren(strong, document.createTextNode(' project' + (filtered.length !== 1 ? 's' : '') + ' found'));
  }

  // Clear grid safely
  grid.replaceChildren();

  if (filtered.length === 0) {
    // Empty state
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.style.gridColumn = '1 / -1';

    const emptyIco = icon('layers');
    if (emptyIco) { emptyIco.setAttribute('width', '64'); emptyIco.setAttribute('height', '64'); empty.appendChild(emptyIco); }

    const title = document.createElement('p');
    title.className = 'empty-state__title';
    title.textContent = 'No projects found';
    empty.appendChild(title);

    const sub = document.createElement('p');
    sub.className = 'empty-state__text';
    sub.textContent = 'Try a different search term or filter.';
    empty.appendChild(sub);

    grid.appendChild(empty);
    return;
  }

  filtered.forEach((project, i) => {
    const card = createProjectCard(project, false);
    card.style.animationDelay = Math.min(i * 0.05, 0.4) + 's';
    card.classList.add('animate-fade-up');
    grid.appendChild(card);
  });
}

/* ── Render Featured Projects ───────────────────────────── */

function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;

  const featured = projects.filter(p => p.featured);
  grid.replaceChildren();

  if (featured.length === 0) {
    document.getElementById('featured-section')?.remove();
    return;
  }

  featured.forEach((project, i) => {
    const card = createProjectCard(project, true);
    card.style.animationDelay = (i * 0.1) + 's';
    card.classList.add('animate-fade-up');
    grid.appendChild(card);
  });
}

/* ── Render Stats ───────────────────────────────────────── */

function renderStats() {
  const stats = computeStats();

  const setValue = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };

  setValue('stat-total',     stats.total);
  setValue('stat-completed', stats.completed);
  setValue('stat-working',   stats.working);
  setValue('stat-updating',  stats.updating);
  setValue('stat-future',    stats.future);
}

/* ── Build Filter Chips ─────────────────────────────────── */

function buildFilterChips() {
  const container = document.getElementById('filter-chips');
  if (!container) return;

  container.replaceChildren();

  FILTER_CHIPS.forEach(chip => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-chip' + (chip.id === activeFilter ? ' active' : '');
    btn.dataset.filterId = chip.id;
    btn.setAttribute('aria-label', 'Filter by ' + chip.label);

    btn.appendChild(document.createTextNode(chip.label));

    // Count badge
    const count = projects.filter(chip.match).length;
    const countSpan = document.createElement('span');
    countSpan.className = 'filter-chip__count';
    countSpan.textContent = String(count);
    btn.appendChild(countSpan);

    btn.addEventListener('click', () => {
      activeFilter = chip.id;
      // Update URL hash (no sensitive data)
      history.replaceState(null, '', '#' + chip.id);
      updateChipUI();
      renderProjects();
    });

    container.appendChild(btn);
  });
}

function updateChipUI() {
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filterId === activeFilter);
  });
}

/* ── Search Bar ─────────────────────────────────────────── */

function initSearch() {
  const input    = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  if (!input) return;

  const doSearch = debounce(() => {
    searchQuery = input.value;
    clearBtn?.classList.toggle('visible', searchQuery.trim().length > 0);
    renderProjects();
  }, 200);

  input.addEventListener('input', doSearch);

  clearBtn?.addEventListener('click', () => {
    input.value = '';
    searchQuery  = '';
    clearBtn.classList.remove('visible');
    input.focus();
    renderProjects();
  });
}

/* ── Read URL State on Load ─────────────────────────────── */

function readURLState() {
  // Read filter from hash
  const hash = (window.location.hash || '').replace('#', '');
  if (hash && FILTER_CHIPS.some(c => c.id === hash)) {
    activeFilter = hash;
  }
  // Read search from query param (safe, used only for filtering not DOM output)
  const q = new URLSearchParams(window.location.search).get('q');
  if (q) {
    searchQuery = q;
    const input = document.getElementById('search-input');
    if (input) input.value = q;
  }
}

/* ── Populate About Section ─────────────────────────────── */

function renderAboutTags() {
  const container = document.getElementById('about-tags');
  if (!container) return;

  const skills = [
    'Chrome Extensions', 'WordPress Plugins', 'Windows Apps',
    'AI Tools', 'SEO Tools', 'Email Marketing', 'Excel Templates',
    'Web Scraping', 'Productivity Tools', 'Learning Resources',
  ];

  skills.forEach(skill => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = skill;
    container.appendChild(span);
  });
}

/* ── Init ───────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // Populate general site settings (siteName, etc.)
  populateSiteInfo();

  // Temporarily commented out dynamic rendering for Step 3 visual design review
  /*
  readURLState();
  renderStats();
  renderFeatured();
  buildFilterChips();
  renderProjects();
  renderAboutTags();
  initSearch();
  */

  initNavbarScroll();
  initScrollTop();

  // Simple visual interactive filter chips click handler
  const chips = document.querySelectorAll('.filter-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Mobile nav hamburger toggle (if elements exist)
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });
  }
});
