// Portfolio content lives here. Live site links are in config.js.
const EMAIL = "dereknnguyenn@gmail.com";
const LINKEDIN = "https://linkedin.com/in/derek-nguyen-63574a260";
const WEB = "HTML, CSS, JavaScript";
const PROJECTS = [ // [name, config.js key, category, summary, what's in it, technologies]
  ["ATELIER NOIR", "atelier", "Website concept, architecture", "A fictional luxury architecture studio.", "A minimalist editorial design in black, white and warm neutrals.", ""],
  ["VOLT PERFORMANCE", "volt", "Website concept, fitness", "A fictional performance training brand.", "A bold dark design with program layouts, a mobile menu and a demo inquiry form.", WEB],
  ["NEXORA", "nexora", "Website concept, SaaS", "A fictional project management and analytics platform.", "A marketing site with coded dashboard previews, date range switching and selectable pricing.", WEB],
  ["MAISON ÉLISE", "maison", "Website concept, restaurant", "A fictional fine dining restaurant.", "An editorial design with a full menu page, photo gallery and demo reservation form.", WEB],
  ["GAME HUB", "gamehub", "Browser games", "A home for my browser-based games.", "A static site that organizes games into categories and links to each one.", "Vite, JavaScript"]
].map(([name, key, category, summary, overview, technologies]) => ({ name, key, category, summary, overview, technologies }));
const SERVICES = [
  ["Website design and development", "I plan and build websites around what a business or project needs to show."],
  ["Responsive websites", "I build layouts that adapt to phones, tablets and desktops."],
  ["Front-end development", "I work with HTML, CSS and JavaScript to turn a design into a working page."],
  ["Interactive web experiences", "Menus, galleries, form checks, small tools and browser games."],
  ["Website customization", "Updates to the content, layout and styling of a site."]];
const TIMELINE = [
  ["Independent Client Consultant / Freelancer", "Self-Employed", "January 2026 – Present", ["Worked with clients across late-night and irregular hours.", "Managed client communication, scheduling, and issue resolution independently.", "Maintained accurate records and daily logs."]],
  ["Customer Scheduling & Digital Assistant", "Quirk Auto Dealers", "January 2025 – December 2025", ["Responded to customer inquiries and scheduled appointments.", "Maintained customer records, reservations, and activity logs.", "Managed outreach and follow-ups involving over 100 inquiries per day."]],
  ["Customer & CRM Support Specialist", "222", "January 2024 – December 2024", ["Supported customers through phone, email, and chat.", "Assisted with account balances, renewals, and service upgrades.", "Created standard operating procedures and maintained support documentation."]],
  ["Server", "The Boiling Crab", "December 2023 – December 2024", ["Provided hospitality in a high-volume restaurant environment.", "Managed payments and reconciled transactions.", "Resolved customer concerns and trained new team members."]],
  ["Host / Busser / To-Go Cashier", "The Boiling Crab", "December 2021 – December 2023", ["Welcomed guests and managed lobby arrivals.", "Handled to-go payments and registers.", "Maintained clean and organized guest areas."]]];
const SKILLS = ["Microsoft 365 (Excel, Word, Outlook)", "Salesforce", "Zendesk", "VinSolutions", "Data entry", "Customer support", "Scheduling", "Guest services", "Conflict resolution", "Cash and POS reconciliation"];
const chips = `<ul class="chips">${SKILLS.map(s => `<li>${s}</li>`).join("")}</ul>`;
const jobs = `<ol class="time">${TIMELINE.map(([role, org, dates, points]) => `<li><small>${dates}</small><h3>${role}</h3><p><strong>${org}</strong></p><ul class="duties">${points.map(p => `<li>${p}</li>`).join("")}</ul></li>`).join("")}</ol>`;
const contactLinks = `<p><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">LinkedIn profile</a><br>Las Vegas, Nevada</p>`;

const SIZE = { about: [620, 450], projects: [740, 500], services: [640, 420], experience: [580, 500], resume: [560, 580], contact: [560, 560], trash: [420, 340], case: [760, 540] };
const set = (id, html) => files[id][2] = html;
const all = (root, s) => [...root.querySelectorAll(s)];
const tabs = (root, buttons, panels) => buttons.forEach((b, i) => b.onclick = () => buttons.forEach((x, j) => { x.setAttribute("aria-pressed", i === j); panels[j].hidden = i !== j; }));
const picker = (cls, items) => `<div class="${cls}"><nav>${items.map(([t], i) => `<button class="key" aria-pressed="${!i}">${t}</button>`).join("")}</nav><div>${items.map(([t, h], i) => `<section ${i ? "hidden" : ""}><h3>${t}</h3>${h}</section>`).join("")}</div></div>`;

set("about", `<header class="profile"><div class="face">${art.about}</div><div><h3>Derek Nguyen</h3><p>Computer Science student in Las Vegas, Nevada</p></div></header>` + picker("tabbed", [
  ["Introduction", "<p>Hi, I’m Derek. I’m working toward a B.S. in Computer Science at UNLV, and I’m interested in software engineering and building digital experiences that are useful.</p><p>This desktop is where I keep my projects. Open a few and have a look around.</p>"],
  ["Background", "<p>Before and alongside my studies, I’ve worked in customer support, scheduling, hospitality, independent work and digital administration. Much of it has been about communicating clearly, keeping accurate records and sorting out problems.</p>"],
  ["Interests", "<p>Software engineering, technology, websites and browser games.</p>"],
  ["Skills", chips]]));
set("services", picker("split", SERVICES.map(([t, d]) => [t, `<p>${d}</p><p><button class="key go">Ask about this</button></p>`])));
set("experience", jobs);
set("resume", `<div class="paper"><h3>Derek Nguyen</h3><p>Las Vegas, Nevada</p>${contactLinks}<h4>Education</h4><p><strong>B.S. Computer Science (In Progress)</strong><br>University of Nevada, Las Vegas</p><h4>Work experience</h4>${jobs}<h4>Skills</h4>${chips}<h4>Certifications</h4><p>CPR Certified (ready to renew upon hire)<br>Intercultural Skills, Global Career Accelerator</p></div>`);
set("contact", `${contactLinks}<p class="note">This form checks your message and opens it as a draft in your email app. Nothing is sent until you send it there.</p><form novalidate>${["Name", "Email", "Subject", "Message"].map(f => `<label>${f}${f === "Message" ? `<textarea name="${f}" rows="3"></textarea>` : `<input name="${f}" type="${f === "Email" ? "email" : "text"}">`}<small id="err-${f}"></small></label>`).join("")}<button class="key">Open email draft</button><p role="status"></p></form>`);
set("trash", `<div class="tools"><button class="key" disabled>Empty Trash</button></div><div class="empty">${art.trash}<p>Trash is empty.</p></div>`);
PROJECTS.forEach((p, i) => {
  const part = (label, value) => value ? `<section><dt>${label}</dt><dd>${value}</dd></section>` : "";
  files["p" + (i + 1)] = [p.name, "doc", `<div class="tools"><button class="key back">← All projects</button><span class="path">My Projects / ${p.name}</span><button class="key" data-go="${i}" ${i ? "" : "disabled"}>Previous</button><button class="key" data-go="${i + 2}" ${i < PROJECTS.length - 1 ? "" : "disabled"}>Next</button></div><h3>${p.name}</h3><p>${p.summary}</p><dl class="case">${part("Category", p.category)}${part("What’s in it", p.overview)}${part("Technologies", p.technologies)}</dl><p class="live"></p>`];
});

const mount = {
  projects(body) {
    body.innerHTML = `<div class="tools"><span class="path">My Projects</span></div><div class="grid sites"></div>`;
    PROJECTS.forEach((p, i) => { const b = icon("p" + (i + 1)); b.classList.add("file"); b.innerHTML = `${art[p.key]}<span>${p.name}</span><em>${p.summary}</em>`; body.lastChild.append(b); });
    if (!PROJECTS.length) body.innerHTML = "<p class='empty'>No projects yet.</p>";
    body.nextElementSibling.textContent = `${PROJECTS.length} items. ${touch.matches || small.matches ? "Tap" : "Double-click"} to open.`;
  },
  about: body => tabs(body, all(body, "nav button"), all(body, "section")),
  services(body) { this.about(body); all(body, ".go").forEach(b => b.onclick = () => launch("contact")); },
  contact(body) {
    const form = body.querySelector("form"), status = form.querySelector("[role=status]");
    const check = f => {
      const v = f.value.trim(), msg = !v ? `Enter your ${f.name.toLowerCase()}.` : f.name === "Email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter an address like name@site.com." : "";
      f.setAttribute("aria-invalid", !!msg); f.setAttribute("aria-describedby", "err-" + f.name); f.nextElementSibling.textContent = msg;
      return !msg;
    };
    const fields = all(form, "input,textarea");
    fields.forEach(f => f.oninput = () => { status.textContent = ""; if (f.getAttribute("aria-invalid") === "true") check(f); });
    form.onsubmit = e => {
      e.preventDefault();
      const bad = fields.filter(f => !check(f));
      status.className = bad.length ? "bad" : "good";
      status.textContent = bad.length ? "Please fix the fields marked above." : "Opening a draft in your email app. Send it from there.";
      const [name, from, subject, message] = fields.map(f => f.value.trim());
      if (!bad.length) location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name} (${from})`)}`;
      bad[0]?.focus();
    };
  }
};
PROJECTS.forEach((p, i) => mount["p" + (i + 1)] = body => {
  const p = PROJECTS[i], url = LINKS[p.key];
  body.querySelector(".live").innerHTML = url?.startsWith("https://") ? `<a href="${url}" target="_blank" rel="noopener noreferrer">Open the live site</a>` : "Live link coming soon.";
  body.querySelector(".back").onclick = () => launch("projects");
  all(body, "[data-go]").forEach(b => b.onclick = () => launch("p" + b.dataset.go));
});
