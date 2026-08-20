const copyButtons = document.querySelectorAll(".copy-btn");
copyButtons.forEach(button => {
    button.addEventListener("click", async() => {
        const code = button.parentElement.querySelector("code");
        const text = code.innerText;

        try {
            await navigator.clipboard.writeText(text);
            button.textContent = "copied";
            setTimeout(() => {
                button.textContent = "Copy";
            }, 1500);
        } catch (err) {
            console.error("Could not copy: ", err);
        }
    });
});


async function requestNotificationPermission() {
    if(!("Notification" in window)) {
        console.log("Notification are not supported");
        return;
    }

    if(Notification.permission === "granted") {
        return;
    }

    if(Notification.permission !== "denied") {
        await Notification.requestPermission();
    }
}

requestNotificationPermission();

function showNotification() {
    if("Notification" in window && Notification.permission === "granted") {
        new Notification("Guten Tag", {"body": "Message submitted"});
    }
}

const form = document.getElementById("regForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    formMessage.textContent = "Message submitted succesfully";
    showNotification();
    form.reset();
    detectLocation();
});

const locationInput = document.getElementById("location");

function detectLocation() {
    if(!navigator.geolocation) {
        locationInput.value = "Location unavailable";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            console.log("Latitude: ", latitude);
            console.log("Longitude: ", longitude);

            locationInput.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
        },

        function(error) {
            console.log("Geolocation error: ", error.message);

            if(error.code === error.PERMISSION_DENIED) {
                locationInput.value = "Location permission denied";
            }
            else {
                locationInput.value = "Unable to detect location";
            }
        }
    );
}

detectLocation();


// WebShare API

const shareBtn = document.getElementById("shareBtn");
shareBtn.addEventListener("click", async function() {
    const shareData = {
        title: "Shoe Shop",
        text: "Get shoes at the cheapest rate!",
        url: window.location.href
    };

    if(navigator.share) {
        try {
            await navigator.share(shareData);
            console.log("content shared");
        }
        catch(error) {
            console.log("Share cancelled");
        }
    }

    else {
        try {
            await navigator.clipboard.writeText(window.location.href);
            shareBtn.textContent = "URL Copied";

            setTimeout(() => {
                shareBtn.textContent = "Share this website!";
            }, 1500);
        }
        catch (err) {
            console.error("Could not copy URL:", err);
        }
    }
});