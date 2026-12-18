
// MOBILE NAVIGATION MENU
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

// SHOPPING CART COUNTER
let cartCount = 0;

const cartDisplays = document.querySelectorAll(".cart-count");
const cartButtons = document.querySelectorAll(".add-cart");

function updateCart() {
  cartDisplays.forEach(display => {
    display.textContent = cartCount;
  });
}

cartButtons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    updateCart();

    button.textContent = "Added ✓";

    setTimeout(() => {
      button.textContent = "Add to Cart";
    }, 1000);
  });
});

// CONTACT FORM VALIDATION
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = "Please complete all fields.";
      return;
    }

    formMessage.textContent =
      "Thank you, " + name + "! Your message has been prepared.";

    contactForm.reset();
  });
}
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}