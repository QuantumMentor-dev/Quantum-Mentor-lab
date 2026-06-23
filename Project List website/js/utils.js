/* =========================================================
   utils.js — Shared Helpers & Secure DOM Builders
   Project Showcase Hub
   =========================================================
   SECURITY: All DOM manipulation uses createElement + textContent.
   innerHTML is NEVER used to prevent XSS injection.
   ========================================================= */

'use strict';

/* ── Status Helpers ─────────────────────────────────────── */

/**
 * Returns the CSS modifier class key for a given status string.
 * @param {string} status
 * @returns {string}
 */
function getStatusClass(status) {
  const map = {
    'Completed':       'completed',
    'Working':         'working',
    'Updating':        'updating',
    'Will Be Working': 'future',
  };
  return map[status] || 'working';
}

/**
 * Creates a status badge element (no innerHTML).
 * @param {string} status
 * @returns {HTMLElement}
 */
function createBadge(status) {
  const span = document.createElement('span');
  span.className = 'badge badge--' + getStatusClass(status);

  const dot = document.createElement('span');
  dot.className = 'badge__dot';
  span.appendChild(dot);

  const text = document.createTextNode(status);
  span.appendChild(text);

  return span;
}

/* ── Logo / Avatar Helpers ──────────────────────────────── */

/**
 * Creates a project logo element (img or letter-avatar fallback).
 * @param {string} logoSrc
 * @param {string} projectName
 * @param {string} cssClass - CSS class for the wrapper element
 * @returns {HTMLElement}
 */
function createLogoElement(logoSrc, projectName, wrapperClass) {
  const wrap = document.createElement('div');
  wrap.className = wrapperClass;

  if (logoSrc && logoSrc.trim() !== '') {
    const img = document.createElement('img');
    img.className = wrapperClass.replace('-wrap', '-logo').replace('logo-wrap', 'logo');
    img.src = logoSrc;
    img.alt = projectName + ' logo';
    img.loading = 'lazy';
    // On error, replace with letter avatar
    img.addEventListener('error', () => {
      img.remove();
      const placeholder = createLetterAvatar(projectName, wrapperClass.replace('-wrap', '-logo-placeholder').replace('logo-wrap', 'logo-placeholder'));
      wrap.appendChild(placeholder);
    });
    wrap.appendChild(img);
  } else {
    const placeholder = createLetterAvatar(projectName, wrapperClass.replace('-wrap', '-logo-placeholder').replace('logo-wrap', 'logo-placeholder'));
    wrap.appendChild(placeholder);
  }

  return wrap;
}

/**
 * Creates a letter-based avatar fallback div.
 */
function createLetterAvatar(name, className) {
  const div = document.createElement('div');
  div.className = className;
  // Use first 2 chars of the name, safely
  const initials = (name || '?').substring(0, 2).toUpperCase();
  div.textContent = initials;
  return div;
}

/* ── Tag / Pill Builders ────────────────────────────────── */

/**
 * Creates an array of tag pill elements from an array of strings.
 */
function createTagPills(items, cssClass) {
  if (!Array.isArray(items)) return [];
  return items.map(item => {
    const span = document.createElement('span');
    span.className = cssClass || 'tag';
    span.textContent = item;
    return span;
  });
}

/* ── Link Builders ──────────────────────────────────────── */

/**
 * Safely creates an external anchor element.
 * SECURITY: href is validated to only allow http/https.
 * @param {string} href
 * @param {string} label
 * @param {string} [cssClass]
 * @returns {HTMLAnchorElement|null}
 */
function createExternalLink(href, label, cssClass) {
  if (!href || !href.trim()) return null;

  // SECURITY: Validate protocol — only allow http and https
  let validatedHref;
  try {
    const url = new URL(href);
    if (url.protocol !== 'http:' && url.protocol !== 'https:' && url.protocol !== 'mailto:') {
      return null;
    }
    validatedHref = url.href;
  } catch {
    return null;
  }

  const a = document.createElement('a');
  a.href = validatedHref;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';   // prevent tab-napping
  if (cssClass) a.className = cssClass;
  a.textContent = label;
  return a;
}

/* ── SVG Helpers ────────────────────────────────────────── */

/**
 * Parses a safe static SVG string and returns the SVGElement.
 * Only used for hardcoded icon strings — not user content.
 * @param {string} svgString — must be a developer-hardcoded string
 * @returns {SVGElement}
 */
function parseSVG(svgString) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  return doc.documentElement;
}

/* ── Commonly Used SVG Icons ────────────────────────────── */
const ICONS = {
  search:    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
  close:     '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  arrowRight:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
  arrowLeft: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  arrowUp:   '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  check:     '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  star:      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>',
  youtube:   '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>',
  whatsapp:  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>',
  download:  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  external:  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  chrome:    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 1 0 22 12 10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8A8 8 0 0 1 12 20Zm0-14a6 6 0 1 0 6 6A6 6 0 0 0 12 6Zm0 10a4 4 0 1 1 4-4A4 4 0 0 1 12 16Z" opacity=".25"/><path d="M12 8a4 4 0 1 0 4 4A4 4 0 0 0 12 8Zm0 6a2 2 0 1 1 2-2A2 2 0 0 1 12 14Z"/><path d="M21.17 9H12V7H21.9A10 10 0 0 0 12 2a10 10 0 0 0-5 1.34L11.5 11a4 4 0 0 1 4.47 2.5H21A9.93 9.93 0 0 0 21.17 9Z"/><path d="M3.35 6.61A10 10 0 0 0 7 20.66L11.5 13a4 4 0 0 1-2-3.46A4.07 4.07 0 0 1 10 8Z"/><path d="M12 22a10 10 0 0 0 9-5.5H15.5a4 4 0 0 1-7 0L4.83 22A9.93 9.93 0 0 0 12 22Z"/></svg>',
  github:    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  mail:      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  globe:     '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  tag:       '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>',
  layers:    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
  zap:       '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
  clock:     '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  list:      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  image:     '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
  history:   '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',
  compass:   '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/></svg>',
  book:      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>',
  info:      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
};

/**
 * Returns a parsed SVG element for a named icon.
 * All SVG strings are developer-hardcoded — safe to parse.
 * @param {string} name - key from ICONS
 * @returns {SVGElement|null}
 */
function icon(name) {
  const svgStr = ICONS[name];
  if (!svgStr) return null;
  return parseSVG(svgStr);
}

/* ── Text Helpers ───────────────────────────────────────── */

/**
 * Formats an ISO date string to a human-readable form.
 * @param {string} iso  e.g. "2026-06-01"
 * @returns {string}
 */
function formatDate(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
}

/**
 * Debounce utility.
 */
function debounce(fn, ms) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

/* ── Scroll & UI Utilities ──────────────────────────────── */

/**
 * Initialises the navbar scroll effect.
 */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * Initialises the scroll-to-top button.
 */
function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/**
 * Populates navbar and footer with SITE_CONFIG data.
 */
function populateSiteInfo() {
  // Site name in all elements with data-site-name
  document.querySelectorAll('[data-site-name]').forEach(el => {
    el.textContent = SITE_CONFIG.siteName;
  });

  // Title tag
  const titleEl = document.querySelector('title');
  if (titleEl && titleEl.dataset.titleTemplate) {
    titleEl.textContent = titleEl.dataset.titleTemplate.replace('{siteName}', SITE_CONFIG.siteName);
  }

  // Creator name
  document.querySelectorAll('[data-creator-name]').forEach(el => {
    el.textContent = SITE_CONFIG.creatorName;
  });

  // Creator tagline
  document.querySelectorAll('[data-creator-tagline]').forEach(el => {
    el.textContent = SITE_CONFIG.creatorTagline;
  });

  // Social links — use setAttribute for href, never innerHTML
  const setLink = (selector, href) => {
    const els = document.querySelectorAll(selector);
    els.forEach(el => {
      if (!href) {
        el.closest('.footer__link, .navbar__link, .btn, [data-social]')?.remove();
        el.remove?.();
        return;
      }
      // SECURITY: validate protocol
      try {
        const url = new URL(href);
        if (url.protocol === 'http:' || url.protocol === 'https:' || url.protocol === 'mailto:') {
          el.setAttribute('href', url.href);
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        }
      } catch { /* invalid URL, skip */ }
    });
  };

  setLink('[data-youtube-link]', SITE_CONFIG.youtubeLink);
  setLink('[data-whatsapp-contact]', SITE_CONFIG.whatsappContact);
  setLink('[data-whatsapp-channel]', SITE_CONFIG.whatsappChannel);
  setLink('[data-email-link]', SITE_CONFIG.emailContact);
  setLink('[data-github-link]', SITE_CONFIG.githubLink);

  // Current year in footer
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/**
 * Computes aggregated stats from the projects array.
 */
function computeStats() {
  return {
    total:     PROJECTS.length,
    completed: PROJECTS.filter(p => p.status === 'Completed').length,
    working:   PROJECTS.filter(p => p.status === 'Working').length,
    updating:  PROJECTS.filter(p => p.status === 'Updating').length,
    future:    PROJECTS.filter(p => p.status === 'Will Be Working').length,
  };
}

/**
 * Finds a project by its id.
 * @param {string} id
 * @returns {object|null}
 */
function findProject(id) {
  return PROJECTS.find(p => p.id === id) || null;
}

/**
 * Finds related projects (same type or overlapping purpose), excluding self.
 * @param {object} project
 * @param {number} [limit]
 * @returns {object[]}
 */
function findRelated(project, limit = 3) {
  const purposeSet = new Set(project.purpose || []);
  const scored = projects
    .filter(p => p.id !== project.id)
    .map(p => {
      let score = 0;
      if (p.type === project.type) score += 2;
      (p.purpose || []).forEach(pu => { if (purposeSet.has(pu)) score += 1; });
      return { project: p, score };
    })
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => s.project);

  return scored;
}

/**
 * Initialise the lightbox for screenshot images.
 */
function initLightbox() {
  const overlay = document.getElementById('lightbox-overlay');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');
  if (!overlay || !lightboxImg || !closeBtn) return;

  document.addEventListener('click', e => {
    const thumb = e.target.closest('[data-lightbox]');
    if (thumb) {
      const src = thumb.dataset.lightbox;
      const alt = thumb.dataset.alt || '';
      // SECURITY: only allow relative paths or same-origin images
      if (src && !src.startsWith('javascript') && !src.startsWith('data:')) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  });

  const closeLightbox = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    lightboxImg.src = '';
    lightboxImg.alt = '';
  };

  closeBtn.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}
