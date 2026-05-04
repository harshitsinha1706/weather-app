const apiKey = "75a2b6584372345308e753fee3926f0b";

async function getWeather(){

  document.getElementById("searchBtn").innerText =
"Loading...";

  try{

    const city =
    document.getElementById("cityInput").value;

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);

    const data = await response.json();

    

    if(data.cod != 200){
      document.getElementById("cityName").innerText =
      "City not found";

      document.getElementById("searchBtn").innerText =
      "Search";

      return;
    }

    const weatherMain =
data.weather[0].main;

if(weatherMain === "Clouds"){
  document.body.style.background =
  "linear-gradient(135deg,#4b5563,#9ca3af)";

  document.querySelector(".rain-container").innerHTML = "";
}

else if(weatherMain === "Clear"){
  document.body.style.background =
  "linear-gradient(135deg,#0ea5e9,#38bdf8)";

  document.querySelector(".rain-container").innerHTML = "";
}

else if(
  weatherMain === "Rain" ||
  weatherMain === "Thunderstorm" ||
  weatherMain === "Drizzle"
){
  document.body.style.background =
  "linear-gradient(135deg,#1e293b,#334155)";

  createRain();
}

    document.getElementById("cityName").innerText =
    data.name;

    document.getElementById("temperature").innerText =
    `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").innerText =
    `${data.weather[0].description} (Feels like ${Math.round(data.main.feels_like)}°C)`;

    document.getElementById("humidity").innerText =
    `Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
    `Wind: ${data.wind.speed} km/h`;

    const icon =
    data.weather[0].icon;

    document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("searchBtn").innerText =
    "Search";

  }

  catch(error){
    console.log(error);
    alert("Something went wrong");
    document.getElementById("searchBtn").innerText =
    "Search";
  }
}

function createRain(){

  const rainContainer =
  document.querySelector(".rain-container");

  rainContainer.innerHTML = "";

  for(let i = 0; i < 100; i++){

    const drop =
    document.createElement("div");

    drop.classList.add("rain-drop");

    drop.style.left =
    Math.random() * 100 + "vw";

    drop.style.animationDuration =
    Math.random() * 1 + 0.5 + "s";

    drop.style.opacity =
    Math.random();

    rainContainer.appendChild(drop);
  }
}

// Auto location weather
navigator.geolocation.getCurrentPosition(async position => {

  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const url =
  `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

  const response = await fetch(url);
  const data = await response.json();

  document.getElementById("cityName").innerText =
  data.name;

});

document
.getElementById("cityInput")
.addEventListener("keypress", function(event){

  if(event.key === "Enter"){
    getWeather();
  }

});

// Default city on load
window.onload = function(){
  document.getElementById("cityInput").value = "Mumbai";
  getWeather();
}
