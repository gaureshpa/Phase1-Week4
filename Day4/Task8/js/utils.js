export function initScrollReveal() {
    const elements = document.querySelectorAll(
        ".club-card, .testimonial-card"
    );

    if (!elements.length) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    elements.forEach((element) => observer.observe(element));
}


export function initBackToTop() {
    const button = document.getElementById("back-to-top");

    if (!button) {
        return;
    }

    const toggleButton = () => {
        button.style.display = window.scrollY > 300 ? "flex" : "none";
    };

    window.addEventListener("scroll", toggleButton);

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    toggleButton();
}


export class FormValidator {
    constructor(form) {
        this.form = form;

        form.addEventListener("submit", (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();

        this.form.querySelectorAll(".error").forEach((el) => el.remove());

        const name = this.form.querySelector("#name");
        const email = this.form.querySelector("#email");
        const subject = this.form.querySelector("#subject");
        const department = this.form.querySelector("#department");
        const message = this.form.querySelector("#message");

        let valid = true;

        const showError = (field, text) => {
            const span = document.createElement("span");
            span.className = "error";
            span.textContent = text;
            field.parentElement.appendChild(span);
            valid = false;
        };

        if (name.value.trim().length < 2)
            showError(name, "Name must be at least 2 characters.");

        if (!email.value.trim())
            showError(email, "Email is required.");
        else if (!/^\S+@\S+\.\S+$/.test(email.value))
            showError(email, "Enter a valid email.");

        if (!subject.value.trim())
            showError(subject, "Subject is required.");

        if (!department.value)
            showError(department, "Please select a department.");

        if (message.value.trim().length < 20)
            showError(message, "Message must be at least 20 characters.");

        if (!valid) return;

        const button = this.form.querySelector(".submit-btn");

        button.disabled = true;
        button.textContent = "Sending...";

        setTimeout(() => {
            this.form.reset();

            button.disabled = false;
            button.textContent = "Send Message";

            const toast = document.getElementById("success-toast");
            toast.classList.add("show");

            setTimeout(() => toast.remove(), 3000);
        }, 1500);
    }
}

export async function fetchJSON(url) {
    const response = await fetch(url);

    if(!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 2000))

    return await response.json();
}

export function getServiceCategory(userId) {
    const categories = ["Tickets", "Membership", "Stadium", "Academy", "Fan Experience"];
    return categories[(userId - 1)% categories.length];
}

export function initServices() {
    const grid = document.querySelector("#services-grid");
    const loading = document.querySelector("#services-loading");
    const error = document.querySelector("#services-error");
    const retry = document.querySelector("#services-retry");
    const empty = document.querySelector("#services-empty");
    const search = document.querySelector("#service-search");
    const category = document.querySelector("#service-category");

    if(!grid) return;

    let services = [];

    function render() {
        const searchTerm = search.value.toLowerCase().trim();
        const selectedCategory = category.value;

        const filtered = services.filter((service) => {
            const matchesSearch = service.title.toLowerCase().includes(searchTerm) || service.body.toLowerCase().includes(searchTerm);

            const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });

        grid.innerHTML = "";
        filtered.forEach((service) => {
            const card = document.createElement("article");
            card.className = "service-card";

            card.innerHTML = `<span class="service-category">${service.category}</span>
            <h3>${service.title}</h3>
            <p>${service.body}</p>`;
            grid.appendChild(card);
        });

        empty.hidden = filtered.length !== 0;
    }

    async function loadServices() {
        loading.hidden = false;
        grid.hidden = true;
        error.hidden = true;

        try {
            const posts = await fetchJSON("https://jsonplaceholder.typicode.com/posts");
            const selectedPosts = posts.filter((post) => post.id % 10 === 1);
            services = selectedPosts.map((post) => ({...post, category: getServiceCategory(post.userId)}));
            
            render();
            loading.hidden = true;
            grid.hidden = false;
        }
        catch (err) {
            console.error(err);
            loading.hidden = true;
            error.hidden = false;
        }
    }

    search.addEventListener("input", render);
    category.addEventListener("change", render);
    retry.addEventListener("click", loadServices);

    loadServices();
}

export function initTeam() {
    const grid = document.querySelector("#team-grid");
    const loading = document.querySelector("#team-loading");
    const error = document.querySelector("#team-error");
    const retry = document.querySelector("#team-retry");
    const filters = document.querySelectorAll("[data-department]");

    if(!grid) return;

    let team = [];
    let currentDept = "all";
    const depts = ["coaching", "players", "medical", "management"];

    function getDepartment(id) {
        return depts[(id-1)%depts.length];
    }

    function renderTeam() {
        const filteredTeam = team.filter((member) => {
            return(currentDept === "all" || member.department === currentDept);
        });
        
        grid.innerHTML = "";

        filteredTeam.forEach((member) => {
            const card = document.createElement("article");
            card.className = `team-card ${member.department}`;
            card.innerHTML = `<div class="team-card-placeholder">${member.department}</div>
            <h3>${member.name}</h3>
            <span>${member.company.name}</span>`;

            grid.appendChild(card);
        });
    }

    async function loadTeam() {
        loading.hidden = false;
        grid.hidden = true;
        error.hidden = true;

        try {
            const users = await fetchJSON("https://jsonplaceholder.typicode.com/users");
        
            team = users.map((user) => ({...user,  department: getDepartment(user.id)}));
            renderTeam();
            loading.hidden = true;
            grid.hidden = false;
        }
        catch (err) {
            console.error(err);
            loading.hidden= true;
            error.hidden = false;
        }
    }

    filters.forEach((filter) => {
        filter.addEventListener("click", () => {
            currentDept = filter.dataset.department;
            renderTeam();
        });
    });
    retry.addEventListener("click", loadTeam);
    loadTeam();
}

export function initLatestPosts() {
    const container = document.getElementById("latest-posts");
    const loading = document.getElementById("latest-loading");

    if(!container) return;

    async function loadPosts() {
        loading.hidden = false;
        container.hidden = true;

        try {
            const posts = await fetchJSON("https://jsonplaceholder.typicode.com/posts");
            const latestPosts = posts.slice(-3).reverse();

            container.innerHTML="";

            latestPosts.forEach((post) => {
                const card = document.createElement("div");
                card.className = "club-card visible";
                card.innerHTML = `<div class="card-content">
                <h3>${post.title}</h3>
                <p class="card-text">${post.body}
                </div>`;

                container.appendChild(card);
            });

            loading.hidden = true;
            container.hidden = false;
        }
        catch (err) {
            console.error(err);
            loading.hidden = true;
        }
    }

    loadPosts();
}

