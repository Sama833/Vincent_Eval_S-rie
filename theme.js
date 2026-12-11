const root = document.documentElement;
const button = document.querySelector("#themeToggle");

function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);

    if (!button) return;

    const dark = theme === "dark";
    button.innerHTML = dark
        ? '<i class="bi bi-sun-fill" aria-hidden="true"></i><span> Clair</span>'
        : '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i><span> Sombre</span>';
    button.setAttribute("aria-label", dark ? "Activer le mode clair" : "Activer le mode sombre");
}

const savedTheme = localStorage.getItem("office-theme");
applyTheme(savedTheme || "light");

button?.addEventListener("click", () => {
    const newTheme = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("office-theme", newTheme);
    applyTheme(newTheme);
});
