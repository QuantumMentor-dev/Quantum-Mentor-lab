/* =========================================================
   main.js — Homepage UI Render Controller
   Quantum Mentor-Lab
   ========================================================= */

'use strict';

document.addEventListener("DOMContentLoaded", () => {
  renderSiteConfig();
  renderStats();
  renderFeaturedProjects();
  renderAllProjects(PROJECTS);
  renderHomeCtaLinks();

  // Initialize navbar scroll effect & scroll top button
  initNavbarScroll();
  initScrollTop();

  // Temporary filter chips listener disabled for Step 7 filters.js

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

  initializeMobileMenu();
});

/* ── Render Functions ───────────────────────────────────── */

function renderSiteConfig() {
  // Populate siteName
  document.querySelectorAll('[data-site-name]').forEach(el => {
    el.textContent = SITE_CONFIG.siteName;
  });

  // Populate title template
  const titleEl = document.querySelector('title');
  if (titleEl && titleEl.dataset.titleTemplate) {
    titleEl.textContent = titleEl.dataset.titleTemplate.replace('{siteName}', SITE_CONFIG.siteName);
  }

  // Populate creatorName
  document.querySelectorAll('[data-creator-name]').forEach(el => {
    el.textContent = SITE_CONFIG.creatorName;
  });

  // Populate current year
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(SITE_CONFIG.currentYear);
  });
}

function renderStats() {
  const stats = getProjectStats();

  const totalEl = document.getElementById("totalProjectsCount");
  const completedEl = document.getElementById("completedProjectsCount");
  const workingEl = document.getElementById("workingProjectsCount");
  const futureEl = document.getElementById("futureProjectsCount");

  if (totalEl) totalEl.textContent = stats.total + "+";
  if (completedEl) completedEl.textContent = stats.completed + "+";
  if (workingEl) workingEl.textContent = stats.working + stats.updating + "+"; // Combine active + updating
  if (futureEl) futureEl.textContent = stats.future + "+";
}

function renderFeaturedProjects() {
  const container = document.getElementById("featuredProjectsGrid");
  if (!container) return;

  container.replaceChildren();

  const featured = getFeaturedProjects();
  if (featured.length === 0) {
    renderEmptyState(container, "Featured projects will appear here soon.");
    return;
  }

  featured.forEach(project => {
    container.appendChild(createProjectCard(project));
  });
}

function renderAllProjects(projects) {
  const container = document.getElementById("allProjectsGrid");
  if (!container) return;

  container.replaceChildren();

  if (!projects || projects.length === 0) {
    renderEmptyState(container, "No matching projects found. Try another filter or clear your search.");
    return;
  }

  projects.forEach(project => {
    container.appendChild(createProjectCard(project));
  });
}

function renderEmptyState(container, message = "No projects found yet.") {
  container.replaceChildren();

  const emptyDiv = document.createElement("div");
  emptyDiv.className = "empty-state";

  const emptyIcon = document.createElement("div");
  emptyIcon.className = "empty-icon";
  emptyIcon.textContent = "⌕";
  emptyDiv.appendChild(emptyIcon);

  const heading = document.createElement("h3");
  heading.textContent = "No Projects Found";
  emptyDiv.appendChild(heading);

  const text = document.createElement("p");
  text.textContent = message;
  emptyDiv.appendChild(text);

  container.appendChild(emptyDiv);
}

/* ── Card Builder Helpers ───────────────────────────────── */

function getStatusClass(status) {
  const normalizedStatus = status.toLowerCase();

  if (normalizedStatus === "completed") return "status-completed";
  if (normalizedStatus === "working") return "status-working";
  if (normalizedStatus === "updating") return "status-updating";
  if (normalizedStatus === "will be working") return "status-future";

  return "status-working";
}

function createProjectCard(project) {
  const logo = project.logo || SITE_CONFIG.defaultLogo;
  const statusClass = getStatusClass(project.status);
  const description = project.shortDescription || "Project details coming soon.";

  const card = document.createElement("article");
  card.className = `project-card ${project.featured ? "featured-card" : ""} fade-in-card`;
  card.setAttribute("data-type", project.type);
  card.setAttribute("data-purpose", project.purpose);
  card.setAttribute("data-status", project.status);
  card.setAttribute("aria-labelledby", `title-${project.id}`);

  if (project.featured) {
    const featBadge = document.createElement("span");
    featBadge.className = "featured-badge";
    featBadge.textContent = "Featured";
    card.appendChild(featBadge);
  }

  const topDiv = document.createElement("div");
  topDiv.className = "project-card-top";

  const logoWrap = document.createElement("div");
  logoWrap.className = "project-logo-wrap";

  const logoImg = document.createElement("img");
  logoImg.src = logo;
  logoImg.alt = `${project.name} Logo`;
  logoImg.className = "project-logo";
  logoImg.loading = "lazy";
  logoImg.addEventListener("error", () => {
    logoImg.src = SITE_CONFIG.defaultLogo;
  });
  logoWrap.appendChild(logoImg);
  topDiv.appendChild(logoWrap);

  const statusBadge = document.createElement("span");
  statusBadge.className = `status-badge ${statusClass}`;
  statusBadge.textContent = project.status;
  topDiv.appendChild(statusBadge);

  card.appendChild(topDiv);

  const metaDiv = document.createElement("div");
  metaDiv.className = "project-meta";

  const typeSpan = document.createElement("span");
  typeSpan.className = "project-type";
  typeSpan.textContent = project.type;
  metaDiv.appendChild(typeSpan);

  const purposeSpan = document.createElement("span");
  purposeSpan.className = "project-purpose";
  purposeSpan.textContent = project.purpose;
  metaDiv.appendChild(purposeSpan);

  card.appendChild(metaDiv);

  const title = document.createElement("h3");
  title.className = "project-title";
  title.id = `title-${project.id}`;
  title.textContent = project.name;
  card.appendChild(title);

  const desc = document.createElement("p");
  desc.className = "project-description";
  desc.textContent = description;
  card.appendChild(desc);

  // Tags
  if (project.tags && project.tags.length > 0) {
    const tagsDiv = document.createElement("div");
    tagsDiv.className = "project-tags";
    project.tags.slice(0, 3).forEach(tag => {
      const chip = document.createElement("span");
      chip.className = "tag-chip";
      chip.textContent = tag;
      tagsDiv.appendChild(chip);
    });
    card.appendChild(tagsDiv);
  }

  // Action Buttons
  const actionsDiv = document.createElement("div");
  actionsDiv.className = "project-actions";

  const detailsLink = document.createElement("a");
  detailsLink.href = `project.html?id=${project.id}`;
  detailsLink.className = "btn btn-primary";
  detailsLink.setAttribute("aria-label", `View details for ${project.name}`);
  detailsLink.textContent = "View Details";
  actionsDiv.appendChild(detailsLink);

  const priorityLinks = [
    { key: "downloadLink", label: "Download" },
    { key: "liveLink", label: "Visit" },
    { key: "chromeStoreLink", label: "Chrome Store" },
    { key: "docsLink", label: "Docs" }
  ];

  const firstAvailableLink = priorityLinks.find(link => isValidLink(project[link.key]));

  if (firstAvailableLink) {
    const actionLink = document.createElement("a");
    actionLink.href = project[firstAvailableLink.key];
    actionLink.className = "btn btn-secondary";
    actionLink.setAttribute("target", "_blank");
    actionLink.setAttribute("rel", "noopener noreferrer");
    actionLink.setAttribute("aria-label", `${firstAvailableLink.label} ${project.name}`);
    actionLink.textContent = firstAvailableLink.label;
    actionsDiv.appendChild(actionLink);
  }

  card.appendChild(actionsDiv);

  return card;
}

/* ── Scroll & Helper hooks ──────────────────────────────── */

function initNavbarScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Central Link System & Utilities ────────────────────── */

const PROJECT_LINK_DEFINITIONS = [
  {
    key: "downloadLink",
    label: "Download Project",
    shortLabel: "Download",
    className: "btn-primary",
    type: "download"
  },
  {
    key: "liveLink",
    label: "Visit Website",
    shortLabel: "Visit",
    className: "btn-secondary",
    type: "external"
  },
  {
    key: "chromeStoreLink",
    label: "Chrome Store",
    shortLabel: "Chrome Store",
    className: "btn-secondary",
    type: "external"
  },
  {
    key: "githubLink",
    label: "GitHub",
    shortLabel: "GitHub",
    className: "btn-secondary",
    type: "external"
  },
  {
    key: "docsLink",
    label: "Documentation",
    shortLabel: "Docs",
    className: "btn-secondary",
    type: "external"
  },
  {
    key: "youtubeLink",
    label: "YouTube Channel",
    shortLabel: "YouTube",
    className: "btn-secondary",
    type: "external"
  },
  {
    key: "whatsappChannelLink",
    label: "WhatsApp Channel",
    shortLabel: "WhatsApp Channel",
    className: "btn-secondary",
    type: "external"
  },
  {
    key: "contactLink",
    label: "Contact Admin",
    shortLabel: "Contact",
    className: "btn-secondary",
    type: "external"
  }
];

function isValidLink(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function getSafeExternalAttributes() {
  return `target="_blank" rel="noopener noreferrer"`;
}

function getButtonIcon(key) {
  const icons = {
    downloadLink: "⬇",
    liveLink: "↗",
    chromeStoreLink: "🧩",
    githubLink: "⌘",
    docsLink: "📄",
    youtubeLink: "▶",
    whatsappChannelLink: "✆",
    contactLink: "✉"
  };

  return icons[key] || "↗";
}

function renderHomeCtaLinks() {
  const contactBtn = document.getElementById("homeContactBtn");
  const youtubeBtn = document.getElementById("homeYoutubeBtn");

  if (contactBtn && isValidLink(SITE_CONFIG.whatsappContact)) {
    contactBtn.href = SITE_CONFIG.whatsappContact;
    contactBtn.setAttribute("target", "_blank");
    contactBtn.setAttribute("rel", "noopener noreferrer");
  }

  if (youtubeBtn && isValidLink(SITE_CONFIG.youtubeChannel)) {
    youtubeBtn.href = SITE_CONFIG.youtubeChannel;
    youtubeBtn.classList.remove("hidden");
    youtubeBtn.setAttribute("target", "_blank");
    youtubeBtn.setAttribute("rel", "noopener noreferrer");
  }
}

function initializeMobileMenu() {
  const toggle = document.getElementById("mobileMenuToggle");
  const nav = document.getElementById("navLinks");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });
}
