document.addEventListener("DOMContentLoaded", () => {
  const navLinksContainer = document.querySelector(".top-nav-links");
  
  if (navLinksContainer) {
    // Wrap nav items into a dropdown container if not already wrapped
    if (!navLinksContainer.querySelector(".nav-dropdown-menu-items")) {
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
    }

    // Reliable check: trigger dropdown mode if window is zoomed out or shrunk below a certain width threshold
    function checkLayout() {
      // You can adjust this pixel width threshold (e.g., 1100px) to match when your nav starts crowding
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
});
