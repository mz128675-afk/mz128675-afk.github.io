// Greeting changes with the time of day (conditionals)
const hour = new Date().getHours();
let greetingText = "";

if (hour < 12) {
  greetingText = "Good morning! I'm Mirza Zubair";
} else if (hour < 18) {
  greetingText = "Good afternoon! I'm Mirza Zubair";
} else {
  greetingText = "Good evening! I'm Mirza Zubair";
}

document.getElementById("greeting").textContent = greetingText;

// Footer year updates itself every year (function)
function setYear() {
  const currentYear = new Date().getFullYear();
  document.getElementById("year").textContent = currentYear;
}

setYear();

// Navbar shadow once the page is scrolled
const nav = document.getElementById("topNav");
function onScroll() {
  if (window.scrollY > 10) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", onScroll);
onScroll();

// Close the mobile menu after tapping a link
document.querySelectorAll("#navMenu .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) {
      menu.classList.remove("show");
    }
  });
});

// Project filter buttons (All / React / JavaScript / Full-Stack)
const filterButtons = document.querySelectorAll(".filter-btn");
const featuredCard = document.querySelector(".featured-card");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    const filter = button.getAttribute("data-filter");

    if (featuredCard) {
      const showFeatured = filter === "all" || filter === "fullstack";
      featuredCard.style.display = showFeatured ? "" : "none";
    }
    projectItems.forEach(function (item) {
      const show = filter === "all" || item.getAttribute("data-category") === filter;
      item.classList.toggle("hidden", !show);
    });
  });
});

// Fade-in reveal on scroll (respects reduced-motion preference)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(
  "#about .container, #skills .container, #education .container, #projects .container, #contact .container, .hero-card"
);
if (reduceMotion) {
  revealTargets.forEach(function (el) { el.classList.add("visible"); });
} else {
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealTargets.forEach(function (el) { observer.observe(el); });
}
