const total_items = 10000;
const item_height = 40;
const buffer = 10;

const scrollContainer = document.getElementById("scrollContainer");
const list = document.getElementById("list");
const visibleItems = document.getElementById("visibleItems");

const items = Array.from({length: total_items}, (_, index) =>  `Item ${index+1}`);

list.style.height = `${total_items * item_height}px`;

function render() {
    const scrollTop = scrollContainer.scrollTop;
    const containerHeight = scrollContainer.clientHeight;

    const firstVisibleIndex = Math.floor(scrollTop / item_height);
    const visibleCount = Math.ceil(containerHeight/item_height);
    const startIndex = Math.max(0, firstVisibleIndex - buffer);

    const endIndex = Math.min(total_items, firstVisibleIndex + visibleCount + buffer);
    visibleItems.style.transform = `translateY(${startIndex * item_height}px)`;
    visibleItems.innerHTML = "";

    for (let i = startIndex; i<endIndex; i++) {
        const element = document.createElement("div");
        element.className = "item";
        element.textContent = items[i];
        visibleItems.appendChild(element);
    }
}

scrollContainer.addEventListener("scroll", render);
render();


