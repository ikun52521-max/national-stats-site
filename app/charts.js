// Canvas chart helpers for the Aldoria statistics site.
// Every chart is drawn with the 2D canvas API, no library: line, bar,
// donut and paired-bar (age pyramid) charts, with axes, gridlines and
// value labels, sized to their container and re-drawn on resize.

const INK = "#17323a";
const GRID = "#d9e2e2";
const MUTED = "#5d7076";
const TEAL = "#0f766e";
const AMBER = "#d97706";
const SLATE = "#475569";
const SKY = "#0284c7";
const ROSE = "#be123c";
const GREEN = "#15803d";

export const PALETTE = [TEAL, AMBER, SKY, ROSE, GREEN, SLATE, "#7c3aed", "#0891b2"];

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function niceMax(values) {
  const m = Math.max(...values.map(Math.abs));
  if (m <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  const step = m / pow;
  const nice = step <= 1 ? 1 : step <= 2 ? 2 : step <= 2.5 ? 2.5 : step <= 5 ? 5 : 10;
  return nice * pow;
}

function drawAxes(ctx, x0, y0, x1, y1, yTicks, yLabel) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (const t of yTicks) {
    const y = y1 - (t.value / yTicks.max) * (y1 - y0);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(t.label, x0 - 6, y);
  }
  ctx.fillStyle = MUTED;
  ctx.textAlign = "left";
  ctx.fillText(yLabel, x0, y0 - 10);
}

export function lineChart(canvas, { labels, values, unit = "", color = TEAL, fill = true, decimals = 1 }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 52, padR = 14, padT = 26, padB = 28;
  const x0 = padL, x1 = w - padR, y0 = padT, y1 = h - padB;
  const min = Math.min(0, ...values);
  const max = niceMax(values.map((v) => v - min)) + min;
  const span = max - min || 1;
  const ticks = [];
  for (let i = 0; i <= 4; i++) {
    const v = min + (span * i) / 4;
    ticks.push({ value: v - min, label: v.toFixed(decimals) });
  }
  ticks.max = span;
  drawAxes(ctx, x0, y0, x1, y1, ticks, unit);
  const px = (i) => x0 + (i / (labels.length - 1)) * (x1 - x0);
  const py = (v) => y1 - ((v - min) / span) * (y1 - y0);
  ctx.strokeStyle = GRID;
  ctx.beginPath();
  ctx.moveTo(x0, y1);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  labels.forEach((lab, i) => {
    if (i % 2 === 0 || i === labels.length - 1) ctx.fillText(String(lab), px(i), y1 + 6);
  });
  if (fill) {
    ctx.beginPath();
    ctx.moveTo(px(0), py(values[0]));
    values.forEach((v, i) => ctx.lineTo(px(i), py(v)));
    ctx.lineTo(px(values.length - 1), y1);
    ctx.lineTo(px(0), y1);
    ctx.closePath();
    ctx.fillStyle = color + "22";
    ctx.fill();
  }
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.lineWidth = 1;
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(v), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.lineWidth = 1;
  });
  const last = values[values.length - 1];
  ctx.fillStyle = INK;
  ctx.font = "bold 13px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText(`${last.toFixed(decimals)}${unit}`, Math.min(px(values.length - 1) - 52, x1 - 60), py(last) - 8);
}

export function barChart(canvas, { labels, values, unit = "", color = TEAL, decimals = 1, horizontal = false }) {
  const { ctx, w, h } = setupCanvas(canvas);
  if (horizontal) return hBar(ctx, w, h, labels, values, unit, color, decimals);
  const padL = 52, padR = 14, padT = 26, padB = 28;
  const x0 = padL, x1 = w - padR, y0 = padT, y1 = h - padB;
  const max = niceMax(values);
  const ticks = [];
  for (let i = 0; i <= 4; i++) ticks.push({ value: (max * i) / 4, label: ((max * i) / 4).toFixed(decimals) });
  ticks.max = max;
  drawAxes(ctx, x0, y0, x1, y1, ticks, unit);
  const slot = (x1 - x0) / labels.length;
  const bw = Math.min(46, slot * 0.62);
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  values.forEach((v, i) => {
    const bx = x0 + slot * i + (slot - bw) / 2;
    const bh = (v / max) * (y1 - y0);
    ctx.fillStyle = color;
    ctx.fillRect(bx, y1 - bh, bw, bh);
    ctx.fillStyle = INK;
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText(v.toFixed(decimals), bx + bw / 2, y1 - bh - 15);
    ctx.fillStyle = MUTED;
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText(String(labels[i]), bx + bw / 2, y1 + 6);
  });
}

function hBar(ctx, w, h, labels, values, unit, color, decimals) {
  const padL = 150, padR = 64, padT = 10, padB = 10;
  const x0 = padL, x1 = w - padR, y0 = padT, y1 = h - padB;
  const max = niceMax(values);
  const rowH = (y1 - y0) / labels.length;
  const bh = Math.min(26, rowH * 0.6);
  ctx.font = "12px system-ui, sans-serif";
  values.forEach((v, i) => {
    const y = y0 + rowH * i + (rowH - bh) / 2;
    ctx.fillStyle = color;
    ctx.fillRect(x0, y, (v / max) * (x1 - x0), bh);
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(`${v.toLocaleString("en-GB", { maximumFractionDigits: decimals })}${unit}`, x0 + (v / max) * (x1 - x0) + 8, y + bh / 2);
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillText(String(labels[i]), x0 - 10, y + bh / 2);
  });
}

export function donutChart(canvas, { parts, unit = "%" }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const cx = w / 2, cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a = -Math.PI / 2;
  parts.forEach((p, i) => {
    const sweep = (p.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = "bold 15px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("100" + unit, cx, cy - 4);
  ctx.fillStyle = MUTED;
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillText("of GVA", cx, cy + 14);
}

export function pyramidChart(canvas, { bands }) {
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 8, padR = 8, padT = 24, padB = 22;
  const x0 = padL, x1 = w - padR, y0 = padT, y1 = h - padB;
  const mid = (x0 + x1) / 2;
  const max = Math.max(...bands.map((b) => Math.max(b.men, b.women)));
  const rowH = (y1 - y0) / bands.length;
  const bh = Math.max(4, rowH * 0.72);
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = MUTED;
  ctx.fillText("Men", mid - 70, 4);
  ctx.fillText("Women", mid + 70, 4);
  bands.forEach((b, i) => {
    const y = y0 + rowH * i + (rowH - bh) / 2;
    const mw = (b.men / max) * (mid - x0 - 34);
    const ww = (b.women / max) * (x1 - mid - 34);
    ctx.fillStyle = SKY;
    ctx.fillRect(mid - 34 - mw, y, mw, bh);
    ctx.fillStyle = ROSE;
    ctx.fillRect(mid + 34, y, ww, bh);
    ctx.fillStyle = INK;
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(b.band, mid, y + bh / 2);
  });
  ctx.fillStyle = MUTED;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("Thousands of people, 2025", mid, y1 + 4);
}

// Redraw every chart on the page (called after a view renders and on resize).
export function drawAllCharts() {
  document.querySelectorAll("canvas[data-chart]").forEach((c) => {
    const fn = window.__ansoCharts && window.__ansoCharts[c.dataset.chart];
    if (fn) fn(c);
  });
}
