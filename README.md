# Portfólio

Site pessoal simples, com alternância entre modo claro e escuro (inicia em escuro).

## Estrutura

```
portfolio/
├── index.html        → conteúdo da página
├── css/
│   └── style.css      → estilos e temas (claro/escuro)
├── js/
│   └── script.js       → alternância de tema + ano no rodapé
├── images/
│   └── profile.svg     → placeholder da foto (troque pela sua)
└── README.md
```

## Como personalizar

1. **Foto**: coloque sua foto em `images/` (ex.: `foto.jpg`) e no `index.html`
   troque `src="images/profile.svg"` por `src="images/foto.jpg"`.
2. **Nome, resumo e links**: edite os textos diretamente em `index.html`
   (procure por "Seu Nome", "seuemail@exemplo.com", "seu-usuario").
3. **Projetos**: cada projeto é um bloco `<article class="project-card">`
   dentro de `<div class="project-grid">`. Para adicionar um novo projeto,
   copie um bloco inteiro, cole logo abaixo, e edite:
   - `project-tag` → um identificador curto (ex.: `projeto-04`)
   - `<h3>` → nome do projeto
   - `<p>` → descrição breve
   - itens da `tech-list` → tecnologias usadas
   - os dois links (`código` para o repositório, `demo` para o site publicado,
     se houver)
4. **Cores/fonte**: os tokens de cor e fonte ficam no topo de `css/style.css`,
   em `:root`, `:root[data-theme="dark"]` e `:root[data-theme="light"]`.

---

## Tutorial: publicar gratuitamente no GitHub Pages

### 1. Crie um repositório no GitHub
- Acesse [github.com](https://github.com) e faça login (ou crie uma conta).
- Clique em **New repository**.
- Dê um nome, por exemplo `portfolio` (ou `seu-usuario.github.io` para usar
  como site principal da sua conta — veja a observação abaixo).
- Deixe como **Public** e clique em **Create repository**.

### 2. Envie os arquivos do site
Você pode fazer isso de duas formas:

**A. Pelo navegador (mais simples):**
- No repositório recém-criado, clique em **Add file → Upload files**.
- Arraste a pasta `portfolio` inteira (ou os arquivos `index.html`, `css/`,
  `js/`, `images/`) para a janela.
- Clique em **Commit changes**.

**B. Pelo terminal (com Git instalado):**
```bash
cd portfolio
git init
git add .
git commit -m "primeiro commit do portfólio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/portfolio.git
git push -u origin main
```

### 3. Ative o GitHub Pages
- No repositório, vá em **Settings** (aba no topo).
- No menu lateral, clique em **Pages**.
- Em **Source**, selecione a branch `main` e a pasta `/ (root)`.
- Clique em **Save**.
- Aguarde 1-2 minutos. A página informará a URL do seu site, algo como:
  `https://seu-usuario.github.io/portfolio/`

### 4. Observação sobre o nome do repositório
- Se o repositório se chamar `portfolio`, a URL será
  `https://seu-usuario.github.io/portfolio/`.
- Se o repositório se chamar exatamente `seu-usuario.github.io`
  (substituindo pelo seu usuário do GitHub), o site fica disponível
  diretamente em `https://seu-usuario.github.io/`, sem precisar ativar
  nada em Settings → Pages (é automático).

### 5. Atualizando o site depois
Sempre que quiser adicionar um projeto novo ou mudar algo:
- Edite os arquivos localmente e suba de novo (`git add . && git commit -m "..." && git push`),
  ou
- Edite diretamente pelo GitHub (abra o arquivo, clique no ícone de lápis,
  edite, e clique em **Commit changes**).
- O site atualiza automaticamente em alguns minutos.

### 6. Testando localmente antes de publicar
Basta abrir o arquivo `index.html` no navegador (duplo clique) — não precisa
de servidor para este projeto, já que é só HTML, CSS e JS puros.
