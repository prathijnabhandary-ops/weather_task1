const apiKey = "4b7f7bfb5ca652bd767b94a940f54c42";

async function checkWeather() {
  const city = document.getElementById("city").value.trim();
  const errorEl = document.getElementById("error");
  const weatherEl = document.getElementById("weather");

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(apiURL);

    if (!response.ok) {
      if (response.status === 404) {
        errorEl.innerHTML = "City not found!";
      } else {
        errorEl.innerHTML = "Something went wrong. Please try again.";
      }
      errorEl.style.display = "block";
      weatherEl.style.display = "none";
      return;
    }

    const data = await response.json();

    document.getElementById("cityName").innerHTML = data.name;
    document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.getElementById("description").innerHTML = data.weather[0].description;
    document.getElementById("humidity").innerHTML = data.main.humidity + "%";
    document.getElementById("wind").innerHTML = data.wind.speed + " km/h";

    const iconCode = data.weather[0].icon;
    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherEl.style.display = "block";
    errorEl.style.display = "none";

  } catch (error) {
    errorEl.innerHTML = "Unable to connect to the server.";
    errorEl.style.display = "block";
    weatherEl.style.display = "none";
  }
}

document.getElementById("city").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    checkWeather();
  }
});