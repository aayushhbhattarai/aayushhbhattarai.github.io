// =========================================
// 1. Software Projects Data (GitHub Repos)
// =========================================
const softwareProjects = [
  {
    title: "Interactive-Football-Analytics-Workspace-WIP",
    description: "Modular Python analytics environment for exploring match events, player metrics, and tactical football datasets.",
    tags: ["Python", "Data Analysis", "Football"],
    repo: "https://github.com/aayushhbhattarai/Interactive-Football-Analytics-Workspace-WIP"
  },

  {
    title: "mnist-drawing-recognizing-ai-model",
    description: "computer vision project built with PyTorch to recognize handwritten digits and custom sketches using a Convolutional Neural Network (CNN)",
    tags: ["Python", "Data Analysis", "AI", "Machine Learning"],
    repo: "https://github.com/aayushhbhattarai/mnist-drawing-recognizing-ai-model"
  },
  
  {
    title: "Hex_Dump_in_C",
    description: "Command-line binary inspection utility that reads raw files and outputs formatted hexadecimal and ASCII byte representations.",
    tags: ["C", "Binary I/O", "CLI"],
    repo: "https://github.com/aayushhbhattarai/Hex_Dump_in_C"
  },
  
  {
    title: "Assembly-based-IBAN-Account_Validator",
    description: "University project implementing banking IBAN checksum verification in RISC-V assembly with Python test harness integration.",
    tags: ["RISC-V Assembly", "Python", "University Project"],
    repo: "https://github.com/aayushhbhattarai/Assembly-based-IBAN-Account_Validator"
  },
  {
    title: "GUI-based-Matrix-Multiplication",
    description: "Desktop matrix computation tool written in C featuring an interactive graphical interface for linear algebra operations.",
    tags: ["C", "GUI", "Algorithms"],
    repo: "https://github.com/aayushhbhattarai/GUI-based-Matrix-Multiplication"
  },

  {
    title: "Mini-Shell-C",
    description: "Independent Unix command-line shell implemented in C supporting command parsing, process creation, and execution control.",
    tags: ["C", "Systems", "POSIX"],
    repo: "https://github.com/aayushhbhattarai/Mini-Shell-C"
  },
  
  
  {
    title: "World-Cup-Team-Profiler",
    description: "Jupyter Notebook data pipeline profiling international football squads through statistical comparisons and performance metrics.",
    tags: ["Jupyter", "Python", "Statistics"],
    repo: "https://github.com/aayushhbhattarai/World-Cup-Team-Profiler"
  }
];

// =========================================
// 2. Visual Archive Data (All 48 Files in /projects)
// =========================================
const artArchive = [
  // 3D & Environments
  { file: "CLIFF1.png", title: "Cliff Environment Render", category: "3d" },
  { file: "TEMPLE.png", title: "Ancient Temple Scene", category: "3d" },
  { file: "trmple.png", title: "Temple Lighting Study", category: "3d" },
  { file: "forest-CRF.png", title: "Forest Render", category: "3d" },
  { file: "MAIN_gv002_0034.png", title: "3D Scene Frame 0034", category: "3d" },
  { file: "ETERNAL-PEACE.png", title: "Eternal Peace", category: "3d" },
  { file: "DUNKRIK3.png", title: "Dunkirk Atmosphere Study", category: "3d" },
  { file: "NEPAL.png", title: "Nepal Landscape Tribute", category: "3d" },
  { file: "DASHAIN.png", title: "Dashain Festival Artwork", category: "3d" },
  { file: "INSOMNIA.png", title: "Insomnia", category: "3d" },
  { file: "KNOWLEDGE1.png", title: "Knowledge Composition", category: "3d" },
  { file: "RINGD.png", title: "Ring Render", category: "3d" },
  { file: "STARWARS.png", title: "Sci-Fi Render", category: "3d" },
  { file: "RETRO.png", title: "Retro Synth Scene", category: "3d" },
  { file: "sunflower.png", title: "Sunflower Study", category: "3d" },
  { file: "dream.png", title: "Dreamscape", category: "3d" },
  { file: "comeback.png", title: "Comeback", category: "3d" },
  { file: "000.png", title: "Render Study 000", category: "3d" },
  { file: "2.png", title: "Render Study 02", category: "3d" },
  { file: "3-3.png", title: "Render Study 03", category: "3d" },
  { file: "idkbro_0000.png", title: "Experimental Frame", category: "3d" },
  { file: "q.png", title: "Abstract Composition Q", category: "3d" },

  // Motion & Video (.mp4)
  { file: "My Video1.mp4", title: "Motion Study 01", category: "video" },
  { file: "My Video2.mp4", title: "Motion Study 02", category: "video" },
  { file: "My Video7.mp4", title: "Motion Study 07", category: "video" },
  { file: "My Video15.mp4", title: "Motion Study 15", category: "video" },
  { file: "My Video16.mp4", title: "Motion Study 16", category: "video" },
  { file: "My Video29.mp4", title: "Motion Study 29", category: "video" },
  { file: "My Video39.mp4", title: "Motion Study 39", category: "video" },
  { file: "out.mp4", title: "Rendered Sequence Output", category: "video" },

  // Character & Stylized Art
  { file: "VIKING.png", title: "Viking Character Render", category: "character" },
  { file: "spiderman_poster_recreation_by_aayushbhattarai_de9mqdm.png", title: "Spider-Man Poster Recreation", category: "character" },
  { file: "mountain_wolf_by_aayushbhattarai_de9mq56.png", title: "Mountain Wolf Illustration", category: "character" },
  { file: "red_panda_by_aayushbhattarai_deavkkn.png", title: "Red Panda Illustration", category: "character" },
  { file: "GOAT.png", title: "Stylized Goat Study", category: "character" },
  { file: "croc.png", title: "Crocodile Study", category: "character" },
  { file: "deer4.png", title: "Deer Silhouette Render", category: "character" },
  { file: "doge.png", title: "Doge Render", category: "character" },
  { file: "alfred.png", title: "Alfred Portrait", category: "character" },
  { file: "kanye.png", title: "Stylized Portrait", category: "character" },

  // Logos & Graphic Design
  { file: "Blender_logo_no_text.svg.png", title: "Blender Icon Study", category: "design" },
  { file: "Godot.png", title: "Godot Engine Graphic", category: "design" },
  { file: "ps.svg", title: "Photoshop Vector Mark", category: "design" },
  { file: "logo-modified.png", title: "Personal Logo Variant", category: "design" },
  { file: "logoo.png", title: "Brand Mark Concept", category: "design" },
  { file: "biohazard.png", title: "Biohazard Emblem", category: "design" },
  { file: "heart.png", title: "Heart Graphic", category: "design" },
  { file: "PETSLOVER.png", title: "Pets Lover Emblem", category: "design" }
];

// =========================================
// 3. Theme Toggle
// =========================================
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const rootEl = document.documentElement;

const savedTheme = localStorage.getItem("theme") || "dark";
rootEl.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀" : "☾";

themeToggle.addEventListener("click", () => {
  const current = rootEl.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  rootEl.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeIcon.textContent = next === "dark" ? "☀" : "☾";
});

// =========================================
// 4. Interactive Background Tabs
// =========================================
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach((p) => {
      p.classList.remove("active");
      p.hidden = true;
    });

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const targetPanel = document.getElementById(`panel-${btn.dataset.tab}`);
    targetPanel.classList.add("active");
    targetPanel.hidden = false;
  });
});

// =========================================
// 5. Render Software Cards
// =========================================
const softwareGrid = document.getElementById("software-grid");

softwareProjects.forEach((proj) => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML = `
    <div>
      <div class="card-top">
        <h3 class="card-title">${proj.title}</h3>
        <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="card-link mono">repo ↗</a>
      </div>
      <p class="card-desc">${proj.description}</p>
    </div>
    <div class="card-tags mono">
      ${proj.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
    </div>
  `;
  softwareGrid.appendChild(card);
});

// =========================================
// 6. Render Visual Archive (3 Rows Default) & Lightbox
// =========================================
const artGrid = document.getElementById("art-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const artMoreWrap = document.getElementById("art-more-wrap");
const artMoreBtn = document.getElementById("art-more-btn");

const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightbox-media");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

let currentFilter = "all";
let isExpanded = false;

function getInitialLimit() {
  // 4 columns on desktop = 12 items (3 rows); 2 columns on mobile = 6 items (3 rows)
  return window.innerWidth <= 768 ? 6 : 12;
}

function renderArt() {
  artGrid.innerHTML = "";
  const filtered = currentFilter === "all"
    ? artArchive
    : artArchive.filter((item) => item.category === currentFilter);

  const limit = getInitialLimit();
  const visibleItems = isExpanded ? filtered : filtered.slice(0, limit);

  visibleItems.forEach((item) => {
    const isVideo = item.file.toLowerCase().endsWith(".mp4");
    const path = `projects/${encodeURIComponent(item.file)}`;
    const tile = document.createElement("button");
    tile.className = "art-item";
    tile.type = "button";
    tile.setAttribute("aria-label", `Open ${item.title}`);

    if (isVideo) {
      tile.innerHTML = `
        <div class="video-tile mono">
          <span class="video-badge">▶ MP4</span>
          <span style="font-size: 11px;">${item.file}</span>
        </div>
        <span class="art-label mono">${item.title}</span>
      `;
    } else {
      tile.innerHTML = `
        <img src="${path}" alt="${item.title}" loading="lazy" />
        <span class="art-label mono">${item.title}</span>
      `;
    }

    tile.addEventListener("click", () => openLightbox(path, item.title, isVideo));
    artGrid.appendChild(tile);
  });

  if (filtered.length > limit) {
    artMoreWrap.hidden = false;
    const remaining = filtered.length - limit;
    artMoreBtn.textContent = isExpanded ? "Show less" : `Show more (+${remaining})`;
  } else {
    artMoreWrap.hidden = true;
  }
}

artMoreBtn.addEventListener("click", () => {
  isExpanded = !isExpanded;
  renderArt();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    isExpanded = false;
    renderArt();
  });
});

function openLightbox(src, title, isVideo) {
  lightboxMedia.innerHTML = isVideo
    ? `<video src="${src}" controls autoplay playsinline></video>`
    : `<img src="${src}" alt="${title}" />`;
  lightboxCaption.textContent = title;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxMedia.innerHTML = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-backdrop").addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

// Initial render
renderArt();
