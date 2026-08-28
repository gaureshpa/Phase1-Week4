export function initDarkMode() {
    const html = document.documentElement;
    const toggleButton = document.querySelector(".toggle-button");

    if (!toggleButton) {
        console.warn("Dark mode toggle button not found.");
        return;
    }

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        html.setAttribute("data-theme", "dark");
    } else {
        html.removeAttribute("data-theme");
    }

    updateButton();

    toggleButton.addEventListener("click", () => {
        const isDark = html.getAttribute("data-theme") === "dark";

        if (isDark) {
            html.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
        } else {
            html.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }

        updateButton();
    });

    function updateButton() {
        const isDark = html.getAttribute("data-theme") === "dark";

        toggleButton.setAttribute("aria-pressed", String(isDark));
    }
}
