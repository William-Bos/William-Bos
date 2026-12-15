(function () {
  const alvo = document.getElementById("projetos");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  GRUPOS.forEach((g, gi) => {
    const lista = PROJETOS.filter((p) => p.grupo === g.id);
    if (!lista.length) return;
    const bloco = document.createElement("div");
    bloco.className = "grupo";
    bloco.innerHTML = `
      <header class="grupo-cabeca">
        <span class="grupo-num">0${gi + 1}</span>
        <div><h2>${esc(g.titulo)}</h2><p>${esc(g.frase)}</p></div>
      </header>
      <div class="cartoes">${lista.map(cartao).join("")}</div>`;
    alvo.appendChild(bloco);
  });

  function cartao(p) {
    const i = PROJETOS.indexOf(p);
    const links = [
      p.demo && `<a class="link" href="${p.demo}" target="_blank" rel="noopener">Abrir a demonstração ↗</a>`,
      p.codigo && `<a class="link link-leve" href="${p.codigo}" target="_blank" rel="noopener">Código ↗</a>`,
    ].filter(Boolean).join("");
    return `
      <article class="cartao">
        <button class="capa" type="button" data-projeto="${i}" aria-label="Ver ${p.fotos} telas de ${esc(p.nome)}">
          <img src="img/${p.chave}-capa.webp" alt="" loading="lazy" width="960" height="600">
          <span class="capa-selo">${p.fotos} telas</span>
        </button>
        <div class="cartao-corpo">
          <p class="para">${esc(p.para)}</p>
          <h3>${esc(p.nome)}</h3>
          <p>${esc(p.texto)}</p>
          ${p.detalhes.length ? `<ul class="detalhes">${p.detalhes.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
          <p class="stack">${p.stack.map(esc).join(" · ")}</p>
          ${p.obs ? `<p class="obs">${esc(p.obs)}</p>` : ""}
          ${links ? `<div class="links">${links}</div>` : ""}
        </div>
      </article>`;
  }

  // Galeria
  const dlg = document.getElementById("galeria");
  const img = document.getElementById("galeria-img");
  let atual = null, foto = 1;

  function mostrar() {
    img.src = `img/${atual.chave}-${foto}.webp`;
    img.alt = `${atual.nome}, tela ${foto}`;
    document.getElementById("galeria-titulo").textContent = atual.nome;
    document.getElementById("galeria-conta").textContent = `${foto} de ${atual.fotos}`;
    dlg.querySelector(".galeria-corpo").scrollTop = 0;
  }
  function andar(n) { foto = ((foto - 1 + n + atual.fotos) % atual.fotos) + 1; mostrar(); }

  alvo.addEventListener("click", (e) => {
    const b = e.target.closest("[data-projeto]");
    if (!b) return;
    atual = PROJETOS[+b.dataset.projeto]; foto = 1; mostrar(); dlg.showModal();
  });
  dlg.addEventListener("click", (e) => {
    const a = e.target.closest("[data-acao]")?.dataset.acao;
    if (a === "fechar" || e.target === dlg) dlg.close();
    if (a === "anterior") andar(-1);
    if (a === "proxima") andar(1);
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") andar(1);
    if (e.key === "ArrowLeft") andar(-1);
  });
})();
