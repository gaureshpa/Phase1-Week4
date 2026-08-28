const container = document.getElementById("container");

const map = new Map();

document.getElementById("create").onclick = () => {
    for (let i = 0; i < 1000; i++) {
        const node = document.createElement("div");
        container.appendChild(node);
        map.set(node, { data: i});
    }
};

document.getElementById("remove").onclick = () => {
    container.innerHTML = "";
};

const weakMap = new WeakMap();

function createWeakNodes() {
    for(let i = 0; i< 1000; i++) {
        const node = document.createElement("div");

        container.appendChild(node);
        weakMap.set(node, { data: i });
    }
}
document.getElementById("createWeak").onclick = createWeakNodes;


const privateData = new WeakMap();

class User {
    constructor(name) {
        privateData.set(this, {name});
    }

    getName() {
        return privateData.get(this).name;
    }
}

const user = new User("Julian");
console.log(user.getName());
