/* =========================
   DOM REFERENCES
========================= */

const templateList =
document.getElementById("templateList");

const frame =
document.getElementById("previewFrame");

const previewTitle =
document.getElementById("previewTitle");

const emptyState =
document.getElementById("emptyState");

const sidebar =
document.querySelector(".sidebar");

const sidebarOverlay =
document.getElementById("sidebarOverlay");

const mobileMenuBtn =
document.getElementById("mobileMenuBtn");

const closeSidebarBtn =
document.getElementById("closeSidebarBtn");

let currentPath = "";

/* =========================
   TEMPLATE CONFIG
========================= */

const TEMPLATE_CONFIG = {

  headphones: {

    folder: "headphones/",

    label: "Headphones",

    templates: [

      {
        name: "3D Headphone Experience",
        file: "index.html"
      }

    ]

  },

  real_estate: {

    folder: "Real_Estate/",

    label: "Real Estate",

    templates: [

      {
        name: "Luxury Villa 3D",
        file: "index.html"
      }

    ]

  }

};

/* =========================
   MOBILE SIDEBAR
========================= */

mobileMenuBtn?.addEventListener("click", () => {

  sidebar.classList.add("active");

  sidebarOverlay.classList.add("active");

});

closeSidebarBtn?.addEventListener("click", () => {

  sidebar.classList.remove("active");

  sidebarOverlay.classList.remove("active");

});

sidebarOverlay?.addEventListener("click", () => {

  sidebar.classList.remove("active");

  sidebarOverlay.classList.remove("active");

});

/* =========================
   LOAD CATEGORY
========================= */

function loadCategory(button, categoryKey) {

  document
    .querySelectorAll(".category-btn")
    .forEach(btn => {

      btn.classList.remove("active");

    });

  button.classList.add("active");

  templateList.innerHTML = "";

  const category =
    TEMPLATE_CONFIG[categoryKey];

  category.templates.forEach((tpl, index) => {

    const card =
      document.createElement("div");

    card.className =
      "template-card p-4 bg-slate-800 hover:bg-slate-700 rounded-xl cursor-pointer border border-slate-700 hover:border-blue-500 transition";

    card.innerHTML = `

      <div class="flex items-center gap-4">

        <div
          class="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">

          ${index + 1}

        </div>

        <div>

          <h4 class="font-semibold text-white">

            ${tpl.name}

          </h4>

          <p class="text-sm text-slate-400">

            ${tpl.file}

          </p>

        </div>

      </div>

    `;

    card.onclick = () => {

      document
        .querySelectorAll(".template-card")
        .forEach(c => {

          c.classList.remove("active");

        });

      card.classList.add("active");

      loadTemplate(categoryKey, index);

      sidebar.classList.remove("active");

      sidebarOverlay.classList.remove("active");

    };

    templateList.appendChild(card);

  });

}

/* =========================
   LOAD TEMPLATE
========================= */

function loadTemplate(categoryKey, index) {

  const category =
    TEMPLATE_CONFIG[categoryKey];

  const template =
    category.templates[index];

  currentPath =
    category.folder + template.file;

  frame.src = currentPath;

  previewTitle.textContent =
    template.name;

  emptyState.style.display = "none";

}

/* =========================
   OPEN IN NEW TAB
========================= */

function openNewTab() {

  if (!currentPath) {

    alert("Please select a template first");

    return;

  }

  window.open(currentPath, "_blank");

}

/* =========================
   FULLSCREEN
========================= */

function openFullscreen() {

  if (!currentPath) {

    alert("Please select a template first");

    return;

  }

  if (frame.requestFullscreen) {

    frame.requestFullscreen();

  }

}