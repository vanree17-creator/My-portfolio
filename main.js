// main.js — reads CONTENT (from contents.js) and builds the page.
// You do not need to edit this file.

const C = CONTENT;
const $ = (id) => document.getElementById(id);

// Escape text so characters like < or & show correctly and safely.
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
));

// A link that opens in a new tab (used for external sites).
const extLink = (url, label, cls = "") =>
  `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;

// ---- Header and Home ----
$("brand").textContent = C.brand || C.name;
$("greeting").textContent = C.greeting;
$("name").textContent = C.name;
$("title").textContent = C.title;
$("shortBio").textContent = C.shortBio;
document.title = `${C.name} · Portfolio`;

// Photo fills the right half of Home; without one, a soft panel with initials is shown.
if (C.photo) {
  $("avatar").innerHTML = `<img src="${esc(C.photo)}" alt="Photo of ${esc(C.name)}">`;
  $("avatar").querySelector("img").style.objectPosition = C.photoFocus || "center 15%";
} else {
  const parts = C.name.replace(/^Dr\.?\s*/, "").split(" ");
  $("avatar").innerHTML = `<span class="initials">${esc((parts[0][0] + (parts[1] || " ")[0]).toUpperCase())}</span>`;
}

// Round icons. Each icon is a small SVG drawing (no extra files needed).
const ICONS = {
  LinkedIn: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5z"/>',
  ResearchGate: '<path d="M3 3h18v18H3V3zm4 4v10h2.2v-4h1.3l2.2 4h2.5l-2.5-4.4A3 3 0 0 0 11.2 7H7zm2.2 1.9h1.8a1.1 1.1 0 0 1 0 2.2H9.2V8.9z"/>',
  ORCID: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.2 7a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM7.4 10h1.6v7H7.4v-7zm3.2 0h2.8a3.5 3.5 0 0 1 0 7h-2.8v-7zm1.6 1.4v4.2h1.1a2.1 2.1 0 0 0 0-4.2h-1.1z"/>',
  X: '<path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.4L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/>',
  Instagram: '<path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/>',
  Facebook: '<path d="M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V2H14c-3.9 0-4.8 2.9-4.8 4.8v1.7H6.9V12h2.3v10H14V12h3.2l.4-3.5H14z"/>',
  Email: '<path d="M2 5h20v14H2V5zm2 2v.5l8 5 8-5V7H4zm16 2.8-8 5-8-5V17h16V9.8z"/>',
  Phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/>',
  Location: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
  Link: '<path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8 18a3 3 0 0 1-2.1-5.1l2.8-2.8 1.4 1.4-2.8 2.8a1 1 0 0 0 1.4 1.4l2.8-2.8 1.4 1.4-2.8 2.8A3 3 0 0 1 8 18zm7.3-4.1-1.4-1.4 2.8-2.8a1 1 0 0 0-1.4-1.4l-2.8 2.8-1.4-1.4 2.8-2.8a3 3 0 0 1 4.2 4.2l-2.8 2.8z"/>',
  GitHub: '<path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.23 0 4.63-2.81 5.65-5.49 5.95.43.37.82 1.1.82 2.22 0 1.6-.02 2.89-.02 3.29 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.Link}</svg>`;
$("socials").innerHTML =
  C.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${esc(l.label)}">${icon(l.label)}</a>`).join("") +
  `<a href="mailto:${esc(C.email)}" aria-label="Email">${icon("Email")}</a>`;

// Main buttons: Download CV (only if a file is set) and Contact Me.
$("heroButtons").innerHTML = [
  C.cv ? `<a class="btn primary" href="${esc(C.cv)}" download>Download CV</a>` : "",
  `<a class="btn${C.cv ? "" : " primary"}" href="#contact">Contact Me</a>`,
].join("");

// ---- About ----
const tagList = (items) => items.map((t) => `<li>${esc(t)}</li>`).join("");
$("about-text").innerHTML = C.about.map((p) => `<p>${esc(p)}</p>`).join("");
$("interests").innerHTML = tagList(C.interests);
$("openTo").innerHTML = tagList(C.openTo);
$("languages").textContent = `Languages: ${C.languages}`;

// ---- Experience: a vertical timeline, newest first ----
$("expList").innerHTML = C.experience.map((x) => `
  <article class="card tl-item">
    <p class="tl-years">${esc(x.years)}</p>
    <h3>${esc(x.role)}</h3>
    <p class="muted">${esc(x.place)}</p>
    <p>${esc(x.details)}</p>
  </article>`).join("");

// ---- Skills ----
$("skillList").innerHTML = C.skills.map((s) => `
  <div class="card">
    <h3>${esc(s.group)}</h3>
    <ul class="tags small">${tagList(s.items)}</ul>
  </div>`).join("");

// ---- Education, certifications and memberships ----
$("eduList").innerHTML = C.education.map((e) => `
  <div class="card">
    <h3>${esc(e.degree)}</h3>
    <p class="muted">${esc(e.school)} · ${esc(e.years)}</p>
    <p>${esc(e.details)}</p>
  </div>`).join("");

$("certList").innerHTML = (C.certifications || []).map((c) => `
  <div class="card">
    <h3>${esc(c.name)}</h3>
    <p class="muted">${esc(c.by)} · ${esc(c.year)}</p>
  </div>`).join("");

$("memberList").innerHTML = (C.memberships || []).map((m) => `
  <div class="card">
    <h3>${esc(m.name)}</h3>
    <p class="muted">${esc(m.role)}</p>
    <p>${esc(m.details)}</p>
  </div>`).join("");

// ---- Research & outreach with category filter ----
function renderWork(filter) {
  const list = C.work.filter((w) => filter === "All" || w.category.includes(filter));
  $("workList").innerHTML = list.map((w) => `
    <article class="card">
      <div class="badges">${w.category.map((c) => `<span class="badge">${esc(c)}</span>`).join("")}</div>
      <h3>${esc(w.name)}</h3>
      <p><strong>About:</strong> ${esc(w.summary)}</p>
      <p><strong>My role:</strong> ${esc(w.did)}</p>
      <p><strong>Outcome:</strong> ${esc(w.result)}</p>
      ${w.link ? extLink(w.link, "Read more →", "more") : ""}
    </article>`).join("");
}

const categories = ["All", ...C.workCategories];
$("filters").innerHTML = categories
  .map((c) => `<button class="chip${c === "All" ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
  .join("");
$("filters").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
  renderWork(btn.dataset.cat);
});
renderWork("All");

// ---- Videos: YouTube links or video files from the assets folder ----
// Turns any YouTube link (watch?v=, youtu.be/, shorts/) into its 11-letter video id.
const youtubeId = (url) => (url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1];

function videoPlayer(v) {
  const id = v.youtube && youtubeId(v.youtube);
  if (id) {
    // loading="lazy": the video only loads when the Videos tab is opened
    return `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(v.title)}" loading="lazy"
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  }
  if (v.file) return `<video src="${esc(v.file)}" controls preload="metadata"></video>`;
  return `<div class="video-empty"><span>&#9654;</span>Video coming soon</div>`;   // no link yet
}

$("videoNote").textContent = C.videoNote || "";
$("videoList").innerHTML = (C.videos || []).map((v) => `
  <article class="card video-card">
    <div class="video-frame">${videoPlayer(v)}</div>
    <h3>${esc(v.title)}</h3>
    <p>${esc(v.description)}</p>
  </article>`).join("");

// ---- Contact and footer ----
// Each contact is one row: round icon, name, and the address. Rows stack downwards.
const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const contactRow = (iconName, label, value, href, external) => `
  <a class="contact-item" href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ""}>
    <span class="contact-icon">${icon(iconName)}</span>
    <span><strong>${esc(label)}</strong><small>${esc(value)}</small></span>
  </a>`;
$("contactNote").textContent = C.contactNote;
$("contactButtons").innerHTML = [
  contactRow("Email", "Email", C.email, `mailto:${C.email}`, false),
  C.phone ? contactRow("Phone", "Phone", C.phone, `tel:${C.phone.replace(/\s/g, "")}`, false) : "",
  ...C.links.map((l) => contactRow(l.label, l.label, shortUrl(l.url), l.url, true)),
  `<div class="contact-item">
     <span class="contact-icon">${icon("Location")}</span>
     <span><strong>Location</strong><small>${esc(C.location)}</small></span>
   </div>`,
].join("");
$("footer").textContent = `© ${new Date().getFullYear()} ${C.name} · ${C.location}`;

// ============================================================
//  ANIMATIONS
// ============================================================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- 1. Typing effect: types each role, deletes it, then types the next ----
(function typeRoles() {
  const roles = C.roles || [];
  if (!roles.length) return;
  if (reduceMotion) { $("typed").textContent = roles[0]; return; }
  let r = 0, i = 0, deleting = false;
  function tick() {
    const word = roles[r];
    i += deleting ? -1 : 1;                       // add or remove one letter
    $("typed").textContent = word.slice(0, i);
    let delay = deleting ? 45 : 90;               // deleting is faster than typing
    if (!deleting && i === word.length) { deleting = true; delay = 1500; }   // pause on full word
    else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
    setTimeout(tick, delay);
  }
  tick();
})();

// ---- 2. Reveal: items in a tab fade up one after another when the tab opens ----
document.querySelectorAll(".page h2, .page .card, .page > p, .page .tags, .page .filters, .page h3.sub, .page .contact-item")
  .forEach((el) => el.classList.add("reveal"));

function revealItems(page) {
  const items = page.querySelectorAll(".reveal");
  items.forEach((el) => el.classList.remove("show"));
  void page.offsetWidth;                         // force the browser to restart the animation
  items.forEach((el, n) => setTimeout(() => el.classList.add("show"), 70 * n));   // stagger
}

// Cards drawn again by the filter should appear straight away.
$("filters").addEventListener("click", () => {
  document.querySelectorAll("#workList .card").forEach((el) => el.classList.add("reveal", "show"));
});

// ---- 3. Tabs: show ONE section at a time instead of scrolling ----
// The address bar keeps the tab name (e.g. .../#research), so the browser's
// Back button works and a link can open a tab directly.
const pages = document.querySelectorAll(".page");
const menuLinks = document.querySelectorAll("#menu a");

function openTab() {
  const id = location.hash.slice(1) || "home";             // no hash = Home
  const target = document.getElementById(id);
  const page = target && target.classList.contains("page") ? target : $("home");
  pages.forEach((p) => p.classList.toggle("active", p === page));
  menuLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${page.id}`));
  document.body.classList.toggle("on-home", page.id === "home");   // Home has no footer, like the reference
  window.scrollTo(0, 0);                                   // start each tab at the top
  if (page.id !== "home") revealItems(page);
}

// Phone menu: the ☰ button opens and closes the list of tabs
$("menuBtn").addEventListener("click", () => {
  const open = $("nav").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
});
$("menu").addEventListener("click", () => $("nav").classList.remove("open"));   // close after choosing a tab

window.addEventListener("hashchange", openTab);            // runs when a tab link is clicked
openTab();                                                 // open the right tab on first load
