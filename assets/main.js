const STORAGE_KEY = "wolra.theme";

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}

function getPreferredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // ignore
  }
  return window.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark";
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

function copyEmail() {
  const email = "contato.wolra@gmail.com";
  navigator.clipboard?.writeText(email).catch(() => {});
}

document.addEventListener("DOMContentLoaded", () => {
  setTheme(getPreferredTheme());

  document.querySelector("[data-theme-toggle]")?.addEventListener("click", toggleTheme);
  document.querySelector("[data-copy-email]")?.addEventListener("click", copyEmail);
  document.querySelector("[data-year]")?.replaceChildren(String(new Date().getFullYear()));
});

