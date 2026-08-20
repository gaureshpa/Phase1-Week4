export function initBlogScroll() {
    const blogPage = document.querySelector(".blog-page");
    const progressBar = document.getElementById("progress-bar");

    if (!blogPage || !progressBar) return;

    function updateProgress() {
        const scrollTop = window.scrollY;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const progress = height > 0 ? (scrollTop / height) * 100 : 0;

        progressBar.style.width = `${progress}%`;
    }

    window.addEventListener("scroll", updateProgress);
    updateProgress();
}
