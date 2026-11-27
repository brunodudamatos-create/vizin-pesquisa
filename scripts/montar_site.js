#!/usr/bin/env node
/*
 * Vizin — Montagem dos dados do site
 * Versão: v2.0 (2026-11-27)
 * Histórico de mudanças:
 *   v2.0 (2026-11-27) Publica só os dados das páginas do site (cenário, diagnóstico e IBGE). Não publica mais prompts, respostas brutas e resultados.
 *   v1.x (2026-11-04 a 2026-11-05) Criação e ajustes.
 * Roda sozinho no Vercel (buildCommand) e também no computador: node scripts/montar_site.js
 */
const fs = require("fs");
const path = require("path");

const RAIZ = path.resolve(__dirname, "..");
const DESTINO = path.join(RAIZ, "site", "data");

fs.rmSync(DESTINO, { recursive: true, force: true });
fs.mkdirSync(path.join(DESTINO, "dados"), { recursive: true });

const ARQUIVOS = ["cenario_multiagente.json", "diagnostico_presenca.json", "ibge_resumo.json"];
for (const nome of ARQUIVOS) {
  const origem = path.join(RAIZ, "dados", nome);
  if (fs.existsSync(origem)) fs.copyFileSync(origem, path.join(DESTINO, "dados", nome));
}
console.log("Site montado. Dados publicados: " + ARQUIVOS.join(", "));
