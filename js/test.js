// Modal functionality
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".btn--close-modal");
const btnsOpenModal = document.querySelectorAll(".btn--show-modal");

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

btnsOpenModal.forEach((btn) => btn.addEventListener("click", openModal));
btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

// Smooth scrolling
document
  .querySelector(".btn--scroll-to")
  .addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector("#section--1")
      .scrollIntoView({ behavior: "smooth" });
  });

// Operations tabs
document
  .querySelector(".operations__tab-container")
  .addEventListener("click", function (e) {
    const clicked = e.target.closest(".operations__tab");
    if (!clicked) return;

    // Remove active classes
    document
      .querySelectorAll(".operations__tab")
      .forEach((t) => t.classList.remove("operations__tab--active"));
    document
      .querySelectorAll(".operations__content")
      .forEach((c) => c.classList.remove("operations__content--active"));

    // Activate tab
    clicked.classList.add("operations__tab--active");

    // Activate content area
    document
      .querySelector(`.operations__content--${clicked.dataset.tab}`)
      .classList.add("operations__content--active");
  });

// Simple scroll effect for nav
let lastScrollY = window.scrollY;
window.addEventListener("scroll", function () {
  const nav = document.querySelector(".nav");
  if (window.scrollY > 100) {
    nav.style.background = "rgba(255, 255, 255, 0.98)";
    nav.style.borderBottom = "1px solid #e2e8f0";
  } else {
    nav.style.background = "rgba(255, 255, 255, 0.95)";
    nav.style.borderBottom = "1px solid #e2e8f0";
  }
});
