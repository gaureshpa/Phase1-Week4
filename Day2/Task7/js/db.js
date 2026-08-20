const DB_NAME = "KanbanDB";
const DB_VERSION = 2;
const STORE_NAME = "tasks";
const CHANGE_STORE = "changes";

function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = (event) => {

            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME,{keyPath: "id"});
            }

            if (!db.objectStoreNames.contains(CHANGE_STORE)) {

                db.createObjectStore(CHANGE_STORE,{keyPath: "id", autoIncrement: true});
            }
        };

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}

async function addRecord(record) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.objectStore(STORE_NAME);
        const request = store.add(record);

        request.onsuccess = () => {
            resolve(record);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}

async function getRecord(id) {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readonly");
        const store = transaction.objectStore(STORE_NAME);
        const request = store.get(id);

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}


async function getAllRecords() {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readonly");
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();


        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}

async function deleteRecord(id) {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME,"readwrite");
        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(id);

        request.onsuccess = () => {
            resolve();
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}


async function updateRecord(record) {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.objectStore(STORE_NAME);
        const request = store.put(record);

        request.onsuccess = () => {
            resolve(record);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}


async function addChange(change) {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(CHANGE_STORE, "readwrite");
        const store = transaction.objectStore(CHANGE_STORE);
        const request = store.add(change);

        request.onsuccess = () => {
            resolve(request.result);
        };


        request.onerror = () => {
            reject(request.error);
        };
    });
}

async function getAllChanges() {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(CHANGE_STORE, "readonly");
        const store = transaction.objectStore(CHANGE_STORE);
        const request = store.getAll();

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}

async function deleteChange(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(CHANGE_STORE, "readwrite");
        const store = transaction.objectStore(CHANGE_STORE);
        const request = store.delete(id);

        request.onsuccess = () => {
            resolve();
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}
