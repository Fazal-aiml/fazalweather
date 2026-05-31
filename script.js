const apiKey = "3a584d24b306be4fb954e9046dba2518";

async function getWeather() {

    const city = document.getElementById("cityInput").value;
    const weatherDiv = document.getElementById("weather");

    try {

        const response = await fetch(
            https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        weatherDiv.innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {
        weatherDiv.innerHTML = <p>${error.message}</p>;
    }
}