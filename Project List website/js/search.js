/* =========================================================
   search.js — Live Search Controller
   Quantum Mentor-Lab
   ========================================================= */

'use strict';

let currentSearchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
  initializeProjectSearch();
  initializeSearchSuggestions();
});

/**
 * Hook up input listeners and clear button actions
 */
function initializeProjectSearch() {
  const searchInput = document.getElementById("projectSearch");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  if (!searchInput) return;

  const debouncedSearch = debounce(handleSearchInput, 150);
  searchInput.addEventListener("input", debouncedSearch);

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", clearSearch);
  }

  // Initial stats print
  updateSearchResultInfo(PROJECTS.length, "");
}

/**
 * Debounce wrapper to mitigate redundant filters on fast typing
 */
function debounce(callback, delay = 200) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

/**
 * Handle live typing actions
 */
function handleSearchInput(event) {
  const query = event.target.value.trim();
  currentSearchQuery = query;

  toggleClearSearchButton(query);

  if (typeof applySearchAndFilter === "function") {
    applySearchAndFilter();
    return;
  }

  const filteredProjects = searchProjects(query);
  renderAllProjects(filteredProjects);
  updateSearchResultInfo(filteredProjects.length, query);
}

/**
 * Filter projects array based on normalized query string
 */
function searchProjects(query) {
  if (!query) {
    return PROJECTS;
  }

  const normalizedQuery = normalizeSearchText(query);

  return PROJECTS.filter(project => {
    const searchableText = createSearchableText(project);
    return searchableText.includes(normalizedQuery);
  });
}

/**
 * Standardize text for robust comparison
 */
function normalizeSearchText(text = "") {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Construct aggregate search string from project properties
 */
function createSearchableText(project) {
  const searchableParts = [
    project.name,
    project.type,
    project.purpose,
    project.status,
    project.shortDescription,
    project.fullDescription,
    ...(project.tags || []),
    ...(project.features || []),
    ...(project.futureFeatures || []),
    ...(project.howToUse || [])
  ];

  return normalizeSearchText(searchableParts.join(" "));
}

/**
 * Update displaying result message text using secure textContent
 */
function updateSearchResultInfo(count, query) {
  const info = document.getElementById("searchResultInfo");

  if (!info) return;

  if (!query) {
    info.textContent = `Showing all ${PROJECTS.length} projects.`;
    return;
  }

  if (count === 0) {
    info.textContent = `No projects found for “${query}”.`;
    return;
  }

  info.textContent = `Showing ${count} result${count === 1 ? "" : "s"} for “${query}”.`;
}

/**
 * Show or hide clear trigger
 */
function toggleClearSearchButton(query) {
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  if (!clearSearchBtn) return;

  clearSearchBtn.hidden = !query;
}

/**
 * Clear search state and re-render everything
 */
function clearSearch() {
  const searchInput = document.getElementById("projectSearch");

  if (!searchInput) return;

  searchInput.value = "";
  currentSearchQuery = "";

  toggleClearSearchButton("");

  if (typeof applySearchAndFilter === "function") {
    applySearchAndFilter();
  } else {
    renderAllProjects(PROJECTS);
    updateSearchResultInfo(PROJECTS.length, "");
  }

  searchInput.focus();
}

/**
 * Support suggested chips under search bar
 */
function initializeSearchSuggestions() {
  const suggestions = document.querySelectorAll(".search-suggestion");
  const searchInput = document.getElementById("projectSearch");

  if (!suggestions.length || !searchInput) return;

  suggestions.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.search || "";
      searchInput.value = value;
      currentSearchQuery = value;

      toggleClearSearchButton(value);

      if (typeof applySearchAndFilter === "function") {
        applySearchAndFilter();
      } else {
        const filteredProjects = searchProjects(value);
        renderAllProjects(filteredProjects);
        updateSearchResultInfo(filteredProjects.length, value);
      }

      searchInput.focus();
    });
  });
}
