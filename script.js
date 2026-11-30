// elements of the page
let siteHeader = document.getElementById("site-header");
let hamburgerButton = document.getElementById("hamburger-button");
let soundToggle = document.getElementById("sound-toggle");

// header turns solid when the page is scrolled
function checkScroll() {
  if (window.scrollY > 40) {
    siteHeader.classList.add("solid");
  } else {
    siteHeader.classList.remove("solid");
  }
}
checkScroll();
window.addEventListener("scroll", checkScroll, { passive: true });

// menu button
hamburgerButton.onclick = function () {
  let isOpen = siteHeader.classList.toggle("open");
  hamburgerButton.setAttribute("aria-expanded", isOpen);
};

// menu links close the menu
let menuLinks = document.querySelectorAll("nav a");
menuLinks.forEach(function (link) {
  link.onclick = function () {
    siteHeader.classList.remove("open");
  };
});




// play our film button (only on the home page)
let heroVideo = document.getElementById("hero-video");
let heroMusic = document.getElementById("hero-music");

if (soundToggle) {
  soundToggle.onclick = function () {
    let isPlaying = soundToggle.getAttribute("aria-pressed") === "true";

    if (isPlaying) {
      // stop the video and the music
      heroVideo.pause();
      heroMusic.pause();
      soundToggle.setAttribute("aria-pressed", "false");
      soundToggle.querySelector("span").textContent = "Play our film";
    } else {
      // start the video and the music (both repeat forever)
      heroVideo.play();
      heroMusic.play();
      soundToggle.setAttribute("aria-pressed", "true");
      soundToggle.querySelector("span").textContent = "Stop";
    }
  };
}





// weather
let weatherTemp = document.getElementById("weather-temp");
let weatherCondition = document.getElementById("weather-condition");
let weatherPlace = document.getElementById("weather-place");
let weatherMessage = document.getElementById("weather-message");

// this are the words for each weather code that the api sends
let weatherWords = {
  0: "Clear sky",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Cloudy",
  45: "Foggy",
  48: "Foggy",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Rain showers",
  82: "Heavy rain showers",
  95: "Thunderstorm"
};

// weather of Munich
function showWeather() {
  let url = "https://api.open-meteo.com/v1/forecast?latitude=48.1351&longitude=11.582&current=temperature_2m,weather_code&timezone=auto";

  fetch(url) //Here we connect with the Weather API//
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      let temp = data.current.temperature_2m;
      let code = data.current.weather_code;

      weatherTemp.textContent = Math.round(temp) + "°";
      weatherCondition.textContent = weatherWords[code] || "Weather";
      weatherPlace.textContent = "Munich, Germany";
    })
    .catch(function () { //This is the Text that shows when the API fails
      weatherMessage.textContent = "Could not load the weather. Please try again later.";
    });
}

// load the weather when the page opens
if (weatherTemp) {
  showWeather();
}
