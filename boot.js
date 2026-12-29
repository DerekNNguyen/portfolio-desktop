// Startup sequence: once per browser tab, replayed only by "Restart" in the menu.
function boot(force) {
  let seen = false;
  try { seen = sessionStorage.getItem("booted"); sessionStorage.setItem("booted", "1"); } catch {}
  if ((seen && !force) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const screen = el("div", "", `<h2>Derek Nguyen OS</h2><p>Starting your visit…</p><div class="load" aria-hidden="true"><i></i></div><button class="key">Skip</button>`);
  screen.id = "boot";
  screen.setAttribute("role", "dialog");
  screen.setAttribute("aria-label", "Starting up");
  const behind = [$("#desk"), $("#bar")];
  behind.forEach(x => x.inert = true);
  document.body.append(screen);
  const done = () => {
    clearTimeout(timer);
    removeEventListener("keydown", esc, true);
    behind.forEach(x => x.inert = false);
    screen.classList.add("done");
    setTimeout(() => { screen.remove(); $("#start").focus({ preventScroll: true }); }, 350);
  };
  const esc = e => { if (e.key === "Escape") { e.stopPropagation(); done(); } };
  const timer = setTimeout(done, 2600);
  addEventListener("keydown", esc, true);
  screen.querySelector("button").onclick = done;
  screen.querySelector("button").focus();
}
boot();
