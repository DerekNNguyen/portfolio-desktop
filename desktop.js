const $ = s => document.querySelector(s);
const el = (tag, cls, html = "") => Object.assign(document.createElement(tag), { className: cls || "", innerHTML: html });
const svg = d => `<svg viewBox="0 0 32 32" aria-hidden="true" shape-rendering="crispEdges" stroke="#1b1530">${d}</svg>`;
const sheet = d => svg('<path fill="#fff" d="M6 2h15l6 6v22H6z"/><path fill="#cbc6d3" d="M21 2v6h6z"/>' + d);
const art = {
  about: svg('<path fill="#cbc6d3" d="M4 3h24v19H4z"/><path fill="#3b2a78" d="M7 6h18v13H7z"/><path fill="#ffb35c" stroke="none" d="M13 8h6v5h-6zM10 15h12v4H10z"/><path fill="#cbc6d3" d="M12 22h8v4h-8zM6 26h20v4H6z"/>'),
  folder: svg('<path fill="#e89a3c" d="M2 6h11l3 4h14v18H2z"/><path fill="#ffd17a" d="M2 13h28v15H2z"/>'),
  services: svg('<path fill="none" stroke-width="2" d="M11 10V5h10v5"/><path fill="#c25570" d="M3 10h26v18H3z"/><path fill="#ffd17a" d="M3 17h26v3H3zM13 15h6v7h-6z"/>'),
  experience: svg('<path fill="#3b2a78" d="M6 3h20v26H6z"/><path fill="#fff" d="M10 7h12v6H10z"/><path stroke="#ffb35c" d="M9 3v26"/>'),
  doc: sheet('<path d="M9 13h15M9 18h15M9 23h10"/>'),
  resume: sheet('<path fill="#ee8a63" d="M9 8h7v8H9z"/><path d="M19 12h5M9 20h15M9 24h15"/>'),
  mail: svg('<path fill="#fff" d="M3 7h26v19H3z"/><path fill="none" d="m3 7 13 11L29 7"/><path fill="#c25570" d="M22 10h4v4h-4z"/>'),
  gamehub: svg('<path fill="#936bff" d="M6 9h20v3h3v4h2v10h-7v-4H8v4H1V16h2v-4h3z"/><path fill="#fff" stroke="none" d="M8 13h3v3h3v3h-3v3H8v-3H5v-3h3z"/><path fill="#ffd17a" d="M21 13h3v3h-3zM25 17h3v3h-3z"/>'),
  trash: svg('<path fill="#cbc6d3" d="M8 9h16l-2 21H10z"/><path fill="#fff" d="M5 6h22v3H5zM12 3h8v3h-8z"/><path d="M13 13v13M19 13v13"/>')
};
// id: [title, icon, content]. Edit files here.
const files = {
  about: ["About Me", "about", ""],
  projects: ["My Projects", "folder", ""],
  services: ["Services", "services", ""],
  experience: ["Experience", "experience", ""],
  resume: ["Resume", "resume", ""],
  contact: ["Contact Me", "mail", ""],
  templates: ["Website Templates", "folder", ""],
  gamehub: ["Game Hub", "gamehub", ""],
  trash: ["Trash", "trash", "<p>Trash is empty.</p>"]
};
const desk = $("#desk"), ctx = $("#ctx"), open = new Map();
const small = matchMedia("(max-width:700px)"), touch = matchMedia("(pointer:coarse)");
let z = 1, count = 0;

function icon(id) {
  const [title, kind] = files[id];
  const b = el("button", "icon", art[kind] + `<span>${title}</span>`);
  b.dataset.id = id;
  b.onclick = e => {
    document.querySelectorAll(".icon.sel").forEach(i => i.classList.remove("sel"));
    b.classList.add("sel");
    if (e.detail === 0 || touch.matches || small.matches) launch(id);
  };
  b.ondblclick = () => launch(id);
  return b;
}

const visible = () => [...open.values()].filter(w => !w.win.hidden);
function refresh() {
  const top = visible().sort((a, b) => b.win.style.zIndex - a.win.style.zIndex)[0];
  open.forEach(w => {
    w.win.classList.toggle("active", w === top);
    w.task.setAttribute("aria-pressed", w === top);
  });
}
function focusWin(w) {
  clearTimeout(w.t);
  w.win.classList.remove("mini");
  w.win.hidden = false;
  w.win.classList.remove("out");
  w.win.style.zIndex = ++z;
  refresh();
}
function hide(w, then, cls = "out") {
  clearTimeout(w.t);
  w.win.classList.add(cls);
  w.t = setTimeout(() => { then(); refresh(); }, 150);
}
const minimize = w => hide(w, () => { w.win.hidden = true; w.task.focus(); }, "mini");
const close = id => { const w = open.get(id); if (w) hide(w, () => { w.win.remove(); w.task.remove(); open.delete(id); refresh(); (visible().find(v => v.win.classList.contains("active"))?.win || document.querySelector(`#icons [data-id=${id}]`) || $("#start")).focus(); }); };
function clamp(win, x, y) {
  win.style.left = Math.max(80 - win.offsetWidth, Math.min(x, desk.clientWidth - 80)) + "px";
  win.style.top = Math.max(0, Math.min(y, desk.clientHeight - 40)) + "px";
}
function drag(handle, win, start) {
  handle.onpointerdown = e => {
    if (e.button || e.target.closest("button") || small.matches || win.classList.contains("max")) return;
    const move = start(e.clientX, e.clientY);
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = m => move(m.clientX, m.clientY);
    handle.onlostpointercapture = () => handle.onpointermove = null;
  };
}

let opened = "", openedAt = 0;
function launch(id) {
  const url = typeof LINKS === "object" ? LINKS[id] : "";
  if (url?.startsWith("https://")) { // external site: new tab, no window
    if (opened !== id || Date.now() - openedAt > 800) window.open(url, "_blank", "noopener,noreferrer");
    opened = id; openedAt = Date.now(); return;
  }
  if (open.has(id)) { const w = open.get(id); focusWin(w); w.win.focus(); return; }
  const [title] = files[id];
  const win = el("section", "win", `<div class="title" tabindex="0" title="Drag, or use arrow keys to move"><h2>${title}</h2><button class="mn" aria-label="Minimize">_</button><button class="mx" aria-label="Maximize">□</button><button class="cl" aria-label="Close">×</button></div><div class="body">${files[id][2]}</div><div class="status">Ready</div><div class="grip"></div>`);
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", title);
  win.tabIndex = -1;
  const task = el("button", "", title), w = { win, task }, offset = (count++ % 6) * 32;
  open.set(id, w);
  $("#windows").append(win);
  $("#tasks").append(task);
  mount[id]?.(win.querySelector(".body"));
  win.style.width = Math.min((SIZE[id] || SIZE.case)[0], desk.clientWidth - 20) + "px";
  win.style.height = Math.min((SIZE[id] || SIZE.case)[1], desk.clientHeight - 20) + "px";
  clamp(win, Math.max(0, Math.min(140 + offset, desk.clientWidth - win.offsetWidth - 10)), Math.max(0, Math.min(30 + offset, desk.clientHeight - win.offsetHeight - 10)));
  const bar = win.querySelector(".title"), mx = win.querySelector(".mx");
  const toggleMax = () => mx.setAttribute("aria-label", win.classList.toggle("max") ? "Restore" : "Maximize");
  win.addEventListener("pointerdown", () => focusWin(w));
  win.addEventListener("focusin", () => { if (!win.classList.contains("out")) focusWin(w); });
  win.querySelector(".mn").onclick = () => minimize(w);
  mx.onclick = toggleMax;
  win.querySelector(".cl").onclick = () => close(id);
  bar.ondblclick = e => { if (!e.target.closest("button") && !small.matches) toggleMax(); };
  bar.onkeydown = e => {
    const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    if (d && !small.matches && !win.classList.contains("max")) { e.preventDefault(); clamp(win, win.offsetLeft + d[0], win.offsetTop + d[1]); }
  };
  drag(bar, win, (x, y) => { const l = win.offsetLeft, t = win.offsetTop; return (nx, ny) => clamp(win, l + nx - x, t + ny - y); });
  drag(win.querySelector(".grip"), win, (x, y) => {
    const wd = win.offsetWidth, h = win.offsetHeight;
    return (nx, ny) => {
      win.style.width = Math.min(wd + nx - x, desk.clientWidth - win.offsetLeft) + "px";
      win.style.height = Math.min(h + ny - y, desk.clientHeight - win.offsetTop) + "px";
    };
  });
  task.onclick = () => win.hidden || win.classList.contains("mini") || !win.classList.contains("active") ? (focusWin(w), win.focus()) : minimize(w);
  focusWin(w);
  win.focus();
}

Object.keys(files).slice(0, 9).forEach(id => { const li = el("li"); li.append(icon(id)); $("#icons").append(li); });

const start = $("#start");
const hideMenu = () => { ctx.hidden = true; start.setAttribute("aria-expanded", "false"); };
function menu(items, x, y, cls = "") {
  hideMenu();
  ctx.className = cls;
  ctx.replaceChildren(...items.map(([label, run, pic = ""]) => { const b = el("button", "", pic + label); b.setAttribute("role", "menuitem"); b.onclick = () => { hideMenu(); run(); }; return b; }));
  ctx.hidden = false;
  ctx.style.left = Math.max(0, Math.min(x, desk.clientWidth - ctx.offsetWidth)) + "px";
  ctx.style.top = Math.max(0, Math.min(y, desk.clientHeight - ctx.offsetHeight)) + "px";
  ctx.firstChild.focus();
}
desk.oncontextmenu = e => {
  if (e.target.closest(".win")) return;
  e.preventDefault();
  const id = e.target.closest(".icon")?.dataset.id, r = desk.getBoundingClientRect();
  menu(id ? [["Open", () => launch(id)]] : [["Open My Projects", () => launch("projects")], ["Minimize all", () => visible().forEach(minimize)], ["Close all", () => [...open.keys()].forEach(close)]], e.clientX - r.left, e.clientY - r.top);
};
start.onclick = () => {
  if (!ctx.hidden && start.getAttribute("aria-expanded") === "true") return hideMenu();
  menu([...Object.keys(files).slice(0, 9).map(id => [files[id][0], () => launch(id), art[files[id][1]]]), ["Minimize all", () => visible().forEach(minimize)], ["Close all", () => [...open.keys()].forEach(close)], ["Restart", () => { [...open.keys()].forEach(close); setTimeout(() => boot(true), 200); }]], 0, desk.clientHeight, "start");
  start.setAttribute("aria-expanded", "true");
};
addEventListener("pointerdown", e => { if (!ctx.contains(e.target) && !start.contains(e.target)) hideMenu(); });
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!ctx.hidden) { hideMenu(); start.focus(); return; }
  if (e.target.matches("input,textarea")) { e.target.closest(".win").focus(); return; }
  const active = [...open].find(([, w]) => w.win.classList.contains("active"));
  if (active) close(active[0]);
});
addEventListener("resize", () => visible().forEach(w => clamp(w.win, w.win.offsetLeft, w.win.offsetTop)));
const tick = () => { const now = new Date(); $("#clock").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); $("#clock").title = now.toDateString(); };
tick(); setInterval(tick, 1000);
ctx.addEventListener("keydown", e => {
  const b = [...ctx.children], i = b.indexOf(document.activeElement);
  const n = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key];
  if (n === undefined) return;
  e.preventDefault(); b.at(n % b.length).focus();
});
