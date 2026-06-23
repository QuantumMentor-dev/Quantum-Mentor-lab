/* =========================================================
   project.js — Project Detail Page Logic
   Project Showcase Hub
   =========================================================
   SECURITY: All DOM writes use createElement/textContent.
   No innerHTML. URL params are only used for project lookup.
   ========================================================= */

'use strict';

/* ── Read Project ID from URL ───────────────────────────── */

function getProjectId() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('id') || '';
  // Sanitise: only allow alphanumeric, hyphens, underscores
  return raw.replace(/[^a-zA-Z0-9\-_]/g, '');
}

/* ── Render Project Hero ────────────────────────────────── */

function renderHero(project) {
  // Logo
  const logoWrap = document.getElementById('hero-logo-wrap');
  if (logoWrap) {
    const logoEl = createLogoElement(project.logo, project.name, 'project-hero__logo-wrap');
    // Transfer children
    logoWrap.replaceChildren(...Array.from(logoEl.children));
  }

  // Name
  const nameEl = document.getElementById('hero-name');
  if (nameEl) nameEl.textContent = project.name;

  // Short description
  const descEl = document.getElementById('hero-short-desc');
  if (descEl) descEl.textContent = project.shortDescription;

  // Badges
  const badgesEl = document.getElementById('hero-badges');
  if (badgesEl) {
    badgesEl.replaceChildren();

    // Type badge
    const typeBadge = document.createElement('span');
    typeBadge.className = 'tag tag--type';
    const tagIco = icon('tag');
    if (tagIco) { tagIco.setAttribute('width', '12'); tagIco.setAttribute('height', '12'); typeBadge.appendChild(tagIco); }
    typeBadge.appendChild(document.createTextNode(project.type));
    badgesEl.appendChild(typeBadge);

    // Status badge
    badgesEl.appendChild(createBadge(project.status));
  }

  // Meta info (version, last updated)
  const metaEl = document.getElementById('hero-info');
  if (metaEl) {
    metaEl.replaceChildren();

    if (project.version) {
      const vItem = document.createElement('span');
      vItem.className = 'project-hero__info-item';
      const vIco = icon('layers');
      if (vIco) { vIco.setAttribute('width', '14'); vIco.setAttribute('height', '14'); vItem.appendChild(vIco); }
      const vStrong = document.createElement('strong');
      vStrong.textContent = 'v' + project.version;
      vItem.appendChild(vStrong);
      metaEl.appendChild(vItem);
    }

    if (project.lastUpdated) {
      const dItem = document.createElement('span');
      dItem.className = 'project-hero__info-item';
      const dIco = icon('clock');
      if (dIco) { dIco.setAttribute('width', '14'); dIco.setAttribute('height', '14'); dItem.appendChild(dIco); }
      dItem.appendChild(document.createTextNode('Updated '));
      const dStrong = document.createElement('strong');
      dStrong.textContent = formatDate(project.lastUpdated);
      dItem.appendChild(dStrong);
      metaEl.appendChild(dItem);
    }
  }
}

/* ── Render Action Buttons ──────────────────────────────── */

function renderActions(project) {
  const container = document.getElementById('hero-actions');
  const sidebarLinks = document.getElementById('sidebar-links');
  if (!container) return;

  container.replaceChildren();

  const actions = [
    { label: 'Download',     href: project.downloadLink,    iconName: 'download', primary: true },
    { label: 'Visit Website',href: project.liveLink,        iconName: 'external', primary: false },
    { label: 'Chrome Store', href: project.chromeStoreLink, iconName: 'chrome',   primary: false },
    { label: 'GitHub',       href: project.githubLink,      iconName: 'github',   primary: false },
    { label: 'YouTube Demo', href: project.youtubeDemo,     iconName: 'youtube',  primary: false },
    { label: 'Contact',      href: project.contactLink || SITE_CONFIG.whatsappContact, iconName: 'whatsapp', primary: false },
  ];

  actions.forEach(action => {
    if (!action.href) return;

    // SECURITY: validate href
    let validHref;
    try {
      const url = new URL(action.href);
      if (!['http:', 'https:', 'mailto:'].includes(url.protocol)) return;
      validHref = url.href;
    } catch { return; }

    // Hero button
    const btn = document.createElement('a');
    btn.href = validHref;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.className = 'btn ' + (action.primary ? 'btn--primary' : 'btn--secondary') + ' btn--sm';
    const ico = icon(action.iconName);
    if (ico) btn.appendChild(ico);
    btn.appendChild(document.createTextNode(action.label));
    container.appendChild(btn);

    // Sidebar link
    if (sidebarLinks) {
      const sLink = document.createElement('a');
      sLink.href = validHref;
      sLink.target = '_blank';
      sLink.rel = 'noopener noreferrer';
      sLink.className = 'sidebar-link' + (action.primary ? ' sidebar-link--primary' : '');
      const sIco = icon(action.iconName);
      if (sIco) sLink.appendChild(sIco);
      sLink.appendChild(document.createTextNode(action.label));
      sidebarLinks.appendChild(sLink);
    }
  });

  // If no links available, show placeholder
  if (container.children.length === 0) {
    const span = document.createElement('span');
    span.className = 'text-secondary';
    span.style.fontSize = 'var(--fs-sm)';
    span.textContent = 'No download or live link available yet.';
    container.appendChild(span);
  }
}

/* ── Render Full Description ────────────────────────────── */

function renderDescription(project) {
  const el = document.getElementById('full-description');
  if (!el) return;

  if (project.fullDescription) {
    el.textContent = project.fullDescription;
  } else {
    el.closest('.detail-section')?.remove();
  }
}

/* ── Render Purpose Tags ────────────────────────────────── */

function renderPurpose(project) {
  const el = document.getElementById('purpose-tags');
  if (!el) return;

  if (!project.purpose || project.purpose.length === 0) {
    el.closest('.detail-section')?.remove();
    return;
  }

  el.replaceChildren();
  createTagPills(project.purpose, 'tag').forEach(t => el.appendChild(t));
}

/* ── Render Features ────────────────────────────────────── */

function renderFeatures(project) {
  const el = document.getElementById('features-list');
  if (!el) return;

  if (!project.features || project.features.length === 0) {
    el.closest('.detail-section')?.remove();
    return;
  }

  el.replaceChildren();
  project.features.forEach(feature => {
    const item = document.createElement('div');
    item.className = 'feature-item';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'feature-item__icon';
    const checkIco = icon('check');
    if (checkIco) iconWrap.appendChild(checkIco);
    item.appendChild(iconWrap);

    const text = document.createElement('span');
    text.className = 'feature-item__text';
    text.textContent = feature;
    item.appendChild(text);

    el.appendChild(item);
  });
}

/* ── Render Future Features ─────────────────────────────── */

function renderFutureFeatures(project) {
  const el = document.getElementById('future-list');
  if (!el) return;

  if (!project.futureFeatures || project.futureFeatures.length === 0) {
    el.closest('.detail-section')?.remove();
    return;
  }

  el.replaceChildren();
  project.futureFeatures.forEach(feature => {
    const item = document.createElement('div');
    item.className = 'feature-item feature-item--future';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'feature-item__icon';
    const zapIco = icon('zap');
    if (zapIco) iconWrap.appendChild(zapIco);
    item.appendChild(iconWrap);

    const text = document.createElement('span');
    text.className = 'feature-item__text';
    text.textContent = feature;
    item.appendChild(text);

    el.appendChild(item);
  });
}

/* ── Render How To Use ──────────────────────────────────── */

function renderHowToUse(project) {
  const el = document.getElementById('how-steps');
  if (!el) return;

  if (!project.howToUse || project.howToUse.length === 0) {
    el.closest('.detail-section')?.remove();
    return;
  }

  el.replaceChildren();
  project.howToUse.forEach((step, i) => {
    const div = document.createElement('div');
    div.className = 'how-step';

    const num = document.createElement('div');
    num.className = 'how-step__num';
    num.textContent = String(i + 1);
    div.appendChild(num);

    const text = document.createElement('span');
    text.className = 'how-step__text';
    text.textContent = step;
    div.appendChild(text);

    el.appendChild(div);
  });
}

/* ── Render Screenshots ─────────────────────────────────── */

function renderScreenshots(project) {
  const el = document.getElementById('screenshots-grid');
  if (!el) return;

  if (!project.screenshots || project.screenshots.length === 0) {
    el.closest('.detail-section')?.remove();
    return;
  }

  el.replaceChildren();
  project.screenshots.forEach((src, i) => {
    const thumb = document.createElement('div');
    thumb.className = 'screenshot-thumb';
    thumb.dataset.lightbox = src;
    thumb.dataset.alt = project.name + ' screenshot ' + (i + 1);
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('tabindex', '0');
    thumb.setAttribute('aria-label', 'View screenshot ' + (i + 1));

    const img = document.createElement('img');
    img.src = src;
    img.alt = project.name + ' screenshot ' + (i + 1);
    img.loading = 'lazy';
    thumb.appendChild(img);

    // Keyboard support
    thumb.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') thumb.click();
    });

    el.appendChild(thumb);
  });
}

/* ── Render Changelog ───────────────────────────────────── */

function renderChangelog(project) {
  const el = document.getElementById('changelog-list');
  if (!el) return;

  if (!project.changelog || project.changelog.length === 0) {
    el.closest('.detail-section')?.remove();
    return;
  }

  el.replaceChildren();
  project.changelog.forEach(entry => {
    const item = document.createElement('div');
    item.className = 'changelog-item';

    const ver = document.createElement('span');
    ver.className = 'changelog-version';
    ver.textContent = 'v' + entry.version;
    item.appendChild(ver);

    const date = document.createElement('span');
    date.className = 'changelog-date';
    date.textContent = formatDate(entry.date);
    item.appendChild(date);

    const notes = document.createElement('span');
    notes.className = 'changelog-notes';
    notes.textContent = entry.notes;
    item.appendChild(notes);

    el.appendChild(item);
  });
}

/* ── Render Sidebar Meta ────────────────────────────────── */

function renderSidebarMeta(project) {
  const el = document.getElementById('sidebar-meta');
  if (!el) return;

  el.replaceChildren();

  const rows = [
    { key: 'Type',         val: project.type },
    { key: 'Status',       val: project.status },
    { key: 'Version',      val: project.version ? 'v' + project.version : null },
    { key: 'Last Updated', val: project.lastUpdated ? formatDate(project.lastUpdated) : null },
    { key: 'Purpose',      val: (project.purpose || []).join(', ') || null },
  ];

  rows.forEach(row => {
    if (!row.val) return;

    const div = document.createElement('div');
    div.className = 'sidebar-meta__row';

    const key = document.createElement('span');
    key.className = 'sidebar-meta__key';
    key.textContent = row.key;
    div.appendChild(key);

    const val = document.createElement('span');
    val.className = 'sidebar-meta__val';
    val.textContent = row.val;
    div.appendChild(val);

    el.appendChild(div);
  });
}

/* ── Render Related Projects ────────────────────────────── */

function renderRelated(project) {
  const section = document.getElementById('related-section');
  const grid = document.getElementById('related-grid');
  if (!section || !grid) return;

  const related = findRelated(project, 3);

  if (related.length === 0) {
    section.remove();
    return;
  }

  grid.replaceChildren();

  related.forEach((rel, i) => {
    const card = document.createElement('a');
    card.href = 'project.html?id=' + encodeURIComponent(rel.id);
    card.className = 'card project-card animate-fade-up';
    card.style.animationDelay = (i * 0.1) + 's';
    card.setAttribute('aria-label', 'View ' + rel.name + ' project');

    // Header
    const header = document.createElement('div');
    header.className = 'project-card__header';
    header.appendChild(createLogoElement(rel.logo, rel.name, 'project-card__logo-wrap'));
    const badgesDiv = document.createElement('div');
    badgesDiv.className = 'project-card__badges';
    badgesDiv.appendChild(createBadge(rel.status));
    header.appendChild(badgesDiv);
    card.appendChild(header);

    // Body
    const body = document.createElement('div');
    body.className = 'project-card__body';
    const name = document.createElement('h3');
    name.className = 'project-card__name';
    name.textContent = rel.name;
    body.appendChild(name);
    const desc = document.createElement('p');
    desc.className = 'project-card__desc';
    desc.textContent = rel.shortDescription;
    body.appendChild(desc);
    card.appendChild(body);

    // Footer
    const footer = document.createElement('div');
    footer.className = 'project-card__footer';
    const typeEl = document.createElement('span');
    typeEl.className = 'project-card__type';
    typeEl.textContent = rel.type;
    footer.appendChild(typeEl);
    const arr = document.createElement('span');
    arr.className = 'project-card__arrow';
    arr.setAttribute('aria-hidden', 'true');
    const arrowIco = icon('arrowRight');
    if (arrowIco) arr.appendChild(arrowIco);
    footer.appendChild(arr);
    card.appendChild(footer);

    grid.appendChild(card);
  });
}

/* ── Render Contact ─────────────────────────────────────── */

function renderSidebarContact(project) {
  const el = document.getElementById('sidebar-contact');
  if (!el) return;

  el.replaceChildren();

  const contactItems = [
    { href: SITE_CONFIG.youtubeLink,      label: 'YouTube Channel', iconName: 'youtube' },
    { href: SITE_CONFIG.whatsappContact,  label: 'WhatsApp Contact', iconName: 'whatsapp' },
    { href: SITE_CONFIG.whatsappChannel,  label: 'WhatsApp Channel', iconName: 'whatsapp' },
    { href: SITE_CONFIG.emailContact,     label: 'Email Us',         iconName: 'mail' },
  ];

  contactItems.forEach(item => {
    if (!item.href) return;

    let validHref;
    try {
      const url = new URL(item.href);
      if (!['http:', 'https:', 'mailto:'].includes(url.protocol)) return;
      validHref = url.href;
    } catch { return; }

    const a = document.createElement('a');
    a.href = validHref;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'sidebar-link';
    const ico = icon(item.iconName);
    if (ico) a.appendChild(ico);
    a.appendChild(document.createTextNode(item.label));
    el.appendChild(a);
  });

  if (el.children.length === 0) {
    el.closest('.sidebar-card')?.remove();
  }
}

/* ── Set Page Title & Meta ──────────────────────────────── */

function setPageMeta(project) {
  // Title — safe textContent assignment
  document.title = project.name + ' — ' + SITE_CONFIG.siteName;

  // Meta description
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', project.shortDescription.substring(0, 160));
  }
}

/* ── Render 404 ─────────────────────────────────────────── */

function renderNotFound() {
  const main = document.getElementById('detail-main');
  if (!main) return;
  main.replaceChildren();

  const div = document.createElement('div');
  div.className = 'empty-state';
  div.style.padding = 'var(--space-9) var(--space-5)';

  const ico = icon('compass');
  if (ico) { ico.setAttribute('width', '80'); ico.setAttribute('height', '80'); div.appendChild(ico); }

  const title = document.createElement('h2');
  title.className = 'empty-state__title';
  title.textContent = 'Project Not Found';
  div.appendChild(title);

  const sub = document.createElement('p');
  sub.className = 'empty-state__text';
  sub.textContent = 'The project you\'re looking for doesn\'t exist or may have been removed.';
  div.appendChild(sub);

  const link = document.createElement('a');
  link.href = 'index.html';
  link.className = 'btn btn--primary';
  const arrowIco = icon('arrowLeft');
  if (arrowIco) link.appendChild(arrowIco);
  link.appendChild(document.createTextNode('Back to All Projects'));
  div.appendChild(link);

  main.appendChild(div);
}

/* ── Init ───────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  populateSiteInfo();
  initNavbarScroll();
  initScrollTop();
  initLightbox();

  const projectId = getProjectId();
  const project   = findProject(projectId);

  if (!project) {
    renderNotFound();
    return;
  }

  setPageMeta(project);
  renderHero(project);
  renderActions(project);
  renderDescription(project);
  renderPurpose(project);
  renderFeatures(project);
  renderFutureFeatures(project);
  renderHowToUse(project);
  renderScreenshots(project);
  renderChangelog(project);
  renderSidebarMeta(project);
  renderSidebarContact(project);
  renderRelated(project);
});
