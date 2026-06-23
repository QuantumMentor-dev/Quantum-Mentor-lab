/* =========================================================
   contact.js — Contact Page Link Controller
   Quantum Mentor-Lab
   ========================================================= */

'use strict';

document.addEventListener("DOMContentLoaded", () => {
  renderContactLinks();
});

function renderContactLinks() {
  setContactLink("contactWhatsapp", SITE_CONFIG.whatsappContact);
  setContactLink("contactYoutube", SITE_CONFIG.youtubeChannel);
  setContactLink("contactWhatsappChannel", SITE_CONFIG.whatsappChannel);

  const emailCard = document.getElementById("contactEmail");
  if (emailCard && SITE_CONFIG.email) {
    emailCard.href = `mailto:${SITE_CONFIG.email}`;
    emailCard.classList.remove("hidden");
  }
}

function setContactLink(id, url) {
  const element = document.getElementById(id);

  if (!element || !url) return;

  element.href = url;
  element.classList.remove("hidden");
}
