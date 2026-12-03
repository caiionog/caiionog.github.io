document.documentElement.classList.add("js");

// abas: #inicio e #projetos
const abas = [...document.querySelectorAll("[data-aba]")];
const links = [...document.querySelectorAll("[data-aba-link]")];

function mostrar(nome, focar) {
  if (!abas.some((a) => a.dataset.aba === nome)) nome = "inicio";
  abas.forEach((a) => (a.hidden = a.dataset.aba !== nome));
  links.forEach((l) =>
    l.dataset.abaLink === nome ? l.setAttribute("aria-current", "page") : l.removeAttribute("aria-current")
  );
  document.title = nome === "projetos" ? "projetos · caio nogueira" : "caio nogueira";
  window.scrollTo(0, 0);
  if (focar) {
    const h1 = document.querySelector(`[data-aba="${nome}"] h1`);
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => mostrar(location.hash.slice(1), true));
mostrar(location.hash.slice(1), false);
