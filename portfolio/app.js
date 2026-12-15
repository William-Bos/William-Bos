(function () {
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const icones = {
    atendimento: '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 10h8M8 13h5"/>',
    automacao: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
    sistemas: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    sites: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  };

  document.getElementById("bento").innerHTML = GRUPOS.map((g) => {
    const n = PROJETOS.filter((p) => p.grupo === g.id).length;
    return `<a class="bento-item" href="#grupo-${g.id}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${icones[g.id] || ""}</svg>
      <h3>${esc(g.titulo)}</h3><p>${esc(g.frase)}</p>
      <span class="bento-n">${n} projeto${n > 1 ? "s" : ""} →</span></a>`;
  }).join("");

  const alvo = document.getElementById("lista-projetos");
  GRUPOS.forEach((g) => {
    const lista = PROJETOS.filter((p) => p.grupo === g.id);
    if (!lista.length) return;
    const bloco = document.createElement("div");
    bloco.className = "grupo";
    bloco.id = `grupo-${g.id}`;
    bloco.innerHTML = `<h3 class="grupo-titulo">${esc(g.titulo)}</h3>
      <div class="cartoes">${lista.map((p, i) => cartao(p, i === 0 || (lista.length % 2 === 0 && i === lista.length - 1), i > 0)).join("")}</div>`;
    alvo.appendChild(bloco);
  });

  function cartao(p, grande, inverter) {
    const i = PROJETOS.indexOf(p);
    const links = [
      p.demo && `<a class="link" href="${p.demo}" target="_blank" rel="noopener">Abrir demonstração ↗</a>`,
      p.codigo && `<a class="link link-sec" href="${p.codigo}" target="_blank" rel="noopener">Código ↗</a>`,
    ].filter(Boolean).join("");
    return `
      <article class="cartao${grande ? " cartao-grande" : ""}${grande && inverter ? " cartao-inv" : ""}">
        <button class="janela" type="button" data-projeto="${i}" aria-label="Ver ${p.fotos} telas de ${esc(p.nome)}">
          <span class="janela-barra"><i></i><i></i><i></i><span>${p.fotos} telas · clique para ver</span></span>
          <img src="img/${p.chave}-capa.webp" alt="" loading="lazy" width="1400" height="875">
        </button>
        <div class="cartao-corpo">
          <p class="para">${esc(p.para)}</p>
          <h4>${esc(p.nome)}</h4>
          <p class="texto">${esc(p.texto)}</p>
          ${grande && p.detalhes.length ? `<ul class="detalhes">${p.detalhes.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
          <ul class="chips chips-p">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          ${p.obs ? `<p class="obs">${esc(p.obs)}</p>` : ""}
          ${links ? `<div class="links">${links}</div>` : ""}
        </div>
      </article>`;
  }

  const dlg = document.getElementById("galeria");
  const img = document.getElementById("galeria-img");
  let atual = null, foto = 1;
  function mostrar() {
    img.src = `img/${atual.chave}-${foto}.webp`;
    img.alt = `${atual.nome}, tela ${foto}`;
    document.getElementById("galeria-titulo").textContent = atual.nome;
    document.getElementById("galeria-conta").textContent = `${foto} / ${atual.fotos}`;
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
