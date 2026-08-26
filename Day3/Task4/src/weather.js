const {getWeather} = require("./weatherApi");

async function showWeather(city) {
    const weather = await getWeather(city);

    document.querySelector("#app").textContent = `Temperature: ${weather.temperature}`;
    return weather;
}

module.exports = {showWeather};