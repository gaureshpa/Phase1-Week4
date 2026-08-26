import { initNav } from "../js/components/nav.js";

describe("Mobile navigation", () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <button
                class="hamburger-btn"
                aria-expanded="false">
                Menu
            </button>

            <div class="overlay"></div>

            <aside class="sidebar" id="mobile-drawer">
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Services</a>
            </aside>
        `;

        initNav();
    });

    test("opens drawer when hamburger icon is clicked", () => {
        const hamburger = document.querySelector(".hamburger-btn");
        const drawer = document.querySelector(".sidebar");

        hamburger.click();

        expect(drawer.classList.contains("open")).toBe(true);
        expect(hamburger.getAttribute("aria-expanded")).toBe("true");
    });

    test("moves focus into drawer when opened", () => {
        const hamburger = document.querySelector(".hamburger-btn");
        const firstLink = document.querySelector(".sidebar a");

        hamburger.click();

        expect(document.activeElement).toBe(firstLink);
    });

    test("traps focus from last element to first", () => {
        const hamburger = document.querySelector(".hamburger-btn");
        const firstLink = document.querySelector(".sidebar a");

        hamburger.click();

        expect(document.activeElement).toBe(firstLink);
    });

    test("traps focus from last element to first", () => {
        const hamburger = document.querySelector(".hamburger-btn");
        const drawer = document.querySelector(".sidebar");
        const links = drawer.querySelectorAll("a");
        const first = links[0];
        const last = links[links.length - 1];

        hamburger.click();

        last.focus();
        const event = new KeyboardEvent("keydown", {
            key: "Tab",
            bubbles: true
        });

        document.dispatchEvent(event);
        expect(document.activeElement).toBe(first);
    });

    test("traps focus from first to last with Shift and Tab", () => {
        const hamburger = document.querySelector(".hamburger-btn");
        const drawer = document.querySelector(".sidebar");
        const links = drawer.querySelectorAll("a");
        const first = links[0];
        const last = links[links.length - 1];

        hamburger.click();
        first.focus();

        const event = new KeyboardEvent("keydown", {
            key: "Tab",
            shiftKey: true,
            bubble: true
        });

        document.dispatchEvent(event);
        expect(document.activeElement).toBe(last);
    });
});
