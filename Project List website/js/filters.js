/* =========================================================
   filters.js — Projects Category Filter Controller
   Quantum Mentor-Lab
   ========================================================= */

'use strict';

let currentActiveFilter = "all";

document.addEventListener("DOMContentLoaded", () => {
  initializeProjectFilters();
  initializeResetAllButton();
  renderFilterCounts();
});

/**
 * Hook click listeners on filter category buttons
 */
function initializeProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!filterButtons.length) return;

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter || "all";

      currentActiveFilter = selectedFilter;

      updateActiveFilterButton(selectedFilter);
      updateActiveFilterText(selectedFilter);
      applySearchAndFilter();
    });
  });

  updateActiveFilterText(currentActiveFilter);
}

/**
 * Style the active filter button and configure accessibility ARIA states
 */
function updateActiveFilterButton(selectedFilter) {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach(button => {
    const isActive = button.dataset.filter === selectedFilter;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

/**
 * Update active filter visual label
 */
function updateActiveFilterText(filter) {
  const activeFilterText = document.getElementById("activeFilterText");

  if (!activeFilterText) return;

  activeFilterText.textContent = getFilterLabel(filter);
}

/**
 * Check if project matches selected category rules
 */
function doesProjectMatchFilter(project, filter) {
  if (!project || filter === "all") return true;

  const type = normalizeFilterText(project.type);
  const purpose = normalizeFilterText(project.purpose);
  const status = normalizeFilterText(project.status);
  const tags = (project.tags || []).map(normalizeFilterText);

  switch (filter) {
    case "apps":
      return type.includes("desktop app") || type.includes("app");

    case "extensions":
      return type.includes("extension");

    case "websites":
      return type.includes("website");

    case "wordpress":
      return type.includes("wordpress");

    case "ai-tools":
      return purpose.includes("ai") || type.includes("ai") || tags.includes("ai") || tags.includes("ai assistant") || tags.includes("ai search");

    case "email-marketing":
      return purpose.includes("email") || tags.includes("email marketing") || tags.includes("email cleaner") || tags.includes("emails");

    case "seo-tools":
      return purpose.includes("seo") || tags.includes("seo") || tags.includes("seo tool");

    case "productivity":
      return purpose.includes("productivity") || tags.includes("productivity") || tags.includes("website blocker");

    case "download-tools":
      return purpose.includes("download") || tags.includes("download tool") || tags.includes("downloader");

    case "student-tools":
      return purpose.includes("student") || tags.includes("student tool") || tags.includes("student helper");

    case "templates":
      return type.includes("template") || purpose.includes("template") || tags.includes("template") || tags.includes("excel template");

    case "books":
      return type.includes("book") || purpose.includes("knowledge") || tags.includes("book") || tags.includes("knowledge resource");

    case "completed":
      return status === "completed";

    case "working":
      return status === "working";

    case "updating":
      return status === "updating";

    case "future":
      return status === "will be working";

    default:
      return true;
  }
}

/**
 * Text normalizer helper
 */
function normalizeFilterText(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Combine search text filters and active category selections
 */
function applySearchAndFilter() {
  const searchInput = document.getElementById("projectSearch");
  const query = searchInput ? searchInput.value.trim() : "";

  let filteredProjects = PROJECTS;

  // 1. Filter by search input query if active
  if (query && typeof searchProjects === "function") {
    filteredProjects = searchProjects(query);
  }

  // 2. Filter by category button selection
  filteredProjects = filteredProjects.filter(project => {
    return doesProjectMatchFilter(project, currentActiveFilter);
  });

  // 3. Render matching projects
  renderAllProjects(filteredProjects);

  // 4. Update stats count text summary
  updateCombinedResultInfo(filteredProjects.length, query, currentActiveFilter);
}

/**
 * Render dynamic count bubble text inside filters
 */
function updateCombinedResultInfo(count, query, filter) {
  const info = document.getElementById("searchResultInfo");

  if (!info) return;

  const filterLabel = getFilterLabel(filter);

  if (!query && filter === "all") {
    info.textContent = `Showing all ${PROJECTS.length} projects.`;
    return;
  }

  if (!query && filter !== "all") {
    info.textContent = `Showing ${count} project${count === 1 ? "" : "s"} in ${filterLabel}.`;
    return;
  }

  if (query && filter === "all") {
    info.textContent = count === 0
      ? `No projects found for “${query}”.`
      : `Showing ${count} result${count === 1 ? "" : "s"} for “${query}”.`;
    return;
  }

  info.textContent = count === 0
    ? `No projects found for “${query}” in ${filterLabel}.`
    : `Showing ${count} result${count === 1 ? "" : "s"} for “${query}” in ${filterLabel}.`;
}

/**
 * Human-readable mapping label helper
 */
function getFilterLabel(filter) {
  const labels = {
    all: "All Projects",
    apps: "Apps",
    extensions: "Extensions",
    websites: "Websites",
    wordpress: "WordPress",
    "ai-tools": "AI Tools",
    "email-marketing": "Email Marketing",
    "seo-tools": "SEO Tools",
    productivity: "Productivity",
    "download-tools": "Download Tools",
    "student-tools": "Student Tools",
    templates: "Templates",
    books: "Books",
    completed: "Completed Projects",
    working: "Working Projects",
    updating: "Updating Projects",
    future: "Future Projects"
  };

  return labels[filter] || "All Projects";
}

/**
 * Calculate total projects matching a filter category
 */
function getFilterCount(filter) {
  if (filter === "all") return PROJECTS.length;

  return PROJECTS.filter(project => doesProjectMatchFilter(project, filter)).length;
}

/**
 * Render project count metrics inside buttons
 */
function renderFilterCounts() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach(button => {
    const filter = button.dataset.filter;
    const label = getFilterLabel(filter);
    const count = getFilterCount(filter);

    button.replaceChildren(document.createTextNode(label + " "));
    const countSpan = document.createElement("span");
    countSpan.className = "filter-count";
    countSpan.textContent = String(count);
    button.appendChild(countSpan);
  });
}

/**
 * Hook click listener on reset all button
 */
function initializeResetAllButton() {
  const resetAllBtn = document.getElementById("resetAllBtn");
  const searchInput = document.getElementById("projectSearch");

  if (!resetAllBtn) return;

  resetAllBtn.addEventListener("click", () => {
    currentActiveFilter = "all";

    if (searchInput) {
      searchInput.value = "";
    }

    if (typeof currentSearchQuery !== "undefined") {
      currentSearchQuery = "";
    }

    updateActiveFilterButton("all");
    updateActiveFilterText("all");
    
    // Toggle clear search button visibility
    if (typeof toggleClearSearchButton === "function") {
      toggleClearSearchButton("");
    }

    renderAllProjects(PROJECTS);
    updateCombinedResultInfo(PROJECTS.length, "", "all");
  });
}
