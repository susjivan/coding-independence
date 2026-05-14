const SKILLS = [
  "I can describe a project clearly to an AI (goal, context, constraints, success)",
  "I can read AI-generated code and roughly say what each section does",
  "I know what HTML, CSS, and JavaScript each do",
  "I can use the terminal: pwd, ls, cd, mkdir, touch",
  "I understand absolute vs relative file paths",
  "I can move/copy/delete files with cp, mv, rm",
  "I can open a project folder in Cursor",
  "I have created a git repo with git init",
  "I have made my first commit with git add + git commit",
  "I have pushed a project to GitHub",
  "I have hosted a site live on GitHub Pages",
  "I can open browser dev tools and read the console",
  "I read error messages instead of panicking",
  "I use console.log to debug",
  "I can isolate a bug by commenting out half the code",
  "I commit my work whenever something works",
  "I build small things often instead of one giant unfinished thing",
];

document.getElementById("year").textContent = new Date().getFullYear();

const checklistEl = document.getElementById("skill-checklist");
const progressFill = document.getElementById("progress-fill");
const progressCount = document.getElementById("progress-count");
const progressTotal = document.getElementById("progress-total");
const resetBtn = document.getElementById("reset-progress");

const STORAGE_KEY = "coding-independence:progress";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}
function saveProgress(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderChecklist() {
  const state = loadProgress();
  checklistEl.innerHTML = "";
  SKILLS.forEach((skill, i) => {
    const checked = !!state[i];
    const label = document.createElement("label");
    label.className = "skill" + (checked ? " is-checked" : "");
    label.innerHTML = `
      <input type="checkbox" data-idx="${i}" ${checked ? "checked" : ""}/>
      <span class="skill__text">${skill}</span>
    `;
    checklistEl.appendChild(label);
  });
  updateProgress();
}

function updateProgress() {
  const state = loadProgress();
  const total = SKILLS.length;
  const checked = SKILLS.filter((_, i) => state[i]).length;
  progressTotal.textContent = total;
  progressCount.textContent = checked;
  progressFill.style.width = (checked / total) * 100 + "%";
}

checklistEl.addEventListener("change", (e) => {
  if (e.target.matches('input[type="checkbox"]')) {
    const idx = e.target.dataset.idx;
    const state = loadProgress();
    state[idx] = e.target.checked;
    saveProgress(state);
    e.target.closest(".skill").classList.toggle("is-checked", e.target.checked);
    updateProgress();
  }
});

resetBtn.addEventListener("click", () => {
  if (confirm("Reset all checklist progress?")) {
    localStorage.removeItem(STORAGE_KEY);
    renderChecklist();
  }
});

renderChecklist();

const sections = document.querySelectorAll(".section, .hero");
const sidebarLinks = document.querySelectorAll(".sidebar__link");

function setActiveLink() {
  const scrollY = window.scrollY + 120;
  let current = "";
  sections.forEach((s) => {
    if (s.offsetTop <= scrollY) current = s.id;
  });
  sidebarLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", setActiveLink, { passive: true });
setActiveLink();
