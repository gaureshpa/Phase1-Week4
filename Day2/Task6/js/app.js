let deferredPrompt = null;

const installButton = document.getElementById("installButton");

window.addEventListener("beforeinstallprompt", (event)=> {
    console.log("beforeinstallprompt fired");
    event.preventDefault();
    deferredPrompt = event;

    console.log("defferedPrompt saved", deferredPrompt);

    installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
    if(!deferredPrompt) {
        return;
    }

    deferredPrompt.prompt();
    const {outcome} = await deferredPrompt.userChoice;
    console.log(`User response: ${outcome}`);
    deferredPrompt = null;
    installButton.hidden = true;
});
