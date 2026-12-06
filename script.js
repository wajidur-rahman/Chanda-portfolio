const PORTFOLIO_DATA = {
  skills: [
    {
      area: "FRONTEND",
      items: ["HTML5 & CSS3", "Responsive Layouts", "JavaScript DOM", "Clean UI Markup"]
    },
    {
      area: "UI / UX DESIGN",
      items: ["Wireframes & Flows", "Design Hierarchy", "Usability Clarity", "Component Thinking"]
    },
    {
      area: "PHOTOSHOP",
      items: ["Retouching & Cleanup", "Layer Masking", "Compositing", "Editorial Polish"]
    },
    {
      area: "LIGHTROOM",
      items: ["Tone & Contrast Curves", "Color Grading", "White Balance", "Preset Consistency"]
    }
  ],
  plates: [
    {
      id: "neutral",
      title: "PLATE 01 // BASE",
      desc: "Unaltered hero.png reference",
      cssClass: "grade-neutral"
    },
    {
      id: "warm",
      title: "PLATE 02 // WARM LR",
      desc: "Warm shadow tint & soft contrast",
      cssClass: "grade-warm"
    },
    {
      id: "mono",
      title: "PLATE 03 // B&W STUDY",
      desc: "High-contrast monochrome tone",
      cssClass: "grade-mono"
    },
    {
      id: "vivid",
      title: "PLATE 04 // PS VIVID",
      desc: "Punchy saturation & clarity",
      cssClass: "grade-vivid"
    }
  ],
  projects: [
    {
      code: "PRJ-01",
      title: "Minimal Portfolio Grid System",
      category: "frontend",
      tag: "FRONTEND",
      summary: "Sample placeholder project — replace with a real responsive web page or component build."
    },
    {
      code: "PRJ-02",
      title: "Student Portal Flow Concept",
      category: "uiux",
      tag: "UI/UX",
      summary: "Sample placeholder case study — add wireframes, user flow notes, or prototype links later."
    },
    {
      code: "PRJ-03",
      title: "Portrait Retouch & Grading Set",
      category: "photo",
      tag: "PS / LR",
      summary: "Sample placeholder showcase — swap in before/after Photoshop and Lightroom work."
    },
    {
      code: "PRJ-04",
      title: "Interactive Card & Filter UI",
      category: "frontend",
      tag: "FRONTEND",
      summary: "Sample placeholder build — link your live demo or repository URL when ready."
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  // Render skill boxes
  const matrix = document.getElementById("skills-matrix");
  matrix.innerHTML = PORTFOLIO_DATA.skills
    .map(
      (group) => `
      <div class="skill-box">
        <h4>${group.area}</h4>
        <ul>
          ${group.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");

  // Render interactive visual plates
  const platesGrid = document.getElementById("plates-grid");
  const heroImg = document.querySelector(".portrait-crop img");

  platesGrid.innerHTML = PORTFOLIO_DATA.plates
    .map(
      (plate, idx) => `
      <button class="plate-card ${idx === 0 ? "active" : ""}" data-grade="${plate.cssClass}" type="button">
        <div class="plate-thumb">
          <img src="hero.png" alt="${plate.title}" class="${plate.cssClass}" />
        </div>
        <span class="plate-title">${plate.title}</span>
        <span class="plate-desc">${plate.desc}</span>
      </button>
    `
    )
    .join("");

  platesGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".plate-card");
    if (!card) return;
    platesGrid.querySelectorAll(".plate-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    heroImg.className = card.dataset.grade;
  });

  // Render & filter archive list
  const archiveList = document.getElementById("archive-list");
  function renderRows(filter = "all") {
    const list =
      filter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

    archiveList.innerHTML = list
      .map(
        (item) => `
        <div class="archive-row">
          <span class="row-code">${item.code}</span>
          <span class="row-title">${item.title}</span>
          <span class="row-summary">${item.summary}</span>
          <span class="row-badge">${item.tag}</span>
        </div>
      `
      )
      .join("");
  }
  renderRows();

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderRows(chip.dataset.filter);
    });
  });
});