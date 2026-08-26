async function getWeather(city) {
    const url = `https://api.openweather.com/weather?city=${city}`;
    const response = await fetch(url);
    return response.json();
}

module.exports = {
    getWeather
};