
const weatherApi = {
  key: "4eb3703790b356562054106543b748b2",
  baseUrl: "https://api.openweathermap.org/data/2.5/weather",
};



const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const errorMessage = document.getElementById("errorMessage");

// Event listeners
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeatherData(city);
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) {
      getWeatherData(city);
    }
  }
});

// Fetch weather data
async function getWeatherData(city) {
  try {
    showLoading();
    hideError();

    const response = await fetch(
      `${weatherApi.baseUrl}?q=${city}&units=metric&appid=${weatherApi.key}`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found. Please try again.");
      } else {
        throw new Error("Unable to fetch weather data. Please try again.");
      }
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(error.message);
    hideWeatherInfo();
  }
}

// Display weather data
function displayWeather(data) {
  const cityName = document.getElementById("cityName");
  const temperature = document.getElementById("temperature");
  const weatherDesc = document.getElementById("weatherDesc");
  const feelsLike = document.getElementById("feelsLike");
  const humidity = document.getElementById("humidity");
  const windSpeed = document.getElementById("windSpeed");

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  weatherDesc.textContent = data.weather[0].description;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
  humidity.textContent = `${data.main.humidity}%`;
  windSpeed.textContent = `${data.wind.speed} m/s`;

  weatherInfo.style.display = "block";
  weatherInfo.classList.add("fade-in");
}

// Show loading state
function showLoading() {
  const cityName = document.getElementById("cityName");
  cityName.textContent = "Loading...";
  weatherInfo.style.display = "block";
}

// Hide weather info
function hideWeatherInfo() {
  weatherInfo.style.display = "none";
}

// Show error message
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

// Hide error message
function hideError() {
  errorMessage.style.display = "none";
}
