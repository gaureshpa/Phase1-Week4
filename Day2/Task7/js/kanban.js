let board = {
    todo: [],
    progress: [],
    done: []
};

let keyboardPicked = null;

async function loadBoard() {
    const records = await getAllRecords();

    board = {
        todo: [],
        progress: [],
        done: []
    };

    records.forEach(task => {
        if(board[task.column]) {
            board[task.column].push(task);
        }
    });
    render();
}


function createCard(task, column) {
    const card = document.createElement("div");
    card.className = "card";
    card.draggable = true;
    card.tabIndex = 0;
    card.dataset.id = task.id;
    card.dataset.column = column;

    const span = document.createElement("span");
    span.textContent = task.text;

    const del = document.createElement("button");
    del.textContent = "X";
    del.className = "delete";

    del.onclick = async () => {
        board[column] = board[column].filter(c => c.id !== task.id);
        await deleteRecord(task.id);
        await addChange({
            type: "delete",
            record: {
                id: task.id
            }
        });
        
        render();
    };

    card.append(span, del);

    card.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", task.id);
    });

    card.addEventListener("keydown", e=> {
        const cols = ["todo", "progress", "done"];

        if(e.code === "Space") {
            e.preventDefault();
            if(!keyboardPicked) {
                keyboardPicked = task.id;
                card.classList.add("picked");
            }
            else {
                keyboardPicked = null;
                render();
            }
        }

        if(!keyboardPicked || keyboardPicked !==task.id) {
            return;
        }

        let current = cols.indexOf(card.dataset.column);

        if(e.key === "ArrowRight" && current < cols.length -1) {
            e.preventDefault();
            moveCard(task.id, cols[current+1]);
        }

        if(e.key === "ArrowLeft" && current > 0) {
            e.preventDefault();
            moveCard(task.id, cols[current-1]);
        }
    });
    return card;
}


async function moveCard(id, newColumn) {
    let found = null;
    for(let col in board) {
        const index = board[col].findIndex(c => c.id === id);
        if(index > -1) {
            found = board[col].splice(index, 1)[0];
            break;
        }
    }

    if(found) {
        found.column = newColumn;
        board[newColumn].push(found);

        await updateRecord(found);
        await addChange({
            type: "update",
            record: found
        });
    }

    render();
}


function render() {
    document.querySelectorAll(".cards").forEach(c => {
        c.innerHTML = "";
    });

    for (let col in board) {
        const container = document.getElementById(col);
        board[col].forEach(task => {
            container.appendChild(createCard(task, col));
        });
    }
}


document.querySelectorAll(".cards").forEach(container => {
    container.addEventListener("dragover", e => {
        e.preventDefault();
    });

    container.addEventListener("dragenter", e=> {
        container.classList.add("active");
    });

    container.addEventListener("dragleave", () => {
        container.classList.remove("active");
    });

    container.addEventListener("drop", e=> {
        e.preventDefault();
        container.classList.remove("active");
        const id = e.dataTransfer.getData("text/plain");
        moveCard(id, container.id);
    });
});


document.querySelectorAll(".column").forEach(column => {
    const form = column.querySelector("form");
    const input = form.querySelector("input");
    const id = column.dataset.column;

    form.addEventListener("submit", async e => {
        e.preventDefault();
        const text = input.value.trim();

        if(!text) {
            return;
        }

        const task = {
            id: Date.now().toString() + Math.random(),
            text: text,
            column: id
        };

        board[id].push(task);
        await addRecord(task);
        await addChange({
            type: "add",
            record: task
        });
        input.value = "";
        render();
    });
});


// Mock API
async function mockAPI(change) {
    console.log("Sending change to API: ", change);
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("API Received: ", change);
            resolve({success: true});
        }, 500);
    });
}

// Sync Changes

async function syncChanges() {
    console.log("Startubg sync");
    const changes = await getAllChanges();

    for(const change of changes) {
        try {
            await mockAPI(change);
            await deleteChange(change.id);
            console.log("Synced:", change);
        }
        catch (error) {
            console.error("Sync failed: ", error);
        }
    } 
}


//  Online Event

window.addEventListener("online", syncChanges);
loadBoard();
