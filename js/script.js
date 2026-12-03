document.documentElement.classList.add("js");

/* ---------- Abas (Início / Projetos) pelo endereço #inicio e #projetos ---------- */
(function () {
  const abas = [...document.querySelectorAll("[data-aba]")];
  const links = [...document.querySelectorAll(".abas [data-aba-link]")];
  const nomes = abas.map((a) => a.dataset.aba);
  const titulos = { inicio: document.title, projetos: "Projetos — Caio Nogueira" };

  function mostrar(nome, focar) {
    if (!nomes.includes(nome)) nome = "inicio";
    abas.forEach((a) => (a.hidden = a.dataset.aba !== nome));
    links.forEach((l) => {
      if (l.dataset.abaLink === nome) l.setAttribute("aria-current", "page");
      else l.removeAttribute("aria-current");
    });
    document.title = titulos[nome];
    window.scrollTo(0, 0);
    if (focar) {
      const titulo = document.querySelector(`[data-aba="${nome}"] h1`);
      titulo.setAttribute("tabindex", "-1");
      titulo.focus({ preventScroll: true });
    }
  }

  window.addEventListener("hashchange", () => mostrar(location.hash.slice(1), true));
  mostrar(location.hash.slice(1), false);
})();

/* ---------- Painel de azulejos ---------- */
(function () {
  const painel = document.getElementById("azulejos");
  if (!painel) return;

  const AZUL = "#1d3fb8";
  const BRANCO = "#f3f5f9";
  const CELESTE = "#a9c8f2";

  // Cinco desenhos de azulejo (viewBox 100x100). "f" é a cor da forma, "b" a do fundo.
  const desenhos = [
    (f) => `<path d="M0 0a100 100 0 0 1 100 100H0z" fill="${f}"/>`,
    (f) => `<path d="M0 0h100L0 100z" fill="${f}"/>`,
    (f) => `<path d="M0 50a50 50 0 0 1 100 0z" fill="${f}"/><rect y="62" width="100" height="14" fill="${f}"/>`,
    (f) => `<circle cx="0" cy="0" r="50" fill="${f}"/><circle cx="100" cy="100" r="50" fill="${f}"/>`,
    (f, b) => `<rect width="50" height="100" fill="${f}"/><circle cx="50" cy="50" r="22" fill="${b}"/><path d="M50 28a22 22 0 0 1 0 44z" fill="${f}"/>`,
  ];

  // Combinações de cor; o celeste aparece pouco, só como respiro.
  const cores = [
    [AZUL, BRANCO],
    [BRANCO, AZUL],
    [AZUL, BRANCO],
    [CELESTE, AZUL],
  ];

  const centro = new Set([5, 6, 9, 10]); // ficam sob o retrato
  const giros = [];

  for (let i = 0; i < 16; i++) {
    const d = desenhos[(i * 3 + Math.floor(i / 4)) % desenhos.length];
    const [f, b] = cores[(i + Math.floor(i / 4)) % cores.length];
    const svg = `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${b}"/>${d(f, b)}</svg>`;

    const el = document.createElement(centro.has(i) ? "div" : "button");
    el.className = "azulejo";
    el.innerHTML = svg;
    const giroInicial = Math.floor(Math.random() * 4);
    giros[i] = giroInicial;
    el.style.setProperty("--giro", 0);

    if (el.tagName === "BUTTON") {
      el.type = "button";
      el.setAttribute("aria-label", `Girar azulejo ${i + 1}`);
      el.addEventListener("click", () => {
        giros[i] += 1;
        el.style.setProperty("--giro", giros[i]);
      });
    }
    painel.appendChild(el);
  }

  // Um único momento de movimento: os azulejos se encaixam ao abrir a página.
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pecas = [...painel.children];
  pecas.forEach((el, i) => {
    const aplicar = () => el.style.setProperty("--giro", giros[i]);
    if (reduzir) aplicar();
    else setTimeout(aplicar, 250 + i * 55);
  });
})();
