console.log("Welcome to my portfolio website!");

// MOBILE NAVIGATION ELEMENTS

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// MOBILE NAVIGATION MENU

menuToggle.addEventListener("click", function() {

  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute("aria-expanded", isOpen);

});

// CLOSE MENU WHEN A LINK IS CLICKED

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function(link) {

  link.addEventListener("click", function() {

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

  });

});

// CONTACT FORM

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const whatsappMessage = `
Hello, my name is ${name}.

My email is ${email}.

My message:
${message}
  `;

  const whatsappURL =
    "https://wa.me/233556196131?text=" +
    encodeURIComponent(whatsappMessage);

  window.open(whatsappURL, "_blank");

});

// AUTOMATIC COPYRIGHT YEAR

const year = new Date().getFullYear();

document.getElementById("current-year").textContent = year;