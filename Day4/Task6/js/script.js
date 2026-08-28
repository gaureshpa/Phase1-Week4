const workerSortBtn = document.getElementById("workerSort");
const mainSortBtn = document.getElementById("mainSort");
const status = document.getElementById("status");
const result = document.getElementById("result");

function createData() {
    const values = Array.from({ length: 100000 }, (_, i) => i);
    values.sort(() => Math.random() - 0.5);
    return values.map((value, i) => ({
        id: i,
        value
    }));
}

const worker = new Worker("js/worker.js");

worker.onmessage = function(event) {
    const sortedData = event.data;
    status.textContent = "Worker sort complete";
    result.textContent = JSON.stringify(sortedData.slice(0, 10), null, 2);
}

workerSortBtn.onclick = function() {
    const data = createData();
    status.textContent = "Sorting in worker...";
    worker.postMessage(data);
}

mainSortBtn.onclick = function() {
    const data = createData();

    status.textContent = "Sorting on main thread...";

    sortedData = data.sort((a, b) => a.value - b.value);

    // To slow down counter
    let total = 0;
    for (let i = 0; i < 500000000; i++) {
        total += i;
    }
    
    status.textContent = "Main thread sort completed";
    result.textContent = JSON.stringify(sortedData.slice(0, 10), null, 2);
};
const counter = document.getElementById("counter");

let count = 0;

setInterval(() => {
    count++;
    counter.textContent = count;
}, 100);
