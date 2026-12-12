// 2026 先天大道頻道 Top 20 原始影片資料（2026/12/13 統計）
const RAW_VIDEOS = [
  { rank: 1, deity: "濟公活佛慈訓", title: "天路", key: "女", views: 39.0, published: "5 個月前", url: "https://www.youtube.com/watch?v=_8U__MOCtr8" },
  { rank: 2, deity: "濟公活佛慈訓", title: "謝謝這輩子讓我遇見道｜謝謝這輩子能夠遇見你", key: "男", views: 14.0, published: "3 個月前", url: "https://www.youtube.com/watch?v=Vc96kfkmBeU" },
  { rank: 3, deity: "濟公活佛慈訓", title: "天路", key: "男", views: 6.6, published: "5 個月前", url: "https://www.youtube.com/watch?v=NcnExMYbyQg" },
  { rank: 4, deity: "濟公活佛慈訓", title: "體悟｜攙扶", key: "女", views: 6.0, published: "6 個月前", url: "https://www.youtube.com/watch?v=_QPIjPvvFE0" },
  { rank: 5, deity: "關聖帝君慈訓", title: "忠義護道場｜古月照今塵", key: "男", views: 4.9, published: "3 個月前", url: "https://www.youtube.com/watch?v=o2BdDvMJC3s" },
  { rank: 6, deity: "濟公活佛慈訓", title: "師與徒一道同風駕法舟｜最遠的你是我最近的愛", key: "男", views: 4.9, published: "3 個月前", url: "https://www.youtube.com/watch?v=H5uSn9KO4xM" },
  { rank: 7, deity: "濟公活佛慈訓", title: "塵外妙境", key: "無區分", views: 3.2, published: "6 個月前", url: "https://www.youtube.com/watch?v=JJywbopcCt8" },
  { rank: 8, deity: "濟公活佛慈訓", title: "把心燈點亮｜見山", key: "男", views: 3.0, published: "2 個月前", url: "https://www.youtube.com/watch?v=Iek6QX16CIw" },
  { rank: 9, deity: "五殿閻王慈訓", title: "一部白陽史｜古月照今塵", key: "男", views: 2.6, published: "5 個月前", url: "https://www.youtube.com/watch?v=MApuGALwPBI" },
  { rank: 10, deity: "濟公和尚慈訓", title: "造賢奇｜半壺紗", key: "無區分", views: 2.0, published: "4 個月前", url: "https://www.youtube.com/watch?v=1Rt6pMx6YR4" },
  { rank: 11, deity: "濟公活佛慈訓", title: "我心自有佛陪伴｜人生何處不相逢", key: "女", views: 1.9, published: "5 個月前", url: "https://www.youtube.com/watch?v=1_pxVnJLnBc" },
  { rank: 12, deity: "南極仙翁&濟公活佛慈訓", title: "愿大力大｜天大地大", key: "男", views: 1.7, published: "3 個月前", url: "https://www.youtube.com/watch?v=DZ0Uf4Pyko4" },
  { rank: 13, deity: "濟公活佛慈訓", title: "徒來與不來師都在等候｜來與不來我都在等你", key: "男", views: 1.5, published: "5 個月前", url: "https://www.youtube.com/watch?v=2AZm8BB4wQI" },
  { rank: 14, deity: "濟公活佛慈訓", title: "修道的路｜回家的路", key: "女", views: 1.5, published: "5 個月前", url: "https://www.youtube.com/watch?v=ojmjPPknevQ" },
  { rank: 15, deity: "濟公活佛慈訓", title: "謝謝這輩子讓我遇見道｜謝謝這輩子能夠遇見你", key: "女", views: 1.5, published: "3 個月前", url: "https://www.youtube.com/watch?v=xR12h7v7fJU" },
  { rank: 16, deity: "濟公活佛慈訓", title: "過火", key: "男", views: 1.5, published: "3 個月前", url: "https://www.youtube.com/watch?v=2CtNhRyAyGQ" },
  { rank: 17, deity: "濟公活佛慈訓", title: "誰能理會｜一曲紅塵", key: "女", views: 1.5, published: "6 個月前", url: "https://www.youtube.com/watch?v=Cd2oqWbdkI0" },
  { rank: 18, deity: "濟公活佛慈訓", title: "思徒｜白狐", key: "女", views: 1.4, published: "7 個月前", url: "https://www.youtube.com/watch?v=L1jK01SdmVk" },
  { rank: 19, deity: "南極仙翁&濟公活佛慈訓", title: "愿大力大｜天大地大", key: "女", views: 1.4, published: "3 個月前", url: "https://www.youtube.com/watch?v=1ehuz8nFaqw" },
  { rank: 20, deity: "濟公活佛慈訓", title: "菩提樹下師為你付出｜菩提樹下我為你流淚", key: "男", views: 1.2, published: "7 個月前", url: "https://www.youtube.com/watch?v=A1bervyPFUw" }
];

// 依歌名合併男女調計算 17 首排行
function buildMergedSongs() {
  const map = new Map();
  for (const item of RAW_VIDEOS) {
    const groupKey = `${item.deity}｜${item.title}`;
    if (!map.has(groupKey)) {
      map.set(groupKey, {
        deity: item.deity,
        title: item.title,
        totalViews: 0,
        items: [],
        bestOriginalRank: item.rank
      });
    }
    const g = map.get(groupKey);
    g.totalViews = Math.round((g.totalViews + item.views) * 10) / 10;
    g.items.push(item);
    g.bestOriginalRank = Math.min(g.bestOriginalRank, item.rank);
  }

  return Array.from(map.values())
    .sort((a, b) => {
      if (b.totalViews !== a.totalViews) return b.totalViews - a.totalViews;
      return a.bestOriginalRank - b.bestOriginalRank;
    })
    .map((g, idx) => ({
      rank: idx + 1,
      ...g,
      isMerged: g.items.length > 1,
      keys: g.items.map((x) => x.key)
    }));
}

const MERGED_SONGS = buildMergedSongs();

// State
let currentMode = "merged"; // "merged" | "raw"
let currentFilter = "all";
let searchQuery = "";

// Elements
const tabMerged = document.getElementById("tabMerged");
const tabRaw = document.getElementById("tabRaw");
const searchInput = document.getElementById("searchInput");
const btnClearSearch = document.getElementById("btnClearSearch");
const filterChips = document.querySelectorAll(".filter-chip");
const resultCount = document.getElementById("resultCount");
const rankingList = document.getElementById("rankingList");
const btnFontSize = document.getElementById("btnFontSize");
const btnPoster = document.getElementById("btnPoster");
const posterModal = document.getElementById("posterModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const btnCloseModal = document.getElementById("btnCloseModal");

function formatViews(v) {
  return Number.isInteger(v) ? `${v} 萬` : `${v.toFixed(1)} 萬`;
}

function matchesFilter(entry, isMergedMode) {
  const q = searchQuery.trim().toLowerCase();
  if (q) {
    const haystack = `${entry.deity} ${entry.title}`.toLowerCase();
    if (!haystack.includes(q)) return false;
  }

  const isJigong = entry.deity.includes("濟公");
  const keys = isMergedMode ? entry.keys : [entry.key];

  switch (currentFilter) {
    case "merged":
      return isMergedMode ? entry.isMerged : false;
    case "jigong":
      return isJigong;
    case "other-deity":
      return !isJigong;
    case "male":
      return keys.includes("男");
    case "female":
      return keys.includes("女");
    default:
      return true;
  }
}

function render() {
  const isMergedMode = currentMode === "merged";
  const source = isMergedMode ? MERGED_SONGS : RAW_VIDEOS;
  const maxViews = isMergedMode ? 45.6 : 39.0;

  // Toggle "僅看男女調合併" visibility cleanly
  const mergedChip = document.querySelector('.filter-chip[data-filter="merged"]');
  if (mergedChip) {
    mergedChip.style.display = isMergedMode ? "inline-block" : "none";
    if (!isMergedMode && currentFilter === "merged") {
      currentFilter = "all";
      filterChips.forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));
    }
  }

  const filtered = source.filter((item) => matchesFilter(item, isMergedMode));
  resultCount.textContent = `顯示 ${filtered.length} 筆結果（共 ${source.length} 筆）`;

  if (filtered.length === 0) {
    rankingList.innerHTML = `
      <div class="empty-state">
        找不到符合「${escapeHtml(searchQuery || "目前條件")}」的曲目，請嘗試更換關鍵字或重設篩選。
      </div>`;
    return;
  }

  rankingList.innerHTML = filtered
    .map((entry) => {
      const views = isMergedMode ? entry.totalViews : entry.views;
      const pct = Math.max(4, Math.round((views / maxViews) * 100));
      const rankClass =
        entry.rank === 1
          ? "rank-1"
          : entry.rank === 2
          ? "rank-2 rank-top3"
          : entry.rank === 3
          ? "rank-3 rank-top3"
          : "";
      const mergedClass = isMergedMode && entry.isMerged ? "is-merged" : "";

      let metaTags = `<span class="tag-deity">${escapeHtml(entry.deity)}</span>`;
      let playButtons = "";

      if (isMergedMode) {
        if (entry.isMerged) {
          const detailText = entry.items
            .map((it) => `${it.key}調 ${formatViews(it.views)}`)
            .join(" ＋ ");
          metaTags += `<span class="tag-merged">男女合併｜${detailText}</span>`;
        } else {
          const singleKey = entry.items[0].key;
          const label = singleKey === "無區分" ? "無區分男女調" : `僅${singleKey}調進榜`;
          metaTags += `<span>${label}</span>`;
        }
        playButtons = entry.items
          .map((it) => {
            const label = it.key === "無區分" ? "▶ 觀看影片" : `▶ ${it.key}調`;
            return `<a class="play-btn" href="${it.url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
          })
          .join("");
      } else {
        const keyLabel = entry.key === "無區分" ? "無區分男女調" : `${entry.key}調`;
        metaTags += `<span>${keyLabel}</span><span>· ${escapeHtml(entry.published)}</span>`;
        playButtons = `<a class="play-btn" href="${entry.url}" target="_blank" rel="noopener noreferrer">▶ 觀看影片</a>`;
      }

      return `
        <article class="song-card ${rankClass} ${mergedClass}">
          <div class="rank-badge" aria-label="第 ${entry.rank} 名">${entry.rank}</div>
          <div class="song-main">
            <h2 class="song-title">${escapeHtml(entry.title)}</h2>
            <div class="song-meta">${metaTags}</div>
          </div>
          <div class="song-actions">
            <div class="view-count">${formatViews(views)}</div>
            <div class="bar-track" aria-hidden="true">
              <div class="bar-fill" style="width: ${pct}%"></div>
            </div>
            <div class="play-links">${playButtons}</div>
          </div>
        </article>`;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Event Listeners
tabMerged.addEventListener("click", () => {
  currentMode = "merged";
  tabMerged.classList.add("active");
  tabMerged.setAttribute("aria-selected", "true");
  tabRaw.classList.remove("active");
  tabRaw.setAttribute("aria-selected", "false");
  render();
});

tabRaw.addEventListener("click", () => {
  currentMode = "raw";
  tabRaw.classList.add("active");
  tabRaw.setAttribute("aria-selected", "true");
  tabMerged.classList.remove("active");
  tabMerged.setAttribute("aria-selected", "false");
  render();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  btnClearSearch.classList.toggle("hidden", !searchQuery);
  render();
});

btnClearSearch.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  btnClearSearch.classList.add("hidden");
  searchInput.focus();
  render();
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    currentFilter = chip.dataset.filter;
    filterChips.forEach((c) => c.classList.toggle("active", c === chip));
    render();
  });
});

btnFontSize.addEventListener("click", () => {
  const isLarge = document.documentElement.classList.toggle("large-text");
  btnFontSize.setAttribute("aria-pressed", String(isLarge));
  btnFontSize.textContent = isLarge ? "Aa 標準字" : "Aa 大字模式";
});

function openModal() {
  posterModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  posterModal.classList.add("hidden");
  document.body.style.overflow = "";
}

btnPoster.addEventListener("click", openModal);
btnCloseModal.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !posterModal.classList.contains("hidden")) {
    closeModal();
  }
});

// Initial render
render();
