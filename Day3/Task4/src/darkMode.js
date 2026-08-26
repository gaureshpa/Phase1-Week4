function initDarkMode() {
    const preference = localStorage.getItem("darkMode");

    if(preference === "true") {
        document.body.classList.add("dark");
    }
    return preference
}

module.exports ={
    initDarkMode
};
