export function initLazyImages() {
    const lazyImages = document.querySelectorAll(".lazy-image");

    if(!lazyImages.length) {
        return;
    }

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(!entry.isIntersecting) {
                return;
            }

            const image = entry.target;
            const imageSource = image.dataset.src;

            if(imageSource) {
                image.src = imageSource;
                image.removeAttribute("data-src");
                observer.unobserve(image);
            }
        });
    }, {
        rootMargin: "200px"
    });

    lazyImages.forEach(image => {
        imageObserver.observe(image);
    });
}

// Sticky Section Header

export function initStickySectionHeader() {
    const stickyHeader = document.querySelector("#scroll-section-header");
    const sections = document.querySelectorAll(".observer-section");

    if(!stickyHeader || !sections.length) {
        return;
    }

    const sentinels = document.querySelectorAll(".section-sentinel");
    let lastScrollY = window.scrollY;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const section = entry.target;

            if(!entry.isIntersecting) {
                section.classList.add("above-viewport");
            }
            else {
                section.classList.remove("above-viewport");
            }
        });
    }, {
        rootMargin: "-80px 0px 0px 0px",
        threshold: 0
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    function updateStickyHeader() {
        let activeSection = null;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();

            if(rect.top<=80) {
                activeSection = section;
            }
        });

        if(!activeSection) {
            stickyHeader.classList.remove("visible");
            return;
        }
        stickyHeader.textContent = activeSection.dataset.sectionTitle;
        stickyHeader.classList.add("visible");
    }

    window.addEventListener("scroll", updateStickyHeader);
    updateStickyHeader();
}

// Stats CountUp

export function initCountUp() {
    const statsSection = document.querySelector("#stats");
    const statNumbers = document.querySelectorAll(".stat-number");

    if(!statsSection || !statNumbers.length) {
        return;
    }

    function animateCount(element) {
        const target = Number(element.dataset.target);
        const duration = 2000;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed/duration, 1);
            const current = Math.floor(target * progress);

            element.textContent = current.toLocaleString();

            if(progress < 1) {
                requestAnimationFrame(update);
            }
            else {
                element.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(!entry.isIntersecting){
                return;
            }
            statNumbers.forEach(number => {
                animateCount(number);
            });
            observer.unobserve(statsSection);
        });
    }, {
        threshold: 0.3
    });
    statsObserver.observe(statsSection);
}