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
// Largura do desenho perto da largura real: o texto do gráfico não encolhe no celular.
const chartW = () => Math.round(Math.min(600, Math.max(300, innerWidth - 80)));

export function lineChart(values, { w = chartW(), h = 180, labels = [] } = {}) {
  if (!values.length) return "";
  const max = Math.max(...values), min = Math.min(...values), pad = 6;
  const x = (i) => (values.length === 1 ? w / 2 : (i / (values.length - 1)) * w);
  const y = (v) => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const len = Math.ceil(values.reduce((s, v, i) => (i ? s + Math.hypot(x(i) - x(i - 1), y(v) - y(values[i - 1])) : 0), 0)) + 10;
  const area = `${d} L${w} ${h} L0 ${h} Z`;
  // Rótulos: menos rótulos quando o gráfico é estreito; o primeiro e o último não saem da borda.
  const idx = labels.map((l, i) => (l ? i : -1)).filter((i) => i >= 0);
  let k = 1;
  while ((idx.length / k) * 64 > w) k++;
  const keep = new Set(idx.filter((_, n) => n % k === 0));
  const anchor = (i) => (x(i) < 30 ? "start" : x(i) > w - 30 ? "end" : "middle");
  const lab = [...keep].map((i) => `<text x="${x(i)}" y="${h + 18}" text-anchor="${anchor(i)}" font-size="11" style="fill:var(--muted)">${esc(labels[i])}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h + (labels.length ? 24 : 0)}" role="img" aria-label="Gráfico de linha" style="overflow:visible">
    <defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".18"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#lg)" class="pop"/>
    <path d="${d}" fill="none" style="stroke:var(--accent);--len:${len}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" class="draw"/>
    <circle cx="${x(values.length - 1)}" cy="${y(values.at(-1))}" r="4.5" style="fill:var(--accent);animation-delay:1.2s" class="pop"/>${lab}</svg>`;
}

export function barChart(items, { w = chartW(), h = 180, fmt = (v) => num(v) } = {}) {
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

// Ícones de linha (24×24, traço herda a cor do texto).
const ICONS = {
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.8 8.3 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r=".5"/><circle cx="16" cy="14.5" r=".5"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  health: '<path d="M12 20s-8-4.5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.5 12 20 12 20z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  dot: '<circle cx="12" cy="12" r="3"/>',
  layout: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
};
export const icon = (name, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.dot}</svg>`;

// Números dos cartões nunca vazam: se não cabem, a fonte diminui até caber.
const fitStat = (el) => {
  el.style.fontSize = "";
  let size = parseFloat(getComputedStyle(el).fontSize);
  while (el.scrollWidth > el.clientWidth + 1 && size > 14) el.style.fontSize = `${--size}px`;
};
let fitQueued = false;
const fitAll = () => {
  if (fitQueued) return;
  fitQueued = true;
  requestAnimationFrame(() => {
    fitQueued = false;
    // Cartões lado a lado ficam com o mesmo tamanho de número: o do que precisou diminuir mais.
    const groups = new Map();
    document.querySelectorAll(".stat b").forEach((b) => { fitStat(b); const g = b.closest(".stat").parentElement; groups.set(g, [...(groups.get(g) || []), b]); });
    groups.forEach((bs) => { const min = Math.min(...bs.map((b) => parseFloat(getComputedStyle(b).fontSize))); bs.forEach((b) => (b.style.fontSize = `${min}px`)); });
  });
};
new MutationObserver(fitAll).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
addEventListener("resize", fitAll);
document.fonts?.ready.then(fitAll);
