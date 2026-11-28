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
    { label: "GitHub", url: "https://github.com/vanree17-creator/My-portfolio/tree/main1" },
  ],
};
