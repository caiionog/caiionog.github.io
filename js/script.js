// ==========================================================
// Alternância de tema (claro/escuro), iniciando em escuro
// ==========================================================
(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const label = toggleBtn.querySelector("[data-mode]");

  const STORAGE_KEY = "portfolio-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(theme === "light"));
    label.textContent = theme === "dark" ? "escuro" : "claro";
  }

  // Tema salvo pelo usuário tem prioridade; caso contrário, inicia em "dark".
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark");

  toggleBtn.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  });
})();

// ==========================================================
// Ano atual no rodapé
// ==========================================================
document.getElementById("year").textContent = new Date().getFullYear();
