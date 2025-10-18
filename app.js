const cityInput = document.getElementById("cityInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");
const resCity = document.getElementById("resCity");
const resTemp = document.getElementById("resTemp");
const resCond = document.getElementById("resCond");

// Weather codes (for readable text)
function weatherText(code) {
  const map = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    61: "Light rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Light snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Rain showers",
    95: "Thunderstorm"
  };
  return map[code] || "Unknown condition";
}

checkBtn.addEventListener("click", () => {
  const cityName = cityInput.value.trim();

  if (!cityName) {
    alert("Please enter a city name first!");
    return;
  }

  // Get latitude & longitude of the city
  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;

  fetch(geoURL)
    .then(res => res.json())
    .then(geo => {
      if (!geo.results || geo.results.length === 0) {
        alert("City not found! Please check the spelling or try another city.");
        result.classList.add("hidden");
        return;
      }

      const cityData = geo.results[0];
      const lat = cityData.latitude;
      const lon = cityData.longitude;
      const fullCityName = `${cityData.name}, ${cityData.country}`;

      // Get weather data
      const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

      fetch(weatherURL)
        .then(res => res.json())
        .then(data => {
          if (!data.current_weather) {
            alert("Weather data not available for this location.");
            result.classList.add("hidden");
            return;
          }

          const weather = data.current_weather;
          resCity.textContent = fullCityName;
          resTemp.textContent = `🌡️ Temperature: ${weather.temperature} °C`;
          resCond.textContent = `☁️ Condition: ${weatherText(weather.weathercode)}`;

          result.classList.remove("hidden");
        })
        .catch(() => {
          alert("Error getting weather data!");
        });
    })
    .catch(() => {
      alert("Error finding the city!");
    });
});
