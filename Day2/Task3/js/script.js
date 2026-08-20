const app = document.getElementById("app");
const breadcrumb = document.getElementById("breadcrumb");
const navLinks = document.querySelectorAll("#nav a");

function navigate(path) {
    history.pushState({}, "", path);
    router();
}

window.addEventListener("popstate", router);

// Pages

const pages = {
    "/":  
    `<h2>Home</h2>
    <p>Welcome to Tea By The Ocean</p>`,

    "/menu":
    `<h2>Menu</h2>
    <p>Explore our menu</p>`,

    "/about":
    `<h2>About</h2>
    <p>Learn about our story</p>`,

    "/contact":
    `<h2>Contact</h2>
    <p>Reach out to us</p>`,
}

function router() {
    const path = window.location.pathname;

    app.innerHTML = pages[path] || `<h2>404 Page Not Found</h2>`;
    updateActiveNav(path);
    updateBreadCrumb(path);

    const params = new URLSearchParams(window.location.search);
    console.log("URL Parameters: ", params);
}

function updateActiveNav(currentPath) {
    navLinks.forEach(link => {
        const linkPath = link.getAttribute("href");

        link.classList.toggle("active", linkPath === currentPath);
    });
}

function updateBreadCrumb(path) {
    const parts = path.split("/").filter(Boolean);

    let html = `<a href="/" data-route>Home</a>`;
    let currentPath = "";

    path.forEach(part => {
        currentPath += `/${part}`;

        const name = part.charAt(0).toUpperCase() + part.slice(1);
        html += ` / <a href="${currentPath}" data-route>${name}</a>`;
    });

    breadcrumb.innerHTML = html;
}

document.addEventListener("click", function(event) {
    const link = event.target.closest("a[data-route]");

    if(!link) return;

    event.preventDefault();
    navigate(link.getAttribute("href"));
});

if(window.location.pathname !== "/") {
    history.replaceState({}, "", "/");
}

router();