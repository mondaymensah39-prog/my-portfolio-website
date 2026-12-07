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

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".about, .my-work, .services, .projects, .contact"
);

const observer = new IntersectionObserver(function(entries) {

  entries.forEach(function(entry) {

    if (entry.isIntersecting) {

      entry.target.classList.add("active");

    }

  });

}, {
  threshold: 0.15
});

revealElements.forEach(function(element) {

  element.classList.add("reveal");

  observer.observe(element);

});

// BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

// SHOW BUTTON WHEN SCROLLING

window.addEventListener("scroll", function() {

  if (window.scrollY > 300) {

    backToTop.classList.add("show");

  } else {

    backToTop.classList.remove("show");

  }

});

// SCROLL BACK TO TOP

backToTop.addEventListener("click", function() {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

// TYPING ANIMATION

const typingText = document.getElementById("typing-text");

const words = [
  "Web Developer",
  "Graphic Designer",
  "Custom Tote Bag Designer"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;
  } else {
    typingText.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && letterIndex === currentWord.length) {
    speed = 1500;
    isDeleting = true;
  } 
  else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// PRELOADER

window.addEventListener("load", function() {
  const preloader = document.getElementById("preloader");

  preloader.classList.add("hide");
});