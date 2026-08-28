// Smooth Animated Counter

const counter = document.getElementById("counter");
const startCounter = document.getElementById("startCounter");

function easeOutCubic(t) {
    return 1 - Math.pow(1-t, 3);
}

function animateCounter(from, to, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed/duration, 1);
        const easedProgress = easeOutCubic(progress);
        const value = from + (to -from) * easedProgress;

        counter.textContent = Math.floor(value);
        if(progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

startCounter.addEventListener("click", ()=> {
    animateCounter(0, 1000, 2000);
})

// Particle System

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const pauseButton = document.getElementById("pauseButton");

const particles = [];
const PARTICLE_COUNT = 200;

for(let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,

        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,

        size: Math.random() * 3+1,
        color: "white" 
    });
}

function updateParticles() {
    particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x <= 0 || particle.x >= canvas.width) {
            particle.vx *= -1;
        }

        if (particle.y <= 0 || particle.y >= canvas.height) {
            particle.vy *= -1;
        } 
    });
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;
        ctx.fill();
    });
}

// Animation Loop

let animationId = null;
let paused = false;

let frameCount = 0;

function animationLoop(currentTime) {
    updateParticles();
    drawParticles();
    frameCount++;

    animationId = requestAnimationFrame(animationLoop);
}

animationId = requestAnimationFrame(animationLoop);

// Pause-Resume

pauseButton.addEventListener("click", () => {
    if(!paused) {
        cancelAnimationFrame(animationId);
        paused = true;
        pauseButton.textContent = "Resume";
    }
    else {
        paused = false;
        animationId = requestAnimationFrame(animationLoop);
        pauseButton.textContent = "Pause";
    }
});
