/* Vizin — funções comuns do site | Versão v2.9 (2026-11-27)
   Histórico: v2.9 rodapé da Pesquisa de campo com o período de coleta. v2.8 data de elaboração no rodapé de cada página. v1.x criação e ajustes visuais (menu, faixa de título, rodapé institucional). v2.0 a v2.5 novas páginas e dados. v2.6 páginas Pesquisa de campo e Benchmark; rodapé por tipo de página. v2.7 site reduzido às páginas Diagnóstico local, Pesquisa de campo, Benchmark e Cenário; início reescrito. */
"use strict";
const VERSAO = "v2.9";
const PAGINAS = [
  ["index", "Início"], ["diagnostico", "Diagnóstico local"], ["campo", "Pesquisa de campo"], ["benchmark", "Benchmark"], ["cenario", "Cenário"],
];

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmt(n) { return (Math.round(n * 10) / 10).toLocaleString("pt-BR") + "%"; }
function norm(s) {
  return String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}
async function pegaJSON(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.json();
}
async function pegaTexto(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.text();
}
function montarTopo(atual) {
  const menu = PAGINAS.map(([id, nome]) =>
    `<a href="${id}.html"${id === atual ? ' aria-current="page"' : ""}>${esc(nome)}</a>`).join("");
  document.getElementById("topo").innerHTML =
    `<header class="topo"><div class="wrap"><a class="marca" href="index.html">Vizin<span>·</span>pesquisa</a><nav class="menu" aria-label="Principal">${menu}</nav></div></header>`;
  const TEXTO_RODAPE = {
    cenario: "Esta página reúne uma simulação: os personagens e as falas são fictícios e não medem a demanda real do mercado.",
    diagnostico: "Esta página usa dados públicos (Google Maps e IBGE) e não traz respostas individuais de pessoas.",
    campo: "Esta página traz dados agregados dos formulários aplicados pelo grupo, sem respostas individuais. As amostras são pequenas e não representam toda a cidade.",
    benchmark: "Esta página reúne informações públicas sobre empresas e iniciativas, com a fonte de cada caso. É um estudo do grupo, e não uma avaliação oficial dessas empresas.",
  };
  const DATAS = {
    index: "Página elaborada em 04/11/2026 e atualizada em 27/11/2026.",
    diagnostico: "Página elaborada em 05/11/2026, com consultas ao Google Maps feitas nessa data.",
    campo: "Página elaborada em 27/11/2026, com respostas coletadas de 20 a 25/11/2026.",
    benchmark: "Relatório de benchmarking elaborado em agosto de 2026 e publicado nesta página em 27/11/2026.",
    cenario: "Página elaborada em 04/11/2026 e atualizada em 27/11/2026.",
  };
  const textoRodape = TEXTO_RODAPE[atual] || "Esta plataforma reúne dados públicos, a pesquisa de campo e os estudos do grupo Vizin. As amostras são pequenas e os resultados são sinais iniciais, e não medem toda a demanda do mercado.";
  document.getElementById("rodape").innerHTML =
    `<footer class="rodape"><div class="wrap"><p>${textoRodape}</p>${DATAS[atual] ? `<p class="datas"><strong>${DATAS[atual]}</strong></p>` : ""}` +
    `<div class="rodape-inst"><img src="assets/brasao-unemat.png" alt="Brasão da UNEMAT" height="64"><div>` +
    `<p>Equipe: Bruno Duda Dantas Matos, Kamilly Vitória Oliveira Araujo, Lukas Ramos Rezende e Victor Hugo Borsato Xavier.</p>` +
    `<p>Projeto desenvolvido no âmbito da pós-graduação em Gestão e Inovação da UNEMAT. Trabalho acadêmico de estudantes, e não um site oficial da universidade.</p></div></div></div></footer>`;
}

/* Barras horizontais. linhas = [{rot, s, r}] em porcentagem (0-100). */
function barras(el, linhas, temReal) {
  el.innerHTML = linhas.map((l) =>
    `<div class="barra-linha${temReal ? " duplo" : ""}"><div class="rot">${esc(l.rot)}</div>` +
    `<div class="trilho${temReal ? " duplo" : ""}"><i class="s" style="width:${Math.max(0, Math.min(100, l.s))}%"></i>` +
    `${temReal ? `<i class="r" style="width:${Math.max(0, Math.min(100, l.r))}%"></i>` : ""}</div>` +
    `<div class="pct">${fmt(l.s)}${temReal ? ` · ${fmt(l.r)}` : ""}</div></div>`).join("");
}

/* Faixa de título das páginas internas (a Início já tem a sua). Move o h1 e o .lead para uma faixa azul-marinho. */
function montarFaixa(atual) {
  if (atual === "index") return;
  const h1 = document.querySelector("main h1"); if (!h1) return;
  const lead = document.querySelector("main .lead");
  const wrapOrig = h1.closest(".wrap");
  const nome = (PAGINAS.find((p) => p[0] === atual) || [, ""])[1];
  const faixa = document.createElement("section");
  faixa.className = "hero hero-menor";
  const wrap = document.createElement("div");
  wrap.className = "wrap";
  if (wrapOrig && wrapOrig.style.maxWidth) wrap.style.maxWidth = wrapOrig.style.maxWidth;
  const eb = document.createElement("p");
  eb.className = "eyebrow"; eb.textContent = `Vizin · plataforma de validação prévia · ${nome}`;
  wrap.appendChild(eb); wrap.appendChild(h1); if (lead) wrap.appendChild(lead);
  faixa.appendChild(wrap);
  document.querySelector("main").before(faixa);
}

document.addEventListener("DOMContentLoaded", () => {
  const atual = document.body.dataset.pagina || "";
  montarTopo(atual);
  montarFaixa(atual);
});
