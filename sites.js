// Website Templates folder and Game Hub. Links are set in config.js.
const SITES = [["atelier", "ATELIER NOIR", "Luxury architecture studio."], ["volt", "VOLT PERFORMANCE", "Fitness and performance training brand."], ["nexora", "NEXORA", "SaaS project management and analytics platform."], ["maison", "MAISON ÉLISE", "Fine dining restaurant."]];
const tile = (bg, mark) => svg(`<path fill="${bg}" d="M3 3h26v26H3z"/>${mark}`);
art.atelier = tile("#e8e2d6", '<path fill="#1b1b1b" d="M8 25V12l8-5 8 5v13h-5v-9h-6v9z"/>');
art.volt = tile("#191b19", '<path fill="#c6ff35" stroke="none" d="M17 5 8 18h7l-2 9 11-14h-7z"/>');
art.nexora = tile("#7555f7", '<path fill="#fff" stroke="none" d="M8 24V8h4l8 10V8h4v16h-4l-8-10v10z"/>');
art.maison = tile("#24231f", '<path fill="#b39a6a" stroke="none" d="M10 7h13v3h-9v4h7v3h-7v5h9v3H10z"/>');
const unset = '<p><strong>Link not set yet.</strong></p><p>Add the live address in <code>config.js</code>, then refresh.</p>';
SITES.forEach(([id, name]) => files[id] = [name, id, unset]);
files.gamehub[2] = unset;
SIZE.templates = [560, 460];
mount.templates = body => {
  body.innerHTML = '<div class="tools"><span class="path">Desktop / Website Templates</span></div><div class="grid sites"></div>';
  SITES.forEach(([id, , about]) => { const b = icon(id); b.classList.add("file"); b.append(el("em", "", about)); body.lastChild.append(b); });
  body.nextElementSibling.textContent = `${SITES.length} items. ${touch.matches || small.matches ? "Tap" : "Double-click"} to open in a new tab.`;
};
