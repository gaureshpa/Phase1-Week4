const blogFeed = document.getElementById("blog-feed");
const addArticle = document.getElementById("article-btn");
const articleTitle = document.getElementById("articleTitle");
const articleContent = document.getElementById("articleContent");
const mutationLog = document.getElementById("dom-log");

const chartContainer = document.getElementById("chart-container");
const canvas = document.getElementById("myChart");
const ctx = canvas.getContext("2d");

const media768 = window.matchMedia("(min-width: 768px)");
const media1024 = window.matchMedia("(min-width: 1024px)");

addArticle.addEventListener("click", () => {
    const article = document.createElement("article");

    article.innerHTML = `
    <h1>${articleTitle.value}</h1>
    <p>${articleContent.value}</p>`;

    article.className = "blog-article";
    blogFeed.appendChild(article);

})

const articleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add("visible");
            articleObserver.unobserve(entry.target)
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(".blog-article").forEach(article => {
    articleObserver.observe(article);
});


const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if(node.nodeType === Node.ELEMENT_NODE) {
                if(node.matches(".blog-article")) {
                    articleObserver.observe(node);
                }
            }
        });
    });
});

mutationObserver.observe(blogFeed, {
    childList: true
});


function logChange(message) {
    const entry = document.createElement("div");
    entry.textContent = message;
    mutationLog.appendChild(entry);
}

const domObserver = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if(node.nodeType === Node.ELEMENT_NODE) {
                if(node.closest("#dom-log")) return;
                logChange("Attribute Added");
            }
        });

        mutation.removedNodes.forEach(node => {
            if(node.nodeType === Node.ELEMENT_NODE) {
                logChange("Attribute Removed");
            }
        });

        if(mutation.type === "attributes") {
            if(mutation.target.closest("#dom-log")) return;
            logChange("Attribute changed");
        }
    });
});

domObserver.observe(document.body, {
    childList: true,
    attributes: true,
    subtree: true
});

function drawChart() {
    const width = chartContainer.clientWidth;
    const height = chartContainer.clientHeight;

    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    const bars = [80, 140, 110, 190, 150];
    const barWidth = width / 10;

    bars.forEach((value, index) => {
        const x = index * (barWidth + 10) +10;
        const y = height - value;

        ctx.fillStyle = "steelblue";
        ctx.fillRect(x, y, barWidth, value);
    });

    ctx.fillStyle = "black";
    ctx.font = "16px Arial";
    ctx.fillText(`Chart width: ${width}px`, 10, 25);
}

const resizeObserver = new ResizeObserver(() => {
    drawChart();
});

resizeObserver.observe(chartContainer);

drawChart();


media768.addEventListener("change", (event) => {
    console.log("768px crossed", event.matches);
});

media1024.addEventListener("change", (event) => {
    console.log("1024px crossed: ", event.matches);
});
