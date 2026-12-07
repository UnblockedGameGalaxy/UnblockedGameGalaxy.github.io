document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("gameSearchInput");
  const clearBtn = document.getElementById("searchClearBtn");
  const noResultsMsg = document.getElementById("noResultsMessage");
  const pageList = document.getElementById("pageList");
  const sortButtons = document.querySelectorAll(".sort-pill-btn");

  let currentSortOrder = "default";

  // Grab all game list items initially
  function getAllMasterItems() {
    return pageList ? Array.from(pageList.querySelectorAll("li")) : [];
  }

  // Filter and Sort Handler
  function filterAndSortGames() {
    if (!searchInput || !pageList) return;
    const query = searchInput.value.toLowerCase().trim();
    const items = getAllMasterItems();
    let visibleCount = 0;

    // Filter by search query
    items.forEach(li => {
      const title = (li.getAttribute("data-title") || "").toLowerCase();
      if (title.includes(query)) {
        li.style.display = "";
        visibleCount++;
      } else {
        li.style.display = "none";
      }
    });

    // Show or hide "no results" message
    if (noResultsMsg) {
      noResultsMsg.style.display = (visibleCount === 0 && items.length > 0) ? "block" : "none";
    }

    // Sort items if A-Z or Z-A is selected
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

  // Search Input Event Listener
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (clearBtn) clearBtn.classList.toggle("visible", searchInput.value.length > 0);
      filterAndSortGames();
    });
  }

  // Clear Search Button Event Listener
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.classList.remove("visible");
      filterAndSortGames();
      searchInput.focus();
    });
  }

  // Sort Pill Buttons Event Listeners
  sortButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      sortButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentSortOrder = btn.getAttribute("data-sort");
      filterAndSortGames();
    });
  });
});
