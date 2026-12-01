const projects = [
  { title: "山海之間・島嶼採集所", student: "林以安、陳品蓁", year: 2025, category: "地方創生", award: "金點新秀設計獎 入圍", image: "photo-1470770841072-f978cf4d019e", tags: "地方 旅行 地景 採集" },
  { title: "日常色票：市場的顏色", student: "周子晴", year: 2025, category: "視覺設計", award: "青春設計節 視覺傳達組 優選", image: "photo-1549490349-8643362247b5", tags: "插畫 色彩 市場 平面" },
  { title: "阿嬤的窗花日記", student: "黃允樂、張庭瑄", year: 2024, category: "產品設計", award: "放視大賞 跨域組 入圍", image: "photo-1493106641515-6b5631de4bb9", tags: "工藝 窗花 生活 文化" },
  { title: "一條街的十種聲音", student: "蘇楷倫", year: 2024, category: "策展企劃", award: "新一代設計展 展場人氣獎", image: "photo-1519608487953-e999c86e7455", tags: "聲音 城市 展覽 田野" },
  { title: "鹽田邊的慢慢商店", student: "蔡雨珊、李沛恩", year: 2023, category: "地方創生", award: "教育部 U-start 創新創業計畫", image: "photo-1518005020951-eccb494ad742", tags: "鹽田 社區 品牌 地方" },
  { title: "摺一座山：紙上的地形", student: "吳芷寧", year: 2023, category: "視覺設計", award: "青春設計節 平面設計組 金獎", image: "photo-1455390582262-044cdead277a", tags: "紙 地圖 山 插畫" },
  { title: "市場剩食的第二人生", student: "林晨恩、陳韋竹", year: 2022, category: "產品設計", award: "放視大賞 產品設計組 優選", image: "photo-1490818387583-1baba5e638af", tags: "永續 食物 循環 再生" },
  { title: "記憶裡的那間照相館", student: "許書妍", year: 2021, category: "策展企劃", award: "新一代設計展 金點新秀贊助特別獎", image: "photo-1516035069371-29a1b244cc32", tags: "攝影 記憶 老屋 展覽" },
  { title: "海風吹來的字", student: "鄭立珊、王子維", year: 2020, category: "視覺設計", award: "金點新秀設計獎 視覺傳達類 入圍", image: "photo-1473116763249-2faaef81ccda", tags: "字體 海洋 島嶼 設計" },
];

const grid = document.querySelector("#project-grid");
const searchInput = document.querySelector("#search-input");
const yearFilter = document.querySelector("#year-filter");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
let activeCategory = "全部";

const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=850&q=80`;
const years = [...new Set(projects.map((project) => project.year))].sort((a, b) => b - a);
years.forEach((year) => yearFilter.insertAdjacentHTML("beforeend", `<option value="${year}">${year}</option>`));

function renderProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase("zh-Hant");
  const year = yearFilter.value;
  const filtered = projects.filter((project) => {
    const searchable = `${project.title} ${project.student} ${project.category} ${project.award} ${project.tags}`.toLocaleLowerCase("zh-Hant");
    return (activeCategory === "全部" || project.category === activeCategory)
      && (year === "全部" || String(project.year) === year)
      && (!query || searchable.includes(query));
  }).sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "zh-Hant"));

  count.textContent = `共 ${filtered.length} 件作品`;
  empty.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
  grid.innerHTML = filtered.map((project) => `
    <article class="project-card">
      <div class="project-image-wrap">
        <img class="project-image" src="${imageUrl(project.image)}" alt="${project.title}作品示意圖" loading="lazy" />
        <span class="project-year">${project.year}</span>
        <span class="project-award">✳ ${project.award}</span>
      </div>
      <div class="project-info">
        <span class="project-category">${project.category.toUpperCase()} / ${project.year}</span>
        <h3>${project.title}</h3>
        <div class="project-meta"><span>${project.student}</span><span class="project-arrow" aria-hidden="true">↗</span></div>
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
  yearFilter.value = "全部";
  activeCategory = "全部";
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "全部"));
  renderProjects();
});
document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? "關閉導覽" : "開啟導覽");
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
