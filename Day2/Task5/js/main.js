if ("serviceWorker" in navigator) {
    window.addEventListener("load", ()=> {
        navigator.serviceWorker.register("./sw.js")
        .then((registration)=> {
            console.log("Service worker registered: ", registration.scope);
        })
        .catch((error) => {
            console.error("Service worker registration failed: ", error);
        });
    });
}
else  {
    console.log("Service workers not supported");
}
