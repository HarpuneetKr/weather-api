import "./style.css";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const locations = [
  "Toronto",
  "New York",
  "Tokyo",
  "New Delhi"
];

document.querySelector("#app").innerHTML = `
  <main class="container">
    <h1>Weather Dashboard</h1>

    <div class="controls">
      <select id="locationSelect">
        ${locations
          .map(
            (location) =>
              `<option value="${location}">${location}</option>`
          )
          .join("")}
      </select>

      <button id="searchBtn">Get Weather</button>
    </div>

    <div id="weatherCard"></div>
  </main>
`;

const select = document.getElementById("locationSelect");
const button = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");

async function getWeather(location) {
  weatherCard.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(
        location
      )}&aqi=no`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather");
    }

    const data = await response.json();

    weatherCard.innerHTML = `
      <div class="card">
        <h2>${data.location.name}, ${data.location.country}</h2>

        <img
          src="https:${data.current.condition.icon}"
          alt="${data.current.condition.text}"
        />

        <div class="temp">
          ${data.current.temp_c}°C
        </div>

        <p class="description">
          ${data.current.condition.text}
        </p>
      </div>
    `;
  } catch (error) {
    weatherCard.innerHTML = `
      <div class="error">
        Failed to load weather data.
      </div>
    `;
  }
}

button.addEventListener("click", () => {
  getWeather(select.value);
});

getWeather(locations[0]);