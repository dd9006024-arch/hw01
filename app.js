const projects = [
  { title: "撅望絲銋??餃雀撊潭??", student: "?誑摰??", year: 2025, category: "?唳?萇?", award: "???啁?閮剛????亙?", image: "photo-1470770841072-f978cf4d019e", tags: "?唳 ?? ?唳 ?⊿?" },
  { title: "?亙虜?脩巨嚗??渡?憿", student: "?典???, year: 2025, category: "閬死閮剛?", award: "?閮剛?蝭 閬死?喲?蝯??芷", image: "photo-1549490349-8643362247b5", tags: "? ?脣蔗 撣 撟喲" },
  { title: "?踹洶???望閮?, student: "暺?璅撐摨剔?", year: 2024, category: "?Ｗ?閮剛?", award: "?曇?憭扯? 頝典?蝯??亙?", image: "photo-1493106641515-6b5631de4bb9", tags: "撌亥? 蝒 ?暑 ??" },
  { title: "銝璇???蝔株??, student: "?扑??, year: 2024, category: "蝑?隡?", award: "?唬?隞?身閮? 撅鈭箸除??, image: "photo-1519608487953-e999c86e7455", tags: "?脤 ?? 撅汗 ?圈?" },
  { title: "暽賜???Ｘ??", student: "?⊿??瘝", year: 2023, category: "?唳?萇?", award: "???U-start ?菜?菜平閮", image: "photo-1518005020951-eccb494ad742", tags: "暽賜 蝷曉? ?? ?唳" },
  { title: "?箔?摨批控嚗?銝??啣耦", student: "?唾撖?, year: 2023, category: "閬死閮剛?", award: "?閮剛?蝭 撟喲閮剛?蝯???", image: "photo-1455390582262-044cdead277a", tags: "蝝??啣? 撅??" },
  { title: "撣?拚??洵鈭犖??, student: "??押?姘", year: 2022, category: "?Ｗ?閮剛?", award: "?曇?憭扯? ?Ｗ?閮剛?蝯??芷", image: "photo-1490818387583-1baba5e638af", tags: "瘞貊? 憌 敺芰 ??" },
  { title: "閮鋆∠?????抒擗?, student: "閮望憒?, year: 2021, category: "蝑?隡?", award: "?唬?隞?身閮? ???啁?韐?孵??, image: "photo-1516035069371-29a1b244cc32", tags: "?蔣 閮 ?? 撅汗" },
  { title: "瘚琿◢?嫣???", student: "?剔???摮雁", year: 2020, category: "閬死閮剛?", award: "???啁?閮剛???閬死?喲?憿??亙?", image: "photo-1473116763249-2faaef81ccda", tags: "摮? 瘚瑟? 撜嗅飲 閮剛?" },
];

const grid = document.querySelector("#project-grid");
const searchInput = document.querySelector("#search-input");
const yearFilter = document.querySelector("#year-filter");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
let activeCategory = "?券";

const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=850&q=80`;
const years = [...new Set(projects.map((project) => project.year))].sort((a, b) => b - a);
years.forEach((year) => yearFilter.insertAdjacentHTML("beforeend", `<option value="${year}">${year}</option>`));

function renderProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase("zh-Hant");
  const year = yearFilter.value;
  const filtered = projects.filter((project) => {
    const searchable = `${project.title} ${project.student} ${project.category} ${project.award} ${project.tags}`.toLocaleLowerCase("zh-Hant");
    return (activeCategory === "?券" || project.category === activeCategory)
      && (year === "?券" || String(project.year) === year)
      && (!query || searchable.includes(query));
  }).sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "zh-Hant"));

  count.textContent = `??${filtered.length} 隞嗡??;
  empty.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
  grid.innerHTML = filtered.map((project) => `
    <article class="project-card">
      <div class="project-image-wrap">
        <img class="project-image" src="${imageUrl(project.image)}" alt="${project.title}雿?蝷箸??? loading="lazy" />
        <span class="project-year">${project.year}</span>
        <span class="project-award">??${project.award}</span>
      </div>
      <div class="project-info">
        <span class="project-category">${project.category.toUpperCase()} / ${project.year}</span>
        <h3>${project.title}</h3>
        <div class="project-meta"><span>${project.student}</span><span class="project-arrow" aria-hidden="true">??/span></div>
      </div>
    </article>`).join("");
}

document.querySelector("#category-filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
  renderProjects();
});
searchInput.addEventListener("input", renderProjects);
yearFilter.addEventListener("change", renderProjects);
document.querySelector("#reset-filters").addEventListener("click", () => {
  searchInput.value = "";
  yearFilter.value = "?券";
  activeCategory = "?券";
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "?券"));
  renderProjects();
});
document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? "??撠汗" : "??撠汗");
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
    document.querySelector("#honors").scrollIntoView({ behavior: "smooth" });
  }
});
renderProjects();

