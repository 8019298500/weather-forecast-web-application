const apiKey = "dda852d96bfae2e47e54b3a05f592666";

async function getWeather() {

    const city = document.getElementById("city").value.trim();
    const weatherDiv = document.getElementById("weather");

    if (city === "") {
        weatherDiv.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (response.status !== 200) {
            weatherDiv.innerHTML = `<p>${data.message}</p>`;
            return;
        }

        const icon = data.weather[0].icon;

        weatherDiv.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>

            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather Icon">

            <p><strong>🌡 Temperature:</strong> ${data.main.temp} °C</p>

            <p><strong>🤗 Feels Like:</strong> ${data.main.feels_like} °C</p>

            <p><strong>☁ Weather:</strong> ${data.weather[0].description}</p>

            <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>

            <p><strong>🌬 Wind Speed:</strong> ${data.wind.speed} m/s</p>

            <p><strong>📈 Pressure:</strong> ${data.main.pressure} hPa</p>
        `;

    } catch (error) {

        console.error(error);

        weatherDiv.innerHTML = `
            <p>Unable to fetch weather data.</p>
            <p>Please check your internet connection.</p>
        `;
    }
}