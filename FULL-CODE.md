# Full code: Dr. Kassiana portfolio

## index.html

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clinical Portfolio</title>
  <meta name="description" content="Portfolio of a clinical medicine professional: experience, skills, education and research.">
  <!-- Poppins: the same rounded, modern font as the first portfolio -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Top navigation: each link opens one tab (section) -->
  <header class="nav" id="nav">
    <div class="wrap nav-inner">
      <a class="brand" href="#home"><span class="brand-cross" aria-hidden="true">+</span> <span id="brand"></span></a>
      <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">&#9776;</button>
      <nav id="menu">
        <a href="#home" class="active">Home</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#research">Research</a>
        <a href="#videos">Videos</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>

  <main>
    <!-- Home: split screen. Intro text + heartbeat animation on the left, photo on the right -->
    <section class="hero page" id="home">
      <div class="hero-left">
        <!-- Heartbeat (ECG) line that draws itself across the panel, animated in style.css -->
        <svg class="ecg" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 H170 L185 50 L195 30 L205 50 L220 50 L232 8 L246 92 L258 50 L275 50 L290 38 L305 50 H600"/>
        </svg>
        <div class="hero-text">
          <p class="hello" id="greeting"></p>
          <h1 id="name"></h1>
          <p class="typed">I am a <span id="typed"></span><span class="cursor">|</span></p>
          <p class="title" id="title"></p>
          <p class="lead" id="shortBio"></p>
          <div class="socials" id="socials"></div>
          <div class="buttons" id="heroButtons"></div>
        </div>
      </div>
      <div class="hero-right" id="avatar"></div>
    </section>

    <section id="about" class="wrap section page">
      <h2>About <span>Me</span></h2>
      <div id="about-text"></div>
      <h3 class="sub">Areas of interest</h3>
      <ul class="tags" id="interests"></ul>
      <h3 class="sub">Open to</h3>
      <ul class="tags" id="openTo"></ul>
      <p class="muted" id="languages"></p>
    </section>

    <section id="experience" class="wrap section page">
      <h2>Clinical <span>Experience</span></h2>
      <div class="timeline" id="expList"></div>
    </section>

    <section id="skills" class="wrap section page">
      <h2>Skills &amp; <span>Competencies</span></h2>
      <div class="grid skills" id="skillList"></div>
    </section>

    <section id="education" class="wrap section page">
      <h2><span>Education</span></h2>
      <div id="eduList"></div>
      <h3 class="sub">Licences &amp; Certifications</h3>
      <div class="grid" id="certList"></div>
      <h3 class="sub">Professional Memberships</h3>
      <div class="grid" id="memberList"></div>
    </section>

    <section id="research" class="wrap section page">
      <h2>Research &amp; <span>Outreach</span></h2>
      <!-- Filter buttons: built from the categories in contents.js -->
      <div class="filters" id="filters"></div>
      <div class="grid" id="workList"></div>
    </section>

    <section id="videos" class="wrap section page">
      <h2>My <span>Videos</span></h2>
      <p id="videoNote"></p>
      <div class="grid videos" id="videoList"></div>
    </section>

    <section id="contact" class="wrap section page">
      <h2>Contact <span>Me</span></h2>
      <p id="contactNote"></p>
      <div class="contact-list" id="contactButtons"></div>
    </section>
  </main>

  <footer class="wrap footer" id="footer"></footer>

  <!-- contents.js holds all the text; main.js puts it on the page -->
  <script src="contents.js"></script>
  <script src="main.js"></script>
</body>
</html>
```

## style.css

```css
/* style.css: clean medical theme (white, teal and soft blue) */

:root {
  --bg: #f5fafb;          /* page background (almost white, a hint of blue) */
  --card: #ffffff;        /* cards */
  --teal: #0f8b8d;        /* main accent colour */
  --teal-dark: #0a4f5c;   /* Home left panel */
  --blue: #3d8bd4;        /* second accent (soft medical blue) */
  --mint: #9fe7dc;        /* light accent on the dark panel */
  --text: #17323b;
  --muted: #5d7680;
  --line: #d5e8ec;        /* soft borders */
  --shadow: 0 10px 30px rgba(15, 139, 141, 0.15);
  --radius: 14px;
}

* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Poppins", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--text);
  background: var(--bg);
  line-height: 1.7;
}
a { color: var(--teal); }

/* Centre the content; keep a 16px gap at the edges on phones */
.wrap { max-width: 1100px; margin: 0 auto; padding: 0 16px; }

/* ---- Navigation ---- */
.nav { position: sticky; top: 0; z-index: 10; background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
.nav-inner { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 64px; flex-wrap: wrap; }
.brand { color: var(--teal-dark); font-size: 1.3rem; font-weight: 700; text-decoration: none; display: flex; align-items: center; gap: 6px; }
.brand-cross {
  display: inline-grid; place-items: center; width: 30px; height: 30px; border-radius: 8px;
  background: var(--teal); color: #fff; font-size: 1.4rem; line-height: 1; font-weight: 700;
}
.nav nav { display: flex; gap: 20px; flex-wrap: wrap; }
.nav nav a { color: var(--text); text-decoration: none; font-weight: 500; transition: color 0.2s; position: relative; }
.nav nav a:hover, .nav nav a.active { color: var(--teal); }
.menu-btn {
  display: none; place-items: center; flex: 0 0 auto; width: 42px; height: 42px; border-radius: 10px;
  border: 1px solid var(--line); background: #fff; color: var(--teal-dark); font-size: 1.4rem; cursor: pointer;
}
.nav nav a.active::after { content: ""; position: absolute; left: 0; right: 0; bottom: -4px; height: 2px; background: var(--teal); border-radius: 2px; }

/* ---- Home: split screen, text left and photo right ---- */
/* Home fills exactly one screen under the menu, so there is nothing to scroll */
.hero { height: calc(100vh - 65px); height: calc(100dvh - 65px); overflow: hidden; }
.hero.page.active { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 100%; }
.hero-left {
  position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center;
  padding: 24px clamp(20px, 5vw, 72px);
  background: linear-gradient(160deg, var(--teal-dark), #0c6a78 60%, #12808a);
  color: #fff;
}
/* soft blurred circles in the background of the panel */
.hero-left::before, .hero-left::after {
  content: ""; position: absolute; border-radius: 50%; filter: blur(10px); opacity: 0.18; pointer-events: none;
}
.hero-left::before { width: 340px; height: 340px; background: var(--mint); top: -120px; left: -120px; }
.hero-left::after  { width: 260px; height: 260px; background: var(--blue); bottom: -90px; right: -60px; }

.hero-text { position: relative; z-index: 1; max-width: 520px; text-align: center; }
.hello { margin: 0; font-size: 1.2rem; font-weight: 500; color: var(--mint); letter-spacing: 1px; }
.hero h1 { margin: 0; font-size: clamp(2rem, min(5vw, 7vh), 3.6rem); font-weight: 700; line-height: 1.15; }
.typed { margin: 10px 0 4px; font-size: clamp(1.1rem, 2.4vw, 1.5rem); font-weight: 600; min-height: 1.6em; }
#typed, .cursor { color: var(--mint); }
.cursor { animation: blink 0.8s step-end infinite; }
.hero .title { margin: 0 0 12px; color: rgba(255, 255, 255, 0.75); font-weight: 500; font-size: 0.95rem; }
.hero .lead { margin: 0 auto 20px; color: rgba(255, 255, 255, 0.92); }

/* Heartbeat line across the panel: draws itself again and again */
.ecg { position: absolute; left: 0; top: 14%; width: 100%; height: 90px; z-index: 0; opacity: 0.35; }
.ecg path {
  fill: none; stroke: var(--mint); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round;
  stroke-dasharray: 900; stroke-dashoffset: 900; animation: heartbeat 3.2s linear infinite;
}

/* Right half: the photo fills the whole side */
.hero-right { position: relative; overflow: hidden; background: #dfeff2; animation: zoomIn 1s ease both 0.2s; }
/* The photo is pinned to the panel (it never makes the page taller).
   object-position = which part stays in view; main.js sets it from photoFocus in contents.js */
.hero-right img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block; animation: slowZoom 18s ease-in-out infinite alternate; }
.hero-right::after { /* soft teal fade where the photo meets the panel */
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(90deg, rgba(10, 79, 92, 0.35), transparent 22%);
}
.initials { display: grid; place-items: center; height: 100%; font-size: 6rem; font-weight: 700; color: var(--teal); }

/* Round social icons */
.socials { display: flex; gap: 14px; margin-bottom: 26px; justify-content: center; }
.socials a {
  width: 42px; height: 42px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.6);
  display: grid; place-items: center; color: #fff;
  transition: background 0.3s, color 0.3s, transform 0.3s;
}
.socials a:hover { background: #fff; color: var(--teal-dark); transform: translateY(-3px); }
.socials svg { width: 20px; height: 20px; fill: currentColor; }

/* ---- Buttons: rounded pills ---- */
.buttons { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; }
.btn {
  display: inline-block; padding: 12px 30px; border-radius: 40px;
  border: 2px solid #fff; color: #fff; background: transparent;
  text-decoration: none; font-weight: 600; letter-spacing: 0.5px;
  transition: background 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s;
}
.btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2); }
.btn.primary { background: #fff; color: var(--teal-dark); }

/* ---- Tabs: only the active section is shown ---- */
.page { display: none; }
.page.active { display: block; animation: tabIn 0.5s ease; }
@keyframes tabIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
main { min-height: calc(100vh - 64px - 110px); }
body.on-home .footer { display: none; }   /* Home is a full-screen split, like the reference */

/* ---- Sections ---- */
.section { padding: 56px 16px 8px; }
h2 { font-size: clamp(1.8rem, 5vw, 2.5rem); font-weight: 700; margin: 0 0 24px; position: relative; display: inline-block; padding-bottom: 6px; color: var(--teal-dark); }
h2 span { color: var(--teal); }
h3 { margin: 0 0 8px; color: var(--text); }
h3.sub { margin: 36px 0 14px; font-size: 1.2rem; color: var(--teal-dark); }
.muted { color: var(--muted); }

/* ---- Cards and grids ---- */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
.card {
  background: var(--card); border: 1px solid var(--line); border-top: 4px solid var(--teal);
  border-radius: var(--radius); padding: 22px; margin-bottom: 20px;
  box-shadow: 0 4px 14px rgba(23, 50, 59, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.grid .card { margin-bottom: 0; }
.card:hover { transform: translateY(-6px); box-shadow: var(--shadow); border-top-color: var(--blue); }
.card p { margin: 6px 0; }
.card strong { color: var(--teal); font-weight: 600; }
.more { display: inline-block; margin-top: 10px; font-weight: 600; text-decoration: none; }

/* ---- Experience timeline: a line on the left with a dot per job ---- */
.timeline { position: relative; padding-left: 28px; max-width: 820px; }
.timeline::before { content: ""; position: absolute; left: 8px; top: 6px; bottom: 26px; width: 2px; background: var(--line); }
.tl-item { position: relative; }
.tl-item::before {
  content: ""; position: absolute; left: -27px; top: 26px; width: 14px; height: 14px; border-radius: 50%;
  background: #fff; border: 3px solid var(--teal);
}
.tl-years { margin: 0 0 4px !important; color: var(--blue); font-weight: 600; font-size: 0.9rem; }

/* ---- Tags, badges and filter chips ---- */
.tags { list-style: none; padding: 0; margin: 8px 0; display: flex; flex-wrap: wrap; gap: 10px; }
.tags li { background: #e8f5f5; color: var(--teal-dark); padding: 4px 14px; border-radius: 999px; font-size: 0.9rem; transition: transform 0.2s, background 0.2s, color 0.2s; }
.tags li:hover { transform: scale(1.06); background: var(--teal); color: #fff; }
.tags.small li { font-size: 0.8rem; }
.badges { display: flex; gap: 6px; margin-bottom: 10px; }
.badge { background: var(--blue); color: #fff; font-size: 0.72rem; font-weight: 600; padding: 2px 9px; border-radius: 6px; }
.filters { display: flex; gap: 10px; margin-bottom: 22px; flex-wrap: wrap; }
.chip { border: 2px solid var(--teal); background: #fff; color: var(--teal); padding: 6px 18px; border-radius: 999px; cursor: pointer; font: inherit; font-weight: 600; transition: background 0.3s, color 0.3s; }
.chip:hover { background: #e8f5f5; }
.chip.active { background: var(--teal); color: #fff; }

/* ---- Videos: each player keeps a 16:9 shape ---- */
.video-card { padding: 0 0 18px; overflow: hidden; }
.video-card h3, .video-card p { padding: 0 20px; }
.video-card h3 { margin-top: 16px; }
.video-frame { position: relative; aspect-ratio: 16 / 9; background: var(--teal-dark); }
.video-frame iframe, .video-frame video { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
.video-empty { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 6px; color: var(--mint); font-weight: 500; }
.video-empty span { display: grid; place-items: center; width: 58px; height: 58px; border-radius: 50%; border: 2px solid var(--mint); font-size: 1.4rem; padding-left: 4px; }

/* ---- Contact list: one row per contact, stacked downwards ---- */
.contact-list { display: flex; flex-direction: column; gap: 14px; max-width: 520px; }
.contact-item {
  display: flex; align-items: center; gap: 16px; padding: 14px 18px;
  background: var(--card); border: 1px solid var(--line); border-radius: var(--radius);
  color: var(--text); text-decoration: none;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
}
a.contact-item:hover { transform: translateX(8px); box-shadow: var(--shadow); border-color: var(--teal); }
.contact-icon {
  flex: 0 0 46px; width: 46px; height: 46px; border-radius: 50%;
  background: #e8f5f5; color: var(--teal); display: grid; place-items: center;
  transition: background 0.3s, color 0.3s;
}
a.contact-item:hover .contact-icon { background: var(--teal); color: #fff; }
.contact-icon svg { width: 22px; height: 22px; fill: currentColor; }
.contact-item strong { display: block; color: var(--teal-dark); font-weight: 600; }
.contact-item small { display: block; font-size: 0.92rem; color: var(--muted); word-break: break-all; }

/* ---- Footer ---- */
.footer { padding: 60px 16px 32px; color: var(--muted); font-size: 0.9rem; text-align: center; }

/* ============================================================
   ANIMATIONS
   ============================================================ */
@keyframes blink { 50% { opacity: 0; } }
@keyframes heartbeat {
  0%   { stroke-dashoffset: 900; }
  70%  { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}
@keyframes slowZoom { from { transform: scale(1); } to { transform: scale(1.06); } }

/* Home text slides in from the left when the page loads */
.hero-text > * { animation: slideIn 0.8s ease both; }
.hero-text > *:nth-child(2) { animation-delay: 0.1s; }
.hero-text > *:nth-child(3) { animation-delay: 0.2s; }
.hero-text > *:nth-child(4) { animation-delay: 0.3s; }
.hero-text > *:nth-child(5) { animation-delay: 0.4s; }
.hero-text > *:nth-child(6) { animation-delay: 0.5s; }
.hero-text > *:nth-child(7) { animation-delay: 0.6s; }
@keyframes slideIn { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: none; } }
@keyframes zoomIn  { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: none; } }

/* Reveal: main.js adds .show to fade items up when a tab opens */
.reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
.reveal.show { opacity: 1; transform: none; }

/* Teal underline under section titles grows when revealed */
h2::after {
  content: ""; position: absolute; left: 0; bottom: 0; height: 3px; width: 0;
  background: linear-gradient(90deg, var(--teal), var(--blue)); border-radius: 3px; transition: width 0.8s ease 0.3s;
}
h2.show::after { width: 60%; }

/* Respect users who turn off animations in their phone/computer settings */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .reveal { opacity: 1; transform: none; }
  .ecg path { stroke-dashoffset: 0; }
  h2::after { width: 60%; }
}

/* Tablets and phones: photo on top, text underneath */
@media (max-width: 800px) {
  /* Photo on top, text underneath, both inside one screen */
  .hero.page.active { grid-template-columns: 1fr; grid-template-rows: 46% 54%; }
  .hero-right { order: -1; }
  .hero-right::after { background: linear-gradient(0deg, rgba(10, 79, 92, 0.45), transparent 30%); }
  .hero-left { padding: 14px 16px; }
  .hello { font-size: 1rem; }
  .hero h1 { font-size: clamp(1.6rem, min(7.5vw, 4.6vh), 2.4rem); }
  .typed { font-size: clamp(0.95rem, 4.2vw, 1.2rem); margin: 4px 0 2px; }
  .hero .title { font-size: 0.82rem; margin-bottom: 6px; }
  .hero .lead { font-size: 0.88rem; line-height: 1.5; margin-bottom: 12px; }
  .socials { margin-bottom: 14px; gap: 10px; }
  .socials a { width: 36px; height: 36px; }
  .btn { padding: 9px 24px; }
  .ecg { top: 6%; height: 60px; }
}

/* Smaller screens: the menu folds into a ☰ button so it takes one line only */
@media (max-width: 960px) {
  .nav-inner { min-height: 56px; flex-wrap: nowrap; }
  .brand { font-size: 1.05rem; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .menu-btn { display: grid; }
  .nav nav {
    display: none; position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; gap: 0;
    background: #fff; border-bottom: 1px solid var(--line); box-shadow: 0 10px 20px rgba(23, 50, 59, 0.08);
  }
  .nav.open nav { display: flex; }
  .nav nav a { padding: 12px 16px; border-top: 1px solid var(--line); }
  .nav nav a.active::after { display: none; }
  .hero { height: calc(100vh - 57px); height: calc(100dvh - 57px); }
}

/* Very short screens (phone turned sideways): hide the small title line */
@media (max-height: 520px) {
  .hero .title, .ecg { display: none; }
  .hero-left { padding: 10px 24px; }
  .hero h1 { font-size: 1.8rem; }
  .typed { margin: 2px 0; font-size: 1.05rem; }
  .hero .lead { font-size: 0.85rem; line-height: 1.45; margin-bottom: 10px; }
  .socials { margin-bottom: 10px; }
  .socials a { width: 34px; height: 34px; }
  .btn { padding: 8px 22px; }
}
```

## contents.js

```javascript
/*
 * ============================================================
 *  contents.js — ALL the text on the website lives in this file.
 *  To update the portfolio, edit ONLY this file:
 *    - change text between the quotes "..."
 *    - to add an item, copy one { ... } block and paste it after a comma.
 *  Text in [square brackets] is a placeholder: replace it with real words.
 *  You never need to touch index.html or style.css.
 * ============================================================
 */
const CONTENT = {
  name: "Dr. [Full Name]",
  brand: "[Initials or Short Name]",          // small name shown top-left in the menu
  greeting: "Hello, I'm",
  title: "[Clinical Officer · Clinical Medicine Professional]",
  location: "[City, Country]",
  email: "[email@example.com]",
  phone: "",                                 // e.g. "+255 7XX XXX XXX". Leave "" to hide it.

  // These words are "typed" one after another after "I am a".
  roles: ["Clinical Medicine Professional", "Compassionate Caregiver", "Health Researcher", "Community Health Advocate"],

  // Photo on the right half of Home. Portrait (tall) photos look best.
  photo: "assets/photo.jpg",
  // Which part of the photo stays in view when the screen crops it:
  // "center top" = keep the head, "center 15%" = head and chest (default), "center center" = middle.
  photoFocus: "center 15%",

  // Put the CV in the "assets" folder, e.g. "assets/CV.pdf". Leave "" to hide the button.
  cv: "",

  shortBio:
    "[One or two sentences: who you are, where you work, and the kind of care you give.]",

  about: [
    "[Paragraph 1: your background, your qualification and where you trained.]",
    "[Paragraph 2: what you care about in medicine and the goals you are working towards.]",
  ],

  interests: ["[Internal Medicine]", "[Maternal & Child Health]", "[Emergency Care]", "[Public Health]"],

  openTo: ["[Clinical positions]", "[Internships / Residency]", "[Research collaborations]", "[Health outreach programmes]"],

  languages: "[Kiswahili (native) · English (fluent)]",

  // Clinical experience: rotations, placements and jobs. Newest first.
  experience: [
    {
      role: "[Clinical Officer]",
      place: "[Hospital or Health Centre]",
      years: "[2024 – Present]",
      details: "[What you did: e.g. patient assessment, diagnosis and treatment in the outpatient department.]",
    },
    {
      role: "[Clinical Rotation: Internal Medicine]",
      place: "[Hospital Name]",
      years: "[2023]",
      details: "[Main duties and what you learned during this rotation.]",
    },
    {
      role: "[Clinical Rotation: Paediatrics]",
      place: "[Hospital Name]",
      years: "[2022]",
      details: "[Main duties and what you learned during this rotation.]",
    },
  ],

  // Skills are grouped. Add or remove words inside the [ ... ] lists.
  skills: [
    { group: "Clinical Skills", items: ["[History taking]", "[Physical examination]", "[Diagnosis]", "[Treatment planning]"] },
    { group: "Procedures", items: ["[Suturing]", "[IV cannulation]", "[Wound care]", "[Basic life support]"] },
    { group: "Patient Care", items: ["[Patient education]", "[Counselling]", "[Infection prevention]"] },
    { group: "Research & Data", items: ["[Literature review]", "[Data collection]", "[SPSS / Excel]"] },
    { group: "Soft Skills", items: ["[Communication]", "[Teamwork]", "[Empathy]", "[Leadership]"] },
  ],

  education: [
    {
      degree: "[Diploma / Bachelor in Clinical Medicine]",
      school: "[College or University]",
      years: "[2020 – 2023]",
      details: "[Key courses, awards or final project.]",
    },
  ],

  certifications: [
    { name: "[Registered Clinical Officer]", by: "[Medical Council / Licensing Body]", year: "[2024]" },
    { name: "[Basic Life Support (BLS)]", by: "[Issuing Organisation]", year: "[2023]" },
  ],

  memberships: [
    { name: "[Professional Association]", role: "[Member]", details: "[One line on your involvement.]" },
  ],

  // Research, publications and community outreach.
  // "category" must use the names in workCategories below.
  workCategories: ["Research", "Publication", "Outreach"],
  work: [
    {
      name: "[Research Project Title]",
      category: ["Research"],
      summary: "[What question you studied and why it matters.]",
      did: "[Your role: e.g. data collection, analysis, writing.]",
      result: "[Main finding, or 'Ongoing'.]",
      link: "",
    },
    {
      name: "[Article or Poster Title]",
      category: ["Publication"],
      summary: "[Where it was published or presented, and the topic.]",
      did: "[Your contribution.]",
      result: "[Journal / Conference, Year]",
      link: "",
    },
    {
      name: "[Community Health Outreach]",
      category: ["Outreach"],
      summary: "[The health campaign: e.g. free screening, health education.]",
      did: "[Your role in the campaign.]",
      result: "[Impact: e.g. number of people screened.]",
      link: "",
    },
  ],

  // Short videos that show her work. For each video use ONE of these:
  //   youtube: a YouTube link, e.g. "https://www.youtube.com/watch?v=XXXXXXX" or "https://youtu.be/XXXXXXX"
  //   file:    a video saved in the assets folder, e.g. "assets/videos/outreach.mp4"
  // Leave both "" and the card shows "Video coming soon".
  // Protect patient privacy: only use videos where patients agreed or cannot be identified.
  videoNote: "[A short look at my daily work, health education and outreach.]",
  videos: [
    {
      title: "[A Day at the Clinic]",
      description: "[What the video shows, in one or two sentences.]",
      youtube: "",
      file: "",
    },
    {
      title: "[Health Education Talk]",
      description: "[e.g. Teaching mothers about child nutrition.]",
      youtube: "",
      file: "",
    },
    {
      title: "[Community Outreach Campaign]",
      description: "[e.g. Free blood pressure screening in the community.]",
      youtube: "",
      file: "",
    },
  ],

  contactNote: "[Feel free to reach out for clinical work, research or collaboration.]",

  // label must be one of: LinkedIn, ResearchGate, ORCID, X, Instagram, Facebook (others get a link icon)
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
    { label: "ResearchGate", url: "https://www.researchgate.net/" },
  ],
};
```

## main.js

```javascript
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
```
