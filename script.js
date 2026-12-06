// Mobile menu
// The hamburger itself is pure CSS (checkbox). This just closes it
// after a link is tapped, or when Escape is pressed.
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

// Active nav link on scroll
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => observer.observe(section));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();


document.querySelectorAll(".fav-img, .passion-img").forEach((img) => {
  const hide = () => img.remove();
  img.addEventListener("error", hide);
  if (img.complete && img.naturalWidth === 0) hide();
});