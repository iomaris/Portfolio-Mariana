// Utilitários compartilhados pelas telas do laboratório.
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const uid = () => Math.random().toString(36).slice(2, 9);
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const brl = (n) => Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const num = (n, d = 0) => Number(n).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
export const dt = (iso) => new Date(iso + (iso.length === 10 ? "T12:00" : "")).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
export const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
export const today = () => new Date().toISOString().slice(0, 10);
export const addDays = (d, n) => { const x = new Date(d + "T12:00"); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

// Estado salvo no navegador. Em iframes sem acesso ao localStorage, fica só na memória.
export function store(key, seed) {
  const k = "lab:" + key;
  let data;
  try { data = JSON.parse(localStorage.getItem(k)); } catch { data = null; }
  if (data == null) data = typeof seed === "function" ? seed() : seed;
  return {
    get: () => data,
    set(v) { data = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} return v; },
    reset() { try { localStorage.removeItem(k); } catch {} data = typeof seed === "function" ? seed() : seed; return data; },
  };
}

let toastEl, toastT;
export function toast(msg) {
  toastEl ??= Object.assign(document.body.appendChild(document.createElement("div")), { className: "toast", role: "status" });
  toastEl.textContent = msg;
  toastEl.classList.add("on");
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove("on"), 2200);
}

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
export function countUp(el, to, fmt = (v) => num(v)) {
  const from = Number(el.dataset.v || 0);
  el.dataset.v = to;
  if (still) return (el.textContent = fmt(to));
  const t0 = performance.now(), dur = 900;
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Painel lateral: abre com o conteúdo dado e devolve a função para fechar.
export function sheet(title, html, onMount) {
  let veil = $(".veil"), sh = $(".sheet");
  if (!veil) {
    veil = document.body.appendChild(Object.assign(document.createElement("div"), { className: "veil" }));
    sh = document.body.appendChild(Object.assign(document.createElement("aside"), { className: "sheet" }));
    sh.setAttribute("role", "dialog");
    sh.setAttribute("aria-modal", "true");
  }
  sh.innerHTML = `<div class="row between" style="margin-bottom:18px"><h2 style="margin:0">${esc(title)}</h2><button class="icon" data-x aria-label="Fechar">✕</button></div>${html}`;
  const close = () => { veil.classList.remove("on"); sh.classList.remove("on"); document.removeEventListener("keydown", onKey); };
  const onKey = (e) => e.key === "Escape" && close();
  veil.onclick = close;
  $("[data-x]", sh).onclick = close;
  document.addEventListener("keydown", onKey);
  requestAnimationFrame(() => { veil.classList.add("on"); sh.classList.add("on"); $("input,select,textarea,button:not([data-x])", sh)?.focus({ preventScroll: true }); });
  onMount?.(sh, close);
  return close;
}

// Seletor segmentado com a pílula que desliza até o botão ativo.
export function seg(el, onChange) {
  const pill = el.appendChild(Object.assign(document.createElement("span"), { className: "pill" }));
  const move = (b) => { pill.style.left = b.offsetLeft + "px"; pill.style.width = b.offsetWidth + "px"; };
  const btns = $$("button", el);
  btns.forEach((b) => (b.onclick = () => { btns.forEach((x) => x.classList.toggle("on", x === b)); move(b); onChange(b.dataset.v); }));
  const on = btns.find((b) => b.classList.contains("on")) || btns[0];
  on.classList.add("on");
  requestAnimationFrame(() => move(on));
  addEventListener("resize", () => move(btns.find((b) => b.classList.contains("on"))));
}

// Gráficos em SVG, desenhados com animação.
export function lineChart(values, { w = 600, h = 180, labels = [] } = {}) {
  if (!values.length) return "";
  const max = Math.max(...values), min = Math.min(...values), pad = 6;
  const x = (i) => (values.length === 1 ? w / 2 : (i / (values.length - 1)) * w);
  const y = (v) => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const len = Math.ceil(values.reduce((s, v, i) => (i ? s + Math.hypot(x(i) - x(i - 1), y(v) - y(values[i - 1])) : 0), 0)) + 10;
  const area = `${d} L${w} ${h} L0 ${h} Z`;
  const lab = labels.map((l, i) => `<text x="${x(i)}" y="${h + 18}" text-anchor="middle" font-size="11" style="fill:var(--muted)">${esc(l)}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h + (labels.length ? 24 : 0)}" role="img" aria-label="Gráfico de linha">
    <defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".18"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#lg)" class="pop"/>
    <path d="${d}" fill="none" style="stroke:var(--accent);--len:${len}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" class="draw"/>
    <circle cx="${x(values.length - 1)}" cy="${y(values.at(-1))}" r="4.5" style="fill:var(--accent);animation-delay:1.2s" class="pop"/>${lab}</svg>`;
}

export function barChart(items, { w = 600, h = 180, fmt = (v) => num(v) } = {}) {
  if (!items.length) return "";
  const max = Math.max(...items.map((i) => i.v), 1), gap = 12, bw = (w - gap * (items.length - 1)) / items.length;
  return `<svg viewBox="0 0 ${w} ${h + 40}" role="img" aria-label="Gráfico de barras">${items.map((it, i) => {
    const bh = Math.max(2, (it.v / max) * h), x = i * (bw + gap);
    return `<g><rect class="grow" x="${x}" y="${h - bh}" width="${bw}" height="${bh}" rx="6" style="--i:${i};fill:${it.c || "var(--accent)"}"/>
      <text x="${x + bw / 2}" y="${h + 18}" text-anchor="middle" font-size="11" style="fill:var(--muted)">${esc(it.l)}</text>
      <text x="${x + bw / 2}" y="${h - bh - 8}" text-anchor="middle" font-size="11" font-weight="700" class="pop" style="fill:var(--ink);animation-delay:${0.5 + i * 0.06}s">${esc(fmt(it.v))}</text></g>`;
  }).join("")}</svg>`;
}

export function donut(parts, { size = 160, stroke = 22 } = {}) {
  const total = parts.reduce((s, p) => s + p.v, 0) || 1, r = (size - stroke) / 2, c = 2 * Math.PI * r;
  let acc = 0;
  const shades = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Gráfico de rosca"><g transform="rotate(-90 ${size / 2} ${size / 2})">${parts.map((p, i) => {
    const len = (p.v / total) * c, off = acc; acc += len;
    return `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${stroke}" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-off}" class="pop" style="stroke:${p.c || shades[i % 5]};animation-delay:${i * 0.08}s"/>`;
  }).join("")}</g></svg>`;
}

export const shades = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];
