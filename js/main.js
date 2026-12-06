"use strict";

// Copy the published Google Forms response URL and the three entry IDs here.
const waitlistConfig = {
  endpoint: "https://docs.google.com/forms/d/e/1FAIpQLSfYu8eQcgyrWoraso2ZKDqt9-DiPtkjx87ZCAAgaGbg7o1-Xg/formResponse",
  fields: {
    email: "entry.37297200",
    platform: "entry.680037388",
    challenge: "entry.1015653101",
  },
};

const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const mobileLayout = window.matchMedia("(max-width: 720px)");

function syncHeaderHeight() {
  document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
}

function syncHeaderShadow() {
  header.classList.toggle("is-scrolled", window.scrollY > 0);
}

function setMenuOpen(open) {
  menu.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobileLayout.matches && !open;
  syncHeaderHeight();
}

function syncNavigation() {
  menu.hidden = !mobileLayout.matches;
  setMenuOpen(false);
}

menu.addEventListener("click", () => setMenuOpen(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!mobileLayout.matches || !link) return;

  setMenuOpen(false);
  const section = document.querySelector(link.hash);
  section.setAttribute("tabindex", "-1");
  section.focus({ preventScroll: true });
});
header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menu.focus();
  }
});
mobileLayout.addEventListener("change", syncNavigation);
syncNavigation();
new ResizeObserver(syncHeaderHeight).observe(header);
window.addEventListener("scroll", syncHeaderShadow, { passive: true });
syncHeaderShadow();

const tabList = document.querySelector(".workflow-tabs");
const tabs = Array.from(tabList.querySelectorAll("button"));
const panels = tabs.map((tab) => document.getElementById(tab.dataset.panel));

function selectTab(index) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
}

tabList.setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  tab.addEventListener("click", () => selectTab(index));
  tab.addEventListener("keydown", (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = destinations[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    selectTab(next);
    tabs[next].focus();
  });
});
selectTab(0);
tabList.hidden = false;

const lightbox = document.querySelector(".lightbox");

if (typeof lightbox.showModal === "function") {
  const enlarged = lightbox.querySelector("img");
  const viewport = lightbox.querySelector(".lightbox-content");
  const title = document.querySelector("#lightbox-title");
  let opener;

  function showScreenshot(panel, trigger) {
    const screenshot = panel.querySelector("img");
    opener = trigger;
    title.textContent = `Concept mockup · ${panel.querySelector("h3").textContent}`;
    enlarged.alt = screenshot.alt;
    enlarged.src = screenshot.src;
    lightbox.showModal();
    viewport.scrollTo(0, 0);
  }

  panels.forEach((panel) => {
    const zoom = panel.querySelector(".zoom");
    const mockup = panel.querySelector(".mockup-link");
    zoom.hidden = false;
    zoom.addEventListener("click", () => showScreenshot(panel, zoom));
    mockup.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showScreenshot(panel, mockup);
    });
  });
  lightbox.addEventListener("close", () => opener.focus());
}

const waitlist = document.querySelector(".signup");
const fieldIds = Object.values(waitlistConfig.fields);
const googleFormsEndpoint = /^https:\/\/docs\.google\.com\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[\w-]+\/formResponse$/;
const waitlistConnected =
  googleFormsEndpoint.test(waitlistConfig.endpoint) &&
  fieldIds.every((field) => /^entry\.\d+$/.test(field)) &&
  new Set(fieldIds).size === fieldIds.length;

if (waitlistConnected) {
  waitlist.action = waitlistConfig.endpoint;
  waitlist.method = "post";
  Object.entries(waitlistConfig.fields).forEach(([id, name]) => {
    document.getElementById(id).name = name;
  });
  waitlist.querySelector("fieldset").disabled = false;
} else {
  document.querySelector("#waitlist-status").textContent = "The signup form is currently unavailable.";
  waitlist.addEventListener("submit", (event) => event.preventDefault());
}

document.querySelector("#year").textContent = new Date().getFullYear();
