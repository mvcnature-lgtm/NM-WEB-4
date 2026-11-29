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

// play our film button
soundToggle.onclick = function () {
  let isActive = soundToggle.getAttribute("aria-pressed") === "true";
  soundToggle.setAttribute("aria-pressed", !isActive);
  soundToggle.querySelector("span").textContent = isActive ? "Play our film" : "Sound on";
};
