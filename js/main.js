"use strict";

// Copy the published Google Forms response URL and the three entry IDs here.
const waitlistConfig = {
  endpoint: "https://docs.google.com/forms/d/e/1FAIpQLSfYu8eQcgyrWoraso2ZKDqt9-DiPtkjx87ZCAAgaGbg7o1-Xg/formResponse",
  fields: {
    email: "entry.37297200",
    platform: "entry.680037388",
    device: "entry.904290392",
    "weekly-volume": "entry.2019883038",
    challenge: "entry.1015653101",
    "purchase-intent": "entry.1919570788",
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
  waitlist.addEventListener("formdata", ({ formData }) => {
    const field = waitlistConfig.fields["purchase-intent"];
    if (formData.get(field) === "") formData.delete(field);
  });
  waitlist.querySelector("fieldset").disabled = false;
} else {
  document.querySelector("#waitlist-status").textContent = "The signup form is currently unavailable.";
  waitlist.addEventListener("submit", (event) => event.preventDefault());
}

document.querySelector("#year").textContent = new Date().getFullYear();
