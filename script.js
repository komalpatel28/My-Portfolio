const PROJECTS = [
  {
    title: "Job Application Tracker",
    category: "ui",
    badge: "Kanban + QA",
    summary: "Track applications across Applied, Interview, Offer, and Rejected columns with search, country filters, and safe links.",
    highlights: [
      "Drag-and-drop or dropdown status updates with localStorage",
      "Safe http/https link validation and textContent rendering"
    ],
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    live: "https://komalpatel28.github.io/Job-Tracker/",
    repo: "https://github.com/komalpatel28/Job-Tracker"
  },
  {
    title: "NoteSpark AI",
    category: "ui",
    badge: "Active Recall",
    summary: "Turns pasted study notes into multiple-choice quizzes and flip flashcards with personal-best tracking.",
    highlights: [
      "Notes auto-save, dark/light theme toggle, and keyboard-flip cards",
      "XSS-safe DOM rendering and score analytics"
    ],
    tags: ["HTML", "CSS Variables", "JavaScript", "localStorage"],
    live: "https://komalpatel28.github.io/NoteSpark-AI/",
    repo: "https://github.com/komalpatel28/NoteSpark-AI"
  },
  {
    title: "Resume Builder",
    category: "ui",
    badge: "ATS + Print PDF",
    summary: "Live split-screen resume editor with Canada (ATS), UAE / Gulf (ATS), and Switzerland (EU CV) layouts.",
    highlights: [
      "Dynamic sections, clickable safe project links, and localStorage save",
      "Clean @media print PDF export flow"
    ],
    tags: ["HTML", "CSS Grid", "JavaScript", "Print CSS"],
    live: "https://komalpatel28.github.io/Resume-Builder/",
    repo: "https://github.com/komalpatel28/Resume-Builder"
  },
  {
    title: "Weather Dashboard",
    category: "api",
    badge: "API + Chart.js",
    summary: "City search, quick-select buttons, current conditions, and a 5-day high/low temperature forecast chart.",
    highlights: [
      "Open-Meteo geocoding & forecast API with offline/error handling",
      "Last searched city remembered in localStorage"
    ],
    tags: ["Fetch API", "Chart.js", "JavaScript", "Responsive CSS"],
    live: "https://komalpatel28.github.io/Weather-Dasboard/",
    repo: "https://github.com/komalpatel28/Weather-Dasboard"
  }
];

const grid = document.getElementById("project-grid");
const chips = document.querySelectorAll(".chip");

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderProjects(filter = "all") {
  const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const cards = items.map((p) => {
    const card = createEl("article", "card");

    const top = createEl("div", "card-top");
    top.append(createEl("h3", "", p.title), createEl("span", "badge", p.badge));

    const summary = createEl("p", "muted", p.summary);

    const ul = createEl("ul", "highlights");
    p.highlights.forEach((h) => ul.append(createEl("li", "", h)));

    const tags = createEl("div", "tags");
    p.tags.forEach((t) => tags.append(createEl("span", "tag", t)));

    const links = createEl("div", "card-links");
    const liveLink = createEl("a", "btn primary small", "Live Demo");
    liveLink.href = p.live;
    liveLink.target = "_blank";
    liveLink.rel = "noreferrer";

    const repoLink = createEl("a", "btn ghost small", "GitHub");
    repoLink.href = p.repo;
    repoLink.target = "_blank";
    repoLink.rel = "noreferrer";

    links.append(liveLink, repoLink);
    card.append(top, summary, ul, tags, links);
    return card;
  });

  grid.replaceChildren(...cards);
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderProjects(chip.dataset.filter);
  });
});

const copyBtn = document.getElementById("copy-email");
const emailLink = document.getElementById("email-link");
const copyStatus = document.getElementById("copy-status");

copyBtn.addEventListener("click", async () => {
  const email = emailLink.textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = `Copied ${email}`;
  } catch {
    copyStatus.textContent = `Copy manually: ${email}`;
  }
});

renderProjects();
