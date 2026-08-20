// Local Storage

localStorage.setItem("name", "Miguel");
console.log(localStorage.getItem("name"));

// Session Storage

sessionStorage.setItem("tab", "Some tab");
console.log(sessionStorage.getItem("tab"));

// Storage Manager

const storageManager = {
    set(key, value, ttl) {
        const item = {
            value: value,
            expiresAt: ttl ? Date.now() + ttl : null
        };
        
        localStorage.setItem(key, JSON.stringify(item));
    },

    get(key) {
        const item = localStorage.getItem(key);
        if(!item) {
            return null;
        }

        const parsed = JSON.parse(item);
        if(parsed.expiresAt === null) {
            return parsed.value;
        }

        if(Date.now() > parsed.expiresAt) {
            localStorage.removeItem(key);
            return null;
        }

        return parsed.value;
    },
    delete(key) {
        localStorage.clear();
    }
};

storageManager.set("greeting", "Good morning");
console.log(storageManager.get("greeting"));

storageManager.set("temp", "This is temporary", 5000);
console.log(storageManager.get("temp"));


// indexedDB Database

const request = indexedDB.open("myDB", 1);

request.onupgradeneeded = function(event) {
    const db = event.target.result;

    db.createObjectStore("sales", {
        keyPath: "id"
    });
};

request.onsuccess = function(event) {
    const db = event.target.result;
    const writeTransaction = db.transaction("sales",  "readwrite");
    const store = writeTransaction.objectStore("sales");
    
    store.put({
        id: 1,
        month: "January",
        sales: 82000
    });

    writeTransaction.oncomplete = function () {
        const readTransaction = db.transaction("sales", "readonly");
        const readStore = readTransaction.objectStore("sales");
        const getRequest = readStore.get(1);

        getRequest.onsuccess = function() {
            console.log("Indexed DB Record: ", getRequest.result);
        }
    }
}

request.onerror = function(event) {
    console.error("Could not open Indexed DB");
    console.error(event);
}