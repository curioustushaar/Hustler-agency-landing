'use strict';

/**
 * add event on element
 */

const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
}



/**
 * toggle navbar
 */

const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const navToggler = document.querySelector("[data-nav-toggler]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  navToggler.classList.toggle("active");
}

addEventOnElem(navToggler, "click", toggleNavbar);

const closeNavbar = function () {
  navbar.classList.remove("active");
  navToggler.classList.remove("active");
}

addEventOnElem(navbarLinks, "click", closeNavbar);



/**
 * header active
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



// TESTIMONIALS

let index = 0;
const testimonials = document.querySelectorAll(".testimonial");

function showTestimonial(n) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove("active");
        if (i === n) {
            testimonial.classList.add("active");
        }
    });
}

function nextSlide() {
    index = (index + 1) % testimonials.length;
    showTestimonial(index);
}

function prevSlide() {
    index = (index - 1 + testimonials.length) % testimonials.length;
    showTestimonial(index);
}

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);
