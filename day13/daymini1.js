document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {
  const cityName = document.getElementById("cityInput").value.trim();
  const weatherDiv = document.getElementById("weatherResult");

  if (!cityName) {
    alert("Please enter a city name!");
    return;
  }

  try {
    const response = await fetch("weather-data.json");
    const data = await response.json();

    const cityData = data.find(
      city => city.city.toLowerCase() === cityName.toLowerCase()
    );

    if (!cityData) {
      weatherDiv.innerHTML = `<p>❌ City not found in local data.</p>`;
      return;
    }

    weatherDiv.innerHTML = `
      <h3>${cityData.city}, ${cityData.country}</h3>
      <p>🌡️ Temp: ${cityData.main.temp} °C</p>
      <p>☁️ Weather: ${cityData.weather.description}</p>
      <p>💧 Humidity: ${cityData.main.humidity}%</p>
      <p>💨 Wind: ${cityData.wind.speed} m/s</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `<p>Error loading weather data.</p>`;
  }
}
