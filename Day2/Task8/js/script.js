// requestAnimationFrame
const countDisplay = document.getElementById("countDisplay");
const startCountButton = document.getElementById("startCount");

function easeOut(t) {
    return 1 - Math.pow(1-t, 3);
}

function countUp() {
    const startTime = performance.now();
    const duration = 3000;
    const startValue = 0;
    const endValue = 100;

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        let progress = elapsed / duration;

        if(progress > 1) {
            progress = 1;
        }

        const easedProgress = easeOut(progress);
        const currentValue = startValue + (endValue - startValue) * easedProgress;

        countDisplay.textContent = Math.round(currentValue);
        if(progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

startCountButton.addEventListener("click", countUp);


// Upload progress

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const startUploadButton = document.getElementById("startUpload");

let targetProgress = 0;
let displayedProgress = 0;

function fakeUpload() {
    targetProgress += 10;

    if(targetProgress < 100) {
        setTimeout(fakeUpload, 300);
    }
}

function animateUpload() {
    displayedProgress += (targetProgress - displayedProgress) * 0.1;

    if(Math.abs(targetProgress - displayedProgress) < 0.1) {
        displayedProgress = targetProgress;
    }

    progressBar.style.width = displayedProgress + "%";
    progressText.textContent = Math.round(displayedProgress) + "%";

    if(displayedProgress < 100) {
        requestAnimationFrame(animateUpload);
    }

    else {
        startUploadButton.disabled = false;
    }

}

function startUpload() {
    targetProgress = 0;
    displayedProgress = 0;
    
    progressBar.style.width = "0%";
    progressText.textContent = "0%";

    startUploadButton.disabled = true;

    fakeUpload();
    requestAnimationFrame(animateUpload);
}

startUploadButton.addEventListener("click", startUpload);


// will-change and transform

const willChangeBox = document.getElementById("willChangeBox");
const startWillChangeButton = document.getElementById("startWillChange");

function startWillChangeAnimation() {
    const startTime = performance.now();
    const duration = 2000;

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        let progress = elapsed / duration;

        if(progress > 1) {
            progress = 1;
        }

        const distance = 400;
        const position = distance * progress;

        willChangeBox.style.transform = `translateX(${position}px)`;
        if(progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

startWillChangeButton.addEventListener("click", startWillChangeAnimation);


// Left-Top vs Transform

const leftBox = document.getElementById("leftBox");
const transformBox = document.getElementById("transformBox");
const startComparisonButton = document.getElementById("startComparison");

function startComparison() {
    const startTime = performance.now();
    const duration = 3000;

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        let progress = elapsed/duration;

        if(progress > 1) {
            progress = 1;
        }

        const distance = 450;
        const position = distance * progress;
        leftBox.style.left = position + "px";

        transformBox.style.transform = `translateX(${position}px)`;

        if(progress < 1) {
            requestAnimationFrame(animate);

        }
    }
    requestAnimationFrame(animate);
}

startComparisonButton.addEventListener("click", startComparison);
