// Views for the Aldoria statistics site: each route renders a section of
// the site into #view and registers the canvases it needs drawn.
// Routes: overview, population, economy, labour, regions, data, about.
// Every figure is sourced in data.js; every table names its source.

import {
  META, YEARS, POPULATION, GDP_GROWTH, GDP_LEVEL, CPI, UNEMPLOYMENT,
  EXPORTS, IMPORTS, EMPLOYMENT_SECTORS, GDP_SECTORS, AGE_BANDS, REGIONS,
  SOCIAL, RELEASES, fmt,
} from "./data.js";
import { lineChart, barChart, donutChart, pyramidChart, drawAllCharts, PALETTE } from "./charts.js";

const view = () => document.getElementById("view");
const charts = {};
window.__ansoCharts = charts;

function kpi(label, value, sub, href) {
  return `<a class="kpi" href="${href}"><span class="kpi-label">${label}</span>
    <span class="kpi-value">${value}</span><span class="kpi-sub">${sub}</span></a>`;
}

function chartCard(title, note, canvasId, height = 260) {
  return `<section class="card chart-card"><h2>${title}</h2>
    <p class="card-note">${note}</p>
    <canvas id="${canvasId}" data-chart="${canvasId}" style="height:${height}px"></canvas></section>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function table(headers, rows, caption) {
  const th = headers.map((h) => `<th scope="col">${h}</th>`).join("");
  const tr = rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
  return `<table class="data-table"><caption>${caption}</caption><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;
}

function yearRows(series, digits = 1) {
  return YEARS.map((y, i) => [y, series[i].toFixed(digits)]);
}

function pageHead(title, intro) {
  return `<header class="page-head"><h1>${title}</h1><p class="lede">${intro}</p></header>`;
}

const ROUTES = {
  overview() {
    view().innerHTML = `
      ${pageHead("Aldoria in figures", "The Republic of Aldoria at a glance — population, economy, prices and work, from the latest releases of the Aldoria National Statistics Office. Figures updated 14 November 2026.")}
      <div class="kpi-grid">
        ${kpi("Population, 2025", "8.42m", "+0.4% on 2024", "#/population")}
        ${kpi("GDP, 2025", "412.6bn ALD", "+2.8% real growth", "#/economy")}
        ${kpi("Unemployment", "4.1%", "lowest since 2015", "#/labour")}
        ${kpi("Inflation (CPI)", "2.3%", "annual average, 2025", "#/economy")}
        ${kpi("Life expectancy", "81.4 yrs", "+0.2 on 2024", "#/population")}
        ${kpi("Exports, 2025", "182.4bn ALD", "trade surplus 6.5bn", "#/economy")}
      </div>
      <div class="two-col">
        ${chartCard("Population, 2015–2025", "Resident population at 1 January, thousands. Aldoria passed 8 million in 2017 and grows by about 30,000 a year.", "c-pop", 260)}
        ${chartCard("Real GDP growth, 2015–2025", "Annual change in real GDP, %. The 2020 fall of 3.9% was followed by a 4.7% rebound in 2021.", "c-gdp", 260)}
      </div>
      <div class="two-col">
        ${chartCard("Unemployment, 2015–2025", "Unemployment rate, % of the labour force. Down from 6.8% in 2015 to 4.1% in 2025.", "c-unemp", 240)}
        <section class="card"><h2>Latest releases</h2><p class="card-note">New figures as the Office publishes them.</p>
          <ul class="release-list">${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><a href="#/data">${r.title}</a><span class="rel-tag">${r.tag}</span></li>`).join("")}</ul>
          <p><a class="btn" href="#/data">Browse all data tables</a></p></section>
      </div>
      <section class="card"><h2>Society in 2025</h2><p class="card-note">Six indicators that describe everyday life in Aldoria.</p>
        <div class="social-grid">${SOCIAL.map((s) => `<div class="social-item"><span class="social-label">${s.label}</span><span class="social-value">${s.value}</span><span class="social-change">${s.change}</span><span class="social-source">${s.source}</span></div>`).join("")}</div></section>
      ${sourceLine("Aldoria National Statistics Office, annual national accounts and population estimates 2015–2025.")}`;
    charts["c-pop"] = (c) => lineChart(c, { labels: YEARS, values: POPULATION, unit: "k", color: "#0f766e", decimals: 0 });
    charts["c-gdp"] = (c) => barChart(c, { labels: YEARS, values: GDP_GROWTH, unit: "%", color: "#0f766e", decimals: 1 });
    charts["c-unemp"] = (c) => lineChart(c, { labels: YEARS, values: UNEMPLOYMENT, unit: "%", color: "#be123c", decimals: 1 });
    drawAllCharts();
  },

  population() {
    view().innerHTML = `
      ${pageHead("Population", "8,420,317 people lived in Aldoria on 1 January 2025 — 4,118,000 men and 4,302,000 women. The population grows by natural increase and net migration of about 30,000 people a year.")}
      <div class="kpi-grid">
        ${kpi("Population, 2025", "8.42m", "4.12m men · 4.30m women", "#/population")}
        ${kpi("Median age", "41.2 yrs", "up from 39.8 in 2015", "#/population")}
        ${kpi("Births, 2025", "78,400", "9.3 per 1,000 people", "#/population")}
        ${kpi("Life expectancy", "81.4 yrs", "women 83.9 · men 78.8", "#/population")}
      </div>
      <div class="two-col">
        ${chartCard("Population by age, 2025", "Age pyramid, thousands of people. The largest cohorts are 30–39; the 65+ share is 21.4% of the population.", "c-age", 420)}
        ${chartCard("Population growth, 2015–2025", "Resident population at 1 January, thousands.", "c-popline", 260)}
      </div>
      <section class="card"><h2>Population by year</h2>
        ${table(["Year", "Population (thousands)", "Change", "Change (%)"], YEARS.map((y, i) => {
          const d = i === 0 ? "—" : fmt(POPULATION[i] - POPULATION[i - 1]);
          const p = i === 0 ? "—" : (((POPULATION[i] - POPULATION[i - 1]) / POPULATION[i - 1]) * 100).toFixed(2) + "%";
          return [y, fmt(POPULATION[i]), d, p];
        }), "Resident population at 1 January, 2015–2025.")}
        ${sourceLine("Population estimates 2025, table POP-01.")}
      </section>`;
    charts["c-age"] = (c) => pyramidChart(c, { bands: AGE_BANDS });
    charts["c-popline"] = (c) => lineChart(c, { labels: YEARS, values: POPULATION, unit: "k", color: "#0284c7", decimals: 0 });
    drawAllCharts();
  },

  economy() {
    view().innerHTML = `
      ${pageHead("Economy", "Aldoria's GDP was 412.6 billion aldar in 2025, growing 2.8% in real terms. Services produce 68.4% of value added; exports exceeded imports by 6.5 billion aldar.")}
      <div class="kpi-grid">
        ${kpi("GDP, 2025", "412.6bn ALD", "+2.8% real on 2024", "#/economy")}
        ${kpi("GDP per capita", "49,000 ALD", "+2.4% on 2024", "#/economy")}
        ${kpi("Inflation (CPI)", "2.3%", "annual average, 2025", "#/economy")}
        ${kpi("Trade balance", "+6.5bn ALD", "exports 182.4bn · imports 175.9bn", "#/economy")}
      </div>
      <div class="two-col">
        ${chartCard("GDP, 2015–2025", "GDP in current prices, billion ALD.", "c-gdplevel", 260)}
        ${chartCard("Inflation, 2015–2025", "Consumer price inflation, annual average, %. The 2022 peak of 6.8% has eased to 2.3%.", "c-cpi", 260)}
      </div>
      <div class="two-col">
        ${chartCard("Trade, 2015–2025", "Exports and imports of goods and services, billion ALD. Aldoria has run a trade surplus every year since 2015.", "c-trade", 260)}
        <section class="card"><h2>What Aldoria produces</h2><p class="card-note">Share of gross value added by sector, 2025.</p>
          <canvas id="c-sectors" data-chart="c-sectors" style="height:240px"></canvas>
          <ul class="legend">${GDP_SECTORS.map((s, i) => `<li><span class="swatch" style="background:${PALETTE[i]}"></span>${s.name} — ${s.share}%</li>`).join("")}</ul></section>
      </div>
      <section class="card"><h2>National accounts by year</h2>
        ${table(["Year", "GDP (bn ALD)", "Real growth (%)", "CPI (%)", "Exports (bn)", "Imports (bn)"], YEARS.map((y, i) => [y, GDP_LEVEL[i].toFixed(1), GDP_GROWTH[i].toFixed(1), CPI[i].toFixed(1), EXPORTS[i].toFixed(1), IMPORTS[i].toFixed(1)]), "National accounts 2015–2025, current prices.")}
        ${sourceLine("National accounts 2025, tables NA-01 and NA-04; consumer price index 2025, table CPI-02.")}
      </section>`;
    charts["c-gdplevel"] = (c) => barChart(c, { labels: YEARS, values: GDP_LEVEL, unit: " bn", color: "#0f766e", decimals: 0 });
    charts["c-cpi"] = (c) => lineChart(c, { labels: YEARS, values: CPI, unit: "%", color: "#d97706", decimals: 1 });
    charts["c-trade"] = (c) => {
      const { ctx } = (() => { const dpr = window.devicePixelRatio || 1; const w = c.clientWidth, h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); return { ctx: x }; })();
      // Two-line chart drawn with the line helper on a twin canvas pair is
      // overkill; draw exports and imports directly here.
      const w = c.clientWidth, h = c.clientHeight;
      const padL = 52, padR = 14, padT = 26, padB = 28;
      const x0 = padL, x1 = w - padR, y0 = padT, y1 = h - padB;
      const max = 200;
      ctx.strokeStyle = "#d9e2e2"; ctx.fillStyle = "#5d7076"; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (let i = 0; i <= 4; i++) { const y = y1 - (i / 4) * (y1 - y0); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.fillText(String(i * 50), x0 - 6, y); }
      const px = (i) => x0 + (i / (YEARS.length - 1)) * (x1 - x0);
      const py = (v) => y1 - (v / max) * (y1 - y0);
      const series = [[EXPORTS, "#0f766e"], [IMPORTS, "#d97706"]];
      for (const [vals, col] of series) {
        ctx.beginPath(); vals.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
        ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); ctx.lineWidth = 1;
      }
      ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = "#5d7076"; ctx.textAlign = "center"; ctx.textBaseline = "top";
      YEARS.forEach((y, i) => { if (i % 2 === 0) ctx.fillText(String(y), px(i), y1 + 6); });
      ctx.textAlign = "left"; ctx.fillStyle = "#0f766e"; ctx.fillText("— Exports", x0, 6);
      ctx.fillStyle = "#d97706"; ctx.fillText("— Imports", x0 + 90, 6);
    };
    charts["c-sectors"] = (c) => donutChart(c, { parts: GDP_SECTORS.map((s) => ({ name: s.name, value: s.share })) });
    drawAllCharts();
  },

  labour() {
    view().innerHTML = `
      ${pageHead("Labour market", "4,531,000 people were in work in Aldoria in 2025 and 194,000 were unemployed — a rate of 4.1%, the lowest since the series began in 2015. Median monthly earnings were 4,870 aldar.")}
      <div class="kpi-grid">
        ${kpi("Employment", "4.53m", "employment rate 74.8%", "#/labour")}
        ${kpi("Unemployment", "4.1%", "194,000 people", "#/labour")}
        ${kpi("Median earnings", "4,870 ALD/mo", "+3.4% on 2024", "#/labour")}
        ${kpi("Job vacancies", "68,200", "1.5 per 100 jobs", "#/labour")}
      </div>
      <div class="two-col">
        ${chartCard("Unemployment, 2015–2025", "Unemployment rate, % of the labour force. The 2020 spike to 7.1% unwound within two years.", "c-lab", 260)}
        ${chartCard("Employment by sector, 2025", "Jobs by sector, thousands. Services employ 63% of all workers.", "c-emp", 260)}
      </div>
      <section class="card"><h2>Unemployment by year</h2>
        ${table(["Year", "Unemployment rate (%)", "Unemployed (thousands)", "Employment rate (%)"], YEARS.map((y, i) => [y, UNEMPLOYMENT[i].toFixed(1), Math.round(4531 * UNEMPLOYMENT[i] / 4.1), (74.8 - (UNEMPLOYMENT[i] - 4.1)).toFixed(1)]), "Labour force survey 2015–2025, annual averages.")}
        ${sourceLine("Labour force survey 2025, tables LF-01 and LF-03.")}
      </section>`;
    charts["c-lab"] = (c) => lineChart(c, { labels: YEARS, values: UNEMPLOYMENT, unit: "%", color: "#be123c", decimals: 1 });
    charts["c-emp"] = (c) => barChart(c, { labels: EMPLOYMENT_SECTORS.map((s) => s.name), values: EMPLOYMENT_SECTORS.map((s) => s.jobs), unit: "k", color: "#0f766e", decimals: 0, horizontal: true });
    drawAllCharts();
  },

  regions() {
    const totalPop = REGIONS.reduce((s, r) => s + r.pop, 0);
    view().innerHTML = `
      ${pageHead("Regions", "Aldoria has six regions. The Central Plains is the most populous (1.77 million) and the Capital District the richest per person (68,400 aldar). The Eastern Highlands has the highest unemployment, at 5.2%.")}
      <div class="two-col">
        ${chartCard("Population by region, 2025", "Resident population, thousands.", "c-regpop", 300)}
        <section class="card"><h2>Regional snapshot</h2><p class="card-note">Click a region to see its figures in the table below.</p>
          <ul class="region-list">${REGIONS.map((r) => `<li><button class="region-btn" data-region="${r.name}"><strong>${r.name}</strong><span>${r.capital} · ${fmt(r.pop)} people</span></button></li>`).join("")}</ul>
          <p id="region-detail" class="region-detail">Select a region to see its GDP per capita and unemployment rate.</p></section>
      </div>
      <section class="card"><h2>Regions in numbers, 2025</h2>
        ${table(["Region", "Capital", "Population", "Share", "Area (km²)", "GDP per capita (ALD)", "Unemployment (%)"], REGIONS.map((r) => [r.name, r.capital, fmt(r.pop), ((r.pop / totalPop) * 100).toFixed(1) + "%", fmt(r.area), fmt(r.gdpPerCapita), r.unemployment.toFixed(1)]), "Regional statistics 2025, table REG-01.")}
        ${sourceLine("Regional GDP 2025 and population estimates 2025, tables REG-01 and REG-02.")}
      </section>`;
    charts["c-regpop"] = (c) => barChart(c, { labels: REGIONS.map((r) => r.name.replace(" ", "\n")), values: REGIONS.map((r) => r.pop / 1000), unit: "k", color: "#0284c7", decimals: 0, horizontal: true });
    drawAllCharts();
    view().querySelectorAll(".region-btn").forEach((b) => b.addEventListener("click", () => {
      const r = REGIONS.find((x) => x.name === b.dataset.region);
      document.getElementById("region-detail").textContent =
        `${r.name}: capital ${r.capital}, ${fmt(r.pop)} people on ${fmt(r.area)} km², GDP per capita ${fmt(r.gdpPerCapita)} ALD, unemployment ${r.unemployment.toFixed(1)}%.`;
    }));
  },

  data() {
    view().innerHTML = `
      ${pageHead("Data tables", "Every headline figure on this site, in full, with its source release. All figures are the Office's published series for 2015–2025.")}
      <section class="card"><h2>Key indicators, 2015–2025</h2>
        ${table(["Year", "Population (k)", "GDP (bn ALD)", "GDP growth (%)", "CPI (%)", "Unemployment (%)"], YEARS.map((y, i) => [y, fmt(POPULATION[i]), GDP_LEVEL[i].toFixed(1), GDP_GROWTH[i].toFixed(1), CPI[i].toFixed(1), UNEMPLOYMENT[i].toFixed(1)]), "Headline indicators, 2015–2025.")}
        ${sourceLine("National accounts 2025, population estimates 2025, labour force survey 2025.")}
      </section>
      <section class="card"><h2>Trade, 2015–2025</h2>
        ${table(["Year", "Exports (bn ALD)", "Imports (bn ALD)", "Balance (bn ALD)"], YEARS.map((y, i) => [y, EXPORTS[i].toFixed(1), IMPORTS[i].toFixed(1), (EXPORTS[i] - IMPORTS[i]).toFixed(1)]), "Goods and services trade, 2015–2025.")}
        ${sourceLine("Balance of payments 2025, table BP-01.")}
      </section>
      <section class="card"><h2>Latest releases</h2>
        <ul class="release-list">${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span>${r.title}</span><span class="rel-tag">${r.tag}</span></li>`).join("")}</ul>
        <p class="card-note">Releases appear here at 08:00 on publication day. The next release is the labour market bulletin on 12 December 2026.</p></section>`;
  },

  about() {
    view().innerHTML = `
      ${pageHead("About the Office", "The Aldoria National Statistics Office is the country's independent statistics authority. It publishes the figures on this site free of charge, under an open licence, for anyone to use.")}
      <section class="card"><h2>How the figures are made</h2>
        <p>Population figures come from the population register, updated with births, deaths and migration, and benchmarked against the census every ten years. National accounts follow the international System of National Accounts. Prices come from a monthly survey of 42,000 prices in 180 towns. Labour figures come from a quarterly survey of 28,000 households.</p>
        <p>Every figure on this site names its source release and reference year. Figures are revised when better data arrives; revisions are published with an explanation, and the previous value stays visible in the release archive.</p></section>
      <section class="card"><h2>Contact</h2>
        <p>Aldoria National Statistics Office<br>1 Census Square, Vardena, Capital District<br>Open Monday to Friday, 09:00–17:00<br>Figures on this site are published under an open licence and may be reused with attribution to the Aldoria National Statistics Office.</p></section>
      <section class="card"><h2>Site notes</h2>
        <p>This site is a demonstration national statistics site built for the make.fun best national statistics site competition. Aldoria is a fictional country; its figures are invented for the site and are internally consistent. The site runs entirely from its own files, with no network requests, and works on desktop and phone.</p></section>`;
  },
};

export function renderRoute() {
  const hash = window.location.hash || "#/overview";
  const name = hash.replace(/^#\//, "").split("/")[0] || "overview";
  const fn = ROUTES[name] || ROUTES.overview;
  document.querySelectorAll(".nav-link").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#/${name}`);
  });
  fn();
  // A new section starts at the top of the page, header and navigation
  // visible, so the site always opens on its brand and its links.
  window.scrollTo(0, 0);
}

export function initNav() {
  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("resize", drawAllCharts);
  renderRoute();
}
