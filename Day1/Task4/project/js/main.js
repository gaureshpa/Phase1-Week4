import { initDarkMode } from "./components/darkMode.js";
import { initLightbox } from "./components/lightbox.js";
import { initBlogScroll } from "./components/blog.js";
import { initNav } from "./components/nav.js";
import { initAccordion } from "./components/accordion.js";
import { initScrollReveal, initBackToTop, FormValidator, initServices, initTeam, initLatestPosts } from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
    initDarkMode();
    initLightbox();
    initBlogScroll();
    initNav();
    initAccordion();
    initScrollReveal();
    initBackToTop();
    initServices();
    initTeam();
    initLatestPosts();
});

const form = document.querySelector(".contact-form");

if (form) {
    new FormValidator(form);
}