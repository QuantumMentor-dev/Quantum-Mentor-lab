/* =========================================================
   project-detail.js — Project Detail Page Controller
   Quantum Mentor-Lab
   ========================================================= */

'use strict';

document.addEventListener("DOMContentLoaded", () => {
  initializeProjectDetailPage();
});

/**
 * Controller entrance for details page rendering
 */
function initializeProjectDetailPage() {
  const projectId = getProjectIdFromUrl();
  const project = getProjectById(projectId);

  if (!project) {
    renderProjectNotFound();
    return;
  }

  renderProjectDetail(project);
  renderRelatedProjects(project);
  updateProjectPageMeta(project);
}

/**
 * Extract clean query parameter ID
 */
function getProjectIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id") || "";
  return rawId.trim();
}

/**
 * Dynamic content population from project object details
 */
function renderProjectDetail(project) {
  const logo = project.logo || SITE_CONFIG.defaultLogo;
  const statusClass = getStatusClass(project.status);

  setText("projectName", project.name);
  setText("projectShortDescription", project.shortDescription || "Project details coming soon.");
  setText("projectDescription", project.fullDescription || project.shortDescription || "Full project details will be added soon.");
  setText("projectType", project.type || "Project");
  setText("projectPurpose", project.purpose || "General");
  setText("projectPurposeText", project.purpose || "General");

  setImage("projectLogo", logo, `${project.name} Logo`);

  const statusEl = document.getElementById("projectStatus");
  if (statusEl) {
    statusEl.textContent = project.status || "Working";
    statusEl.className = `status-badge ${statusClass}`;
  }

  renderHeroActions(project);
  renderFeatureList(project.features, "projectFeatures", "feature-item", "✓", "Features will be added soon.");
  renderFeatureList(project.futureFeatures, "projectFutureFeatures", "future-feature-item", "↗", "Future updates will be announced soon.");
  renderHowToUse(project.howToUse);
  renderScreenshots(project);
  renderProjectLinks(project);
  renderProjectLinkStatus(project);
  renderSupportCta(project);
  renderProjectMeta(project);
  renderProjectTags(project.tags);
}

/**
 * Helper to update element text content securely
 */
function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value || "";
}

/**
 * Helper to update image elements securely
 */
function setImage(id, src, alt) {
  const image = document.getElementById(id);
  if (!image) return;

  image.src = src || SITE_CONFIG.defaultLogo;
  image.alt = alt || "Project image";
}

/**
 * Render hero primary and secondary action triggers
 */
function renderHeroActions(project) {
  const container = document.getElementById("projectHeroActions");
  if (!container) return;

  container.replaceChildren();

  const appendBtn = (href, label, className) => {
    const btn = document.createElement("a");
    btn.href = href;
    btn.className = `btn ${className}`;
    if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")) {
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
    }
    btn.textContent = label;
    container.appendChild(btn);
  };

  if (isValidLink(project.downloadLink)) {
    appendBtn(project.downloadLink, "Download Project", "btn-primary");
  } else if (isValidLink(project.liveLink)) {
    appendBtn(project.liveLink, "Visit Website", "btn-primary");
  } else if (isValidLink(project.chromeStoreLink)) {
    appendBtn(project.chromeStoreLink, "Open Chrome Store", "btn-primary");
  }

  if (isValidLink(project.contactLink)) {
    appendBtn(project.contactLink, "Contact Admin", "btn-secondary");
  } else if (isValidLink(SITE_CONFIG.whatsappContact)) {
    appendBtn(SITE_CONFIG.whatsappContact, "Contact Admin", "btn-secondary");
  }

  const browseBtn = document.createElement("a");
  browseBtn.href = "index.html#projects";
  browseBtn.className = "btn btn-secondary";
  browseBtn.textContent = "Browse Projects";
  container.appendChild(browseBtn);
}

/**
 * Render general features list cards
 */
function renderFeatureList(items = [], containerId, itemClass, icon, fallbackText) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.replaceChildren();

  if (!items || items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.classList.add("grid-col-all");

    const p = document.createElement("p");
    p.textContent = fallbackText;
    empty.appendChild(p);
    container.appendChild(empty);
    return;
  }

  items.forEach(item => {
    const div = document.createElement("div");
    div.className = itemClass;

    const iconSpan = document.createElement("span");
    iconSpan.textContent = icon;
    div.appendChild(iconSpan);

    const p = document.createElement("p");
    p.textContent = item;
    div.appendChild(p);

    container.appendChild(div);
  });
}

/**
 * Render auto-numbered ordered lists guide
 */
function renderHowToUse(steps = []) {
  const list = document.getElementById("projectHowToUse");
  if (!list) return;

  list.replaceChildren();

  if (!steps || steps.length === 0) {
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.textContent = "Usage instructions will be added soon.";
    li.appendChild(p);
    list.appendChild(li);
    return;
  }

  steps.forEach((step, index) => {
    const li = document.createElement("li");

    const numSpan = document.createElement("span");
    numSpan.className = "step-number";
    numSpan.textContent = String(index + 1);
    li.appendChild(numSpan);

    const p = document.createElement("p");
    p.textContent = step;
    li.appendChild(p);

    list.appendChild(li);
  });
}

/**
 * Render previews gallery using images fallback bounds
 */
function renderScreenshots(project) {
  const container = document.getElementById("projectScreenshots");
  if (!container) return;

  container.replaceChildren();

  const screenshots = project.screenshots && project.screenshots.length
    ? project.screenshots
    : [SITE_CONFIG.defaultScreenshot];

  screenshots.forEach((screenshot, index) => {
    const card = document.createElement("a");
    card.href = screenshot;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.className = "screenshot-card";

    const img = document.createElement("img");
    img.src = screenshot;
    img.alt = `${project.name} screenshot ${index + 1}`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.src = SITE_CONFIG.defaultScreenshot;
    });

    card.appendChild(img);
    container.appendChild(card);
  });
}

/**
 * Inject links action buttons conditionally
 */
function renderProjectLinks(project) {
  const container = document.getElementById("projectLinks");
  if (!container) return;

  container.replaceChildren();

  const availableButtons = PROJECT_LINK_DEFINITIONS.filter(link => {
    return isValidLink(project[link.key]);
  });

  if (availableButtons.length === 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "link-empty-message";

    const h3 = document.createElement("h3");
    h3.textContent = "Links Not Available Yet";
    emptyDiv.appendChild(h3);

    const p = document.createElement("p");
    p.textContent = "Links are not available yet. This project may still be in development.";
    emptyDiv.appendChild(p);

    container.appendChild(emptyDiv);
    return;
  }

  availableButtons.forEach(link => {
    const href = project[link.key];

    const btn = document.createElement("a");
    btn.href = href;
    btn.className = `btn ${link.className} project-full-link-btn`;
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
    btn.setAttribute("aria-label", `${link.label} for ${project.name}`);

    const iconSpan = document.createElement("span");
    iconSpan.textContent = getButtonIcon(link.key);
    btn.appendChild(iconSpan);

    btn.appendChild(document.createTextNode(` ${link.label}`));
    container.appendChild(btn);
  });
}

function renderProjectLinkStatus(project) {
  const container = document.getElementById("projectLinkStatus");
  if (!container) return;

  container.replaceChildren();

  const hasDownload = isValidLink(project.downloadLink);
  const hasWebsite = isValidLink(project.liveLink);
  const hasChromeStore = isValidLink(project.chromeStoreLink);

  const p = document.createElement("p");
  if (hasDownload || hasWebsite || hasChromeStore) {
    p.className = "available-note";
    p.textContent = "This project has an available public link. Use the buttons above to open it safely.";
  } else {
    p.className = "development-note";
    p.textContent = "This project does not have a public link yet. Check the status, future features, or contact the admin for updates.";
  }
  container.appendChild(p);
}

function renderSupportCta(project) {
  const container = document.getElementById("supportCtaButtons");
  if (!container) return;

  container.replaceChildren();

  const appendBtn = (href, label, className) => {
    const btn = document.createElement("a");
    btn.href = href;
    btn.className = `btn ${className}`;
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
    btn.textContent = label;
    container.appendChild(btn);
  };

  const contactLink = project.contactLink || SITE_CONFIG.whatsappContact;
  const youtubeLink = project.youtubeLink || SITE_CONFIG.youtubeChannel;
  const whatsappChannel = project.whatsappChannelLink || SITE_CONFIG.whatsappChannel;

  if (isValidLink(contactLink)) {
    appendBtn(contactLink, "Contact Admin", "btn-primary");
  }

  if (isValidLink(youtubeLink)) {
    appendBtn(youtubeLink, "Follow YouTube", "btn-secondary");
  }

  if (isValidLink(whatsappChannel)) {
    appendBtn(whatsappChannel, "WhatsApp Channel", "btn-secondary");
  }

  const backBtn = document.createElement("a");
  backBtn.href = "index.html#projects";
  backBtn.className = "btn btn-secondary";
  backBtn.textContent = "Back to All Projects";
  container.appendChild(backBtn);
}

/**
 * Load specifications card details
 */
function renderProjectMeta(project) {
  setText("metaProjectType", project.type || "Project");
  setText("metaProjectPurpose", project.purpose || "General");
  setText("metaProjectStatus", project.status || "Working");
  setText("metaProjectVersion", project.version || "Not available yet");
  setText("metaProjectUpdated", project.lastUpdated || "Coming soon");
  setText("metaProjectYear", project.createdYear || "2026");
}

/**
 * Compile metadata tag chips
 */
function renderProjectTags(tags = []) {
  const container = document.getElementById("projectTags");
  if (!container) return;

  container.replaceChildren();

  if (!tags || tags.length === 0) return;

  tags.forEach(tag => {
    const span = document.createElement("span");
    span.className = "tag-chip";
    span.textContent = tag;
    container.appendChild(span);
  });
}

/**
 * Filter and score other projects to output similar recommendations
 */
function renderRelatedProjects(currentProject) {
  const container = document.getElementById("relatedProjectsGrid");
  if (!container) return;

  container.replaceChildren();

  const currentTags = currentProject.tags || [];

  const related = PROJECTS
    .filter(project => project.id !== currentProject.id)
    .map(project => {
      let score = 0;

      if (project.purpose === currentProject.purpose) score += 3;
      if (project.type === currentProject.type) score += 2;

      const sharedTags = (project.tags || []).filter(tag => currentTags.includes(tag));
      score += sharedTags.length;

      return { project, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(item => item.project);

  if (related.length === 0) {
    renderEmptyState(container, "Related projects will appear here soon.");
    return;
  }

  related.forEach(project => {
    container.appendChild(createProjectCard(project));
  });
}

/**
 * Render not found section in place of main layout
 */
function renderProjectNotFound() {
  const main = document.querySelector("main");
  if (!main) return;

  main.replaceChildren();

  const section = document.createElement("section");
  section.className = "not-found-section";

  const container = document.createElement("div");
  container.className = "container";

  const card = document.createElement("div");
  card.className = "not-found-card";

  const iconSpan = document.createElement("span");
  iconSpan.className = "not-found-icon";
  iconSpan.textContent = "?";
  card.appendChild(iconSpan);

  const h1 = document.createElement("h1");
  h1.textContent = "Project Not Found";
  card.appendChild(h1);

  const p = document.createElement("p");
  p.textContent = "The project you are looking for does not exist or may have been moved.";
  card.appendChild(p);

  const btn = document.createElement("a");
  btn.href = "index.html#projects";
  btn.className = "btn btn-primary";
  btn.textContent = "Back to Projects";
  card.appendChild(btn);

  container.appendChild(card);
  section.appendChild(container);
  main.appendChild(section);
}

/**
 * Dynamically assign head titles and description tags
 */
function updateProjectPageMeta(project) {
  document.title = `${project.name} | Quantum Mentor-Lab`;

  let metaDescription = document.querySelector('meta[name="description"]');

  if (!metaDescription) {
    metaDescription = document.createElement("meta");
    metaDescription.setAttribute("name", "description");
    document.head.appendChild(metaDescription);
  }

  metaDescription.setAttribute(
    "content",
    project.shortDescription || project.fullDescription || "Explore this project on Quantum Mentor-Lab."
  );
}


