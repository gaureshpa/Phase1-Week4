const demo = document.getElementById("demo");

const trashingBtn = document.getElementById("trashingBtn");
const optimizedBtn = document.getElementById("optimizedBtn");
const resetBtn = document.getElementById("resetBtn");

const trashingTime = document.getElementById("trashingTime");
const optimizedTime = document.getElementById("optimizedTime");
const improvement = document.getElementById("improvement");

const BOX_COUNT = 1000;

function createBoxes() {
    demo.innerHTML = "";
    const fragment = document.createDocumentFragment();

    for(let i = 0; i<BOX_COUNT; i++){
        const box = document.createElement("div");
        box.className = "box";
        box.style.height = `${30 + (i%20)}px`;
        fragment.appendChild(box);
    }
    demo.appendChild(fragment);
}


function getBoxes() {
    return demo.querySelectorAll(".box");
}

function runTrashing() {
    const boxes = getBoxes();
    const start = performance.now();

    for(const box of boxes) {
        const height = box.offsetHeight;
        box.style.height = `${height + 1}px`;
    }

    const end = performance.now();
    return end - start;
}

function runOptimized() {
    const boxes = getBoxes();
    const start = performance.now();

    const heights = [];
    
    for(const box of boxes) {
        heights.push(box.offsetHeight);
    }

    for(let i = 0; i < boxes.length; i++) {
        boxes[i].style.height = `${heights[i] + 1}px`;
    }

    const end = performance.now();
    return end - start;
}


trashingBtn.addEventListener("click", () => {
    createBoxes();

    requestAnimationFrame(() => {
        const time = runTrashing();
        trashingTime.textContent = `${time.toFixed(2)}ms`;
        updateImprovement();
    });
});

optimizedBtn.addEventListener("click", () => {
    createBoxes();
    
    requestAnimationFrame(() => {
        const time = runOptimized();
        optimizedTime.textContent = `${time.toFixed(2)}ms`;
        updateImprovement();
    });
});

function updateImprovement() {
    const bad = parseFloat(trashingTime.textContent);
    const good = parseFloat(optimizedTime.textContent);

    if(!isNaN(bad) && !isNaN(good)) {
        const percent = ((bad-good)/bad)*100;
        improvement.textContent = `${percent.toFixed(1)}%`;
    }
}

resetBtn.addEventListener("click", ()=> {
    createBoxes();
    trashingTime.textContent = "-";
    optimizedTime.textContent = "-";
    improvement.textContent = "-";
});

createBoxes();
