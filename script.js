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

// CONTACT FORM - FORMSPREE

// CONTACT FORM - FORMSPREE

const contactForm = document.getElementById("contact-form");

const successPopup = document.getElementById("success-popup");
const successClose = document.getElementById("success-close");

contactForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const formData = new FormData(contactForm);

  try {

    const response = await fetch("https://formspree.io/f/xeakjljw", {
      method: "POST",
      body: formData,
      headers: {
        "Accept": "application/json"
      }
    });

    if (response.ok) {

      successPopup.classList.add("show");

      contactForm.reset();

    } else {

      alert("Sorry! Something went wrong. Please try again.");

    }

  } catch (error) {

    alert("Unable to send your message. Please check your internet connection.");

  }

});


// CLOSE SUCCESS POPUP

successClose.addEventListener("click", function() {

  successPopup.classList.remove("show");

});

// CLOSE POPUP WHEN CLICKING OUTSIDE

successPopup.addEventListener("click", function(event) {

  if (event.target === successPopup) {

    successPopup.classList.remove("show");

  }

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

// DESIGN IMAGE PREVIEW

const imageModal = document.getElementById("image-modal");
const modalImage = document.getElementById("modal-image");
const closeModal = document.getElementById("close-modal");

const designPreviews = document.querySelectorAll(".design-preview");


// OPEN IMAGE PREVIEW

designPreviews.forEach(function(button) {

  button.addEventListener("click", function() {

    const imagePath = button.getAttribute("data-image");

    modalImage.src = imagePath;

    imageModal.classList.add("show");

  });

});


// CLOSE USING THE X BUTTON

closeModal.addEventListener("click", function() {

  imageModal.classList.remove("show");

});


// CLOSE WHEN VISITOR CLICKS OUTSIDE THE IMAGE

imageModal.addEventListener("click", function(event) {

  if (event.target === imageModal) {

    imageModal.classList.remove("show");

  }

});


// CLOSE WHEN VISITOR PRESSES ESCAPE

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {

    imageModal.classList.remove("show");

  }

});