const items = Array.from({length: 1000}, (_, i)=> `Item ${i+1}`);

setTimeout(() => {
    const box= document.createElement("div");
    box.style.height = "200px";
    box.style.backgroundColor = "orange";
    box.textContent = "Layout shift simulation";

    document.body.prepend(box);
}, 2000);

// Render 1000 DOM nodes
const startDom = performance.now();
const domContainer = document.createElement("div");

for (let i=0; i<1000; i++) {
    const item = document.createElement("div");
    item.textContent = items[i];
    domContainer.appendChild(item);
}

document.body.appendChild(domContainer);
const endDom = performance.now();
const domTime = endDom - startDom;  

// Render 1000 Virtual Scroll Items

const startVirtual = performance.now();
const visibleItems = 20;
const virtualContainer = document.createElement("div");

for(let i =0; i<visibleItems; i++) {
    const item = document.createElement("div");
    item.textContent = item[i];
    virtualContainer.appendChild(item);
}

const endVirtual = performance.now();
const virtualTime = endVirtual - startVirtual;

console.log("1000 DOM Nodes:", domTime.toFixed(2));
console.log("1000 Virtual scroll items:", virtualTime.toFixed(2));

// PerformanceObserver

const observer = new PerformanceObserver((list) => {
    for(const entry of list.getEntries()) {
        console.log(entry.entryType, entry.startTime);
    }
});

observer.observe({
    type: "largest-contentful-paint",
    buffered: true
});

const clsObserver = new PerformanceObserver((list) => {
    for(const entry of list.getEntries()) {
        if(!entry.hadRecentInput) {
            console.log("CLS:", entry.value);
        }
    }
});

clsObserver.observe({
    type: "layout-shift",
    buffered: true
});



function init() {
    performance.mark("init-start");
    performance.mark("init-end");

    performance.measure("init", "init-start", "init-end");

    console.log(performance.getEntriesByName("init")[0]);
}

//Detect slow connection using navigator.connection
const connection = navigator.connection;

if (connection) {
    console.log("Connection: ", connection.effectiveType);

    if(connection.effectiveType === "2g" || connection.effectiveType === "slow-2g" || connection.saveData) {
        console.log("Slow connection - reduce efforts");
        document.querySelectorAll("vidoe").forEach(video => {
            video.autoplay = false;
            video.pause();
        });

        document.documentElement.style.setProperty("--animation", "none");
    }
}

init();