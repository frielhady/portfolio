// =========================
// MOBILE NAVIGATION
// =========================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  const isOpen = navLinks.classList.contains("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after choosing a section
navItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// =========================
// ACTIVE NAVIGATION LINK
// =========================
window.addEventListener("scroll", function () {
  let currentSection = "";

  document.querySelectorAll("main section[id]").forEach(function (section) {
    const sectionTop = section.offsetTop - 130;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach(function (link) {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

// =========================
// CONTACT FORM
// =========================
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const visitorName = document.getElementById("visitor-name").value.trim();
  const visitorMessage = document
    .getElementById("visitor-message")
    .value.trim();

  if (visitorName === "" || visitorMessage === "") {
    formNote.textContent = "Please complete both fields first.";
    return;
  }

  // Add your contact email address between the quotes below.
  const myEmail = "eadilmo1@gmail.com";

  if (myEmail === "") {
    formNote.textContent =
      "The form is ready! Add your email address in script.js to enable sending.";
    return;
  }

  const subject = encodeURIComponent("Portfolio message from " + visitorName);
  const body = encodeURIComponent(visitorMessage + "\n\nFrom: " + visitorName);

  window.location.href =
    "mailto:" + myEmail + "?subject=" + subject + "&body=" + body;
});
