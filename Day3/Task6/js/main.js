import { initNav } from "./components/nav.js";
import { initAccordion } from "./components/accordion.js";
import { FormValidator } from "./components/formValidator.js";

document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initAccordion();
});

const form = document.querySelector(".contact-form");

if (form) {
    new FormValidator(form);
}