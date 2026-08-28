const list = document.getElementById("list");

const items = Array.from(
    { length: 10000 },
    (_, i) => `Item ${i + 1}`
);

const itemHeight = 40;
const buffer = 5;
let ticking = false;

const content = document.createElement("div");
content.style.height = `${items.length * itemHeight}px`;
list.appendChild(content);

const container = document.createElement("div");

container.style.position = "absolute";
container.style.top = "0";
container.style.left = "0";
container.style.right = "0";

list.appendChild(container);

function render() {
    const scrollTop = list.scrollTop;
    const start = Math.floor(scrollTop / itemHeight);
    const visibleCount = Math.ceil(list.clientHeight/itemHeight);
    const first = Math.max(0, start - buffer);
    const last = Math.min(items.length, start + visibleCount + buffer);

    container.innerHTML = "";

    for(let i = first; i < last; i++) {
        const item = document.createElement("div");

        item.className = "item";
        item.textContent = items[i];
        container.appendChild(item);
    }

    container.style.transform = `translateY(${first * itemHeight}px)`;
}


list.addEventListener("scroll", () => {
    if(!ticking) {
        requestAnimationFrame(() => {
            render();
            ticking = false;
        });
        
        ticking = true;
    }
});

render();
