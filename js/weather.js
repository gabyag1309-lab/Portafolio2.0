
// ========================================
// WEATHER.JS
// Weather Dashboard
// ========================================


// 1. API CONFIGURATION

const API_KEY = "4c2a66748cb64108b9b181408260212";
const CITY = "Sevilla";


// 2. FETCH WEATHER DATA

async function getWeather() {

  try {

    console.log("Requesting weather data...");

    // Build the API URL
    const url = `https://api.weatherapi.com/v1/forecast.json?key=4c2a66748cb64108b9b181408260212&q=Sevilla&days=3`;

    // Send request to the API
    const response = await fetch(url);

    console.log("API response:", response.status);

    // Convert response into a JavaScript object
    const data = await response.json();

    console.log("Complete API response:", data);

    console.log("Forecast:", data.forecast);
    console.log("Current:", data.current);
    console.log("Location:", data.location);

    // Check how many forecast days the API returns
    console.log(
      "Number of forecast days:",
      data.forecast.forecastday.length
    );

    // Check for API errors
    if (!response.ok || data.error) {
      throw new Error(
        data.error?.message || "Could not retrieve weather data"
      );
    }

    // Check if forecast information exists
    if (!data.forecast || !data.forecast.forecastday) {
      throw new Error("Forecast information is missing.");
    }

    // Display weather information
    displayCurrentWeather(data);
    displayForecast(data);

    console.log("Weather dashboard successfully updated!");

  } catch (error) {

    console.error("Weather error:", error);

    document.getElementById("weather-description").textContent =
      "Unable to load weather information.";

  }

}


// 3. DISPLAY CURRENT WEATHER

function displayCurrentWeather(data) {

  const current = data.current;
  const location = data.location;

  // City name
  document.getElementById("city-name").textContent =
    `${location.name}, ${location.country}`;

  // Temperature
  document.getElementById("temperature").textContent =
    `${Math.round(current.temp_c)}°C`;

  // Weather description
  document.getElementById("weather-description").textContent =
    current.condition.text;

  // Weather icon
  document.getElementById("weather-icon").src =
    "https:" + current.condition.icon;

  // Weather details
  document.getElementById("feels-like").textContent =
    `${Math.round(current.feelslike_c)}°C`;

  document.getElementById("humidity").textContent =
    `${current.humidity}%`;

  document.getElementById("wind").textContent =
    `${current.wind_kph} km/h`;

}


// 4. DISPLAY 3-DAY FORECAST

function displayForecast(data) {

  const forecastContainer =
    document.getElementById("forecast-container");

  // Clear previous forecast
  forecastContainer.innerHTML = "";

  // Get forecast days from API
  const forecastDays = data.forecast.forecastday;

  // Generate a card for each day
  forecastDays.forEach((day, index) => {

    const date = new Date(day.date + "T12:00:00");

    const dayName = index === 0
      ? "Today"
      : date.toLocaleDateString("en-US", {
          weekday: "long"
        });

    const card = document.createElement("div");

    card.classList.add("forecast-card");

    card.innerHTML = `
      <h4>${dayName}</h4>

      <img
        src="https:${day.day.condition.icon}"
        alt="${day.day.condition.text}"
      >

      <p>${day.day.condition.text}</p>

      <p class="forecast-temperature">
        ${Math.round(day.day.mintemp_c)}° /
        ${Math.round(day.day.maxtemp_c)}° 
      </p>
    `;

    forecastContainer.appendChild(card);

  });

}


// 5. INITIALIZE WEATHER DASHBOARD

export function initializeWeather() {

  console.log("Weather initialization started!");

  getWeather();

}
