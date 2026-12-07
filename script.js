const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

function setTheme(theme, persist = true) {
  root.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));

  if (persist) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme persistence is optional; the site works without local storage.
    }
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch {
  // Ignore unavailable local storage.
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"), false);

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}
