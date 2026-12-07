document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. RESPONSIVE NAVBAR DROPDOWN HANDLER
  // ==========================================
  const navLinksContainer = document.querySelector(".top-nav-links");
  
  if (navLinksContainer) {
    let menuWrapper = navLinksContainer.querySelector(".nav-dropdown-menu-items");
    let dropdownToggleBtn = navLinksContainer.querySelector(".nav-dropdown-toggle");

    if (!menuWrapper) {
      menuWrapper = document.createElement("div");
      menuWrapper.className = "nav-dropdown-menu-items";
      
      const navChildren = Array.from(navLinksContainer.children);
      navChildren.forEach(child => menuWrapper.appendChild(child));

      dropdownToggleBtn = document.createElement("button");
      dropdownToggleBtn.type = "button";
      dropdownToggleBtn.className = "nav-dropdown-toggle";
      dropdownToggleBtn.innerHTML = "Menu ▼";

      navLinksContainer.appendChild(dropdownToggleBtn);
      navLinksContainer.appendChild(menuWrapper);

      dropdownToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navLinksContainer.classList.toggle("open");
      });

      document.addEventListener("click", () => {
        navLinksContainer.classList.remove("open");
      });
    }

    function checkLayout() {
      const isCompact = window.innerWidth < 1100 || window.devicePixelRatio < 0.99;
      if (isCompact) {
        navLinksContainer.classList.add("nav-dropdown-active");
      } else {
        navLinksContainer.classList.remove("nav-dropdown-active");
        navLinksContainer.classList.remove("open");
      }
    }

    window.addEventListener("resize", checkLayout);
    checkLayout();
  }

  // ==========================================
  // 2. GAME HUB LOGIC (Search, Favorites, Recent)
  // ==========================================
  const searchInput = document.getElementById("gameSearchInput");
  const clearBtn = document.getElementById("searchClearBtn");
  const noResultsMsg = document.getElementById("noResultsMessage");
  const pageList = document.getElementById("pageList");
  const sortButtons = document.querySelectorAll(".sort-pill-btn");
  const randomGameBtn = document.getElementById("randomGameBtn");

  const favoritesSection = document.getElementById("favoritesSection");
  const favoritesList = document.getElementById("favoritesList");
  const recentSection = document.getElementById("recentSection");
  const recentList = document.getElementById("recentList");

  let currentSortOrder = "default";

  // Load Favorites & Recently Played from localStorage
  let favorites = JSON.parse(localStorage.getItem("galaxy_favorites") || "[]");
  let recentlyPlayed = JSON.parse(localStorage.getItem("galaxy_recently_played") || "[]");

  function getAllMasterItems() {
    return pageList ? Array.from(pageList.querySelectorAll("li")) : [];
  }

  // Setup favorite buttons and click trackers on game cards
  function setupGameItem(li) {
    const title = li.getAttribute("data-title");
    const link = li.querySelector("a");

    const existingBtn = li.querySelector(".fav-btn");
    if (existingBtn) existingBtn.remove();

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    const isFav = favorites.includes(title);
    favBtn.className = "fav-btn" + (isFav ? " favorited" : "");
    favBtn.textContent = isFav ? "FAVORITED" : "FAVORITE";
    favBtn.setAttribute("aria-label", "Toggle favorite for " + title);

    favBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(title);
    });

    li.appendChild(favBtn);

    if (link) {
      link.addEventListener("click", () => {
        recordRecentlyPlayed(title);
      });
    }
  }

  getAllMasterItems().forEach(setupGameItem);

  function toggleFavorite(title) {
    if (favorites.includes(title)) {
      favorites = favorites.filter(t => t !== title);
    } else {
      favorites.push(title);
    }
    localStorage.setItem("galaxy_favorites", JSON.stringify(favorites));

    document.querySelectorAll(`li[data-title="${title}"] .fav-btn`).forEach(btn => {
      const isFav = favorites.includes(title);
      btn.className = "fav-btn" + (isFav ? " favorited" : "");
      btn.textContent = isFav ? "FAVORITED" : "FAVORITE";
    });

    renderDynamicSections();
  }

  function recordRecentlyPlayed(title) {
    recentlyPlayed = recentlyPlayed.filter(t => t !== title);
    recentlyPlayed.unshift(title);
    if (recentlyPlayed.length > 6) recentlyPlayed.pop(); // Capped strictly at 6
    localStorage.setItem("galaxy_recently_played", JSON.stringify(recentlyPlayed));
  }

  // Random Game Selector
  if (randomGameBtn) {
    randomGameBtn.addEventListener("click", () => {
      const allItems = getAllMasterItems().filter(li => li.style.display !== "none");
      if (allItems.length === 0) return;
      const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
      const targetLink = randomItem.querySelector("a");
      if (targetLink) {
        recordRecentlyPlayed(randomItem.getAttribute("data-title"));
        window.location.href = targetLink.href;
      }
    });
  }

  // Render Favorites and Recently Played sections
  function renderDynamicSections() {
    const masterItems = getAllMasterItems();

    // Favorites Section
    if (favorites.length > 0) {
      if (favoritesSection) favoritesSection.style.display = "block";
      if (favoritesList) {
        favoritesList.innerHTML = "";
        favorites.forEach(title => {
          const originalLi = masterItems.find(li => li.getAttribute("data-title") === title);
          if (originalLi) {
            const clone = originalLi.cloneNode(true);
            setupGameItem(clone);
            favoritesList.appendChild(clone);
          }
        });
      }
    } else {
      if (favoritesSection) favoritesSection.style.display = "none";
    }

    // Recently Played Section (Capped at 6)
    if (recentlyPlayed.length > 0) {
      if (recentSection) recentSection.style.display = "block";
      if (recentList) {
        recentList.innerHTML = "";
        recentlyPlayed.slice(0, 6).forEach(title => {
          const originalLi = masterItems.find(li => li.getAttribute("data-title") === title);
          if (originalLi) {
            const clone = originalLi.cloneNode(true);
            setupGameItem(clone);
            recentList.appendChild(clone);
          }
        });
      }
    } else {
      if (recentSection) recentSection.style.display = "none";
    }
  }

  // Filter and Sort Main List
  function filterAndSortGames() {
    if (!searchInput || !pageList) return;
    const query = searchInput.value.toLowerCase().trim();
    const items = getAllMasterItems();
    let visibleCount = 0;

    items.forEach(li => {
      const title = (li.getAttribute("data-title") || "").toLowerCase();
      if (title.includes(query)) {
        li.style.display = "";
        visibleCount++;
      } else {
        li.style.display = "none";
      }
    });

    if (noResultsMsg) {
      noResultsMsg.style.display = (visibleCount === 0 && items.length > 0) ? "block" : "none";
    }

    if (currentSortOrder === "az" || currentSortOrder === "za") {
      items.sort((a, b) => {
        const titleA = (a.getAttribute("data-title") || "").toLowerCase();
        const titleB = (b.getAttribute("data-title") || "").toLowerCase();
        return currentSortOrder === "az"
          ? titleA.localeCompare(titleB)
          : titleB.localeCompare(titleA);
      });
      items.forEach(li => pageList.appendChild(li));
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (clearBtn) clearBtn.classList.toggle("visible", searchInput.value.length > 0);
      filterAndSortGames();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.classList.remove("visible");
      filterAndSortGames();
      searchInput.focus();
    });
  }

  sortButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      sortButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentSortOrder = btn.getAttribute("data-sort");
      filterAndSortGames();
    });
  });

  renderDynamicSections();
});
