const menuButton = document.querySelector("#menuButton");
const siteNav = document.querySelector("#siteNav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

// Temporary form behavior.
// Later, replace this with a JobNimbus form integration or form action endpoint.
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thanks! This form is ready to be connected to JobNimbus.");
  });
}
