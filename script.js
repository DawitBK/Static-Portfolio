// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const open = menu.style.display === "flex";
    menu.style.display = open ? "none" : "flex";
    menuToggle.setAttribute("aria-expanded", String(!open));
  });
}

// Theme toggle
const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const saved = localStorage.getItem("theme");
if (saved) html.setAttribute("data-theme", saved);
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

// Contact form (no backend): send via mailto and show status
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = encodeURIComponent(data.get("name"));
    const email = encodeURIComponent(data.get("email"));
    const message = encodeURIComponent(data.get("message"));
    window.location.href = `mailto:hello@dawit.dev?subject=Portfolio%20Inquiry%20from%20${name}&body=${message}%0A%0Afrom:%20${email}`;
    status.textContent = "Opening your email client…";
    form.reset();
  });
}

// Year
document.getElementById("year").textContent = new Date().getFullYear();
