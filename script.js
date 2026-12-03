const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.checked = false;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") navToggle.checked = false;
});