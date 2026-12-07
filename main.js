document.addEventListener("DOMContentLoaded", () => {
  const navLinksContainer = document.querySelector(".top-nav-links");
  
  if (navLinksContainer) {
    const navChildren = Array.from(navLinksContainer.children);
    const menuWrapper = document.createElement("div");
    menuWrapper.className = "nav-dropdown-menu-items";
    navChildren.forEach(child => menuWrapper.appendChild(child));

    const dropdownToggleBtn = document.createElement("button");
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

    function checkZoomAndLayout() {
      // Activates dropdown menu mode whenever browser zoom drops below 100% (devicePixelRatio < 0.99)
      const isZoomedOut = window.devicePixelRatio < 0.99;
      if (isZoomedOut) {
        navLinksContainer.classList.add("nav-dropdown-active");
      } else {
        navLinksContainer.classList.remove("nav-dropdown-active");
        navLinksContainer.classList.remove("open");
      }
    }

    window.addEventListener("resize", checkZoomAndLayout);
    checkZoomAndLayout();
  }
});
