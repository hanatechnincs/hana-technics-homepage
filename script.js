/* =====================================================
   (주)하나테크닉스 / Hana Technics Corp.
   Company website - client-side behavior
   - Mobile navigation toggle (hamburger menu)
   - Accessible menu state via aria-expanded
   - Close menu on link click / Escape / outside click
   - Reset menu state when returning to desktop layout
   ===================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var navToggle = document.getElementById("navToggle");
    var mainNav = document.getElementById("mainNav");

    if (!navToggle || !mainNav) {
      return;
    }

    var DESKTOP_MIN_WIDTH = 821; // keep in sync with the 820px breakpoint in style.css

    function isMenuOpen() {
      return navToggle.getAttribute("aria-expanded") === "true";
    }

    function openMenu() {
      mainNav.classList.add("is-open");
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "메뉴 닫기");
    }

    function closeMenu() {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "메뉴 열기");
    }

    function toggleMenu() {
      if (isMenuOpen()) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    // Hamburger button toggles the mobile menu.
    navToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      toggleMenu();
    });

    // Close the mobile menu after choosing a navigation link.
    mainNav.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest && target.closest("a")) {
        closeMenu();
      }
    });

    // Close the menu with the Escape key.
    document.addEventListener("keydown", function (event) {
      if ((event.key === "Escape" || event.key === "Esc" || event.keyCode === 27) && isMenuOpen()) {
        closeMenu();
        navToggle.focus();
      }
    });

    // Close the menu when clicking/tapping outside the header navigation.
    document.addEventListener("click", function (event) {
      if (!isMenuOpen()) {
        return;
      }
      var target = event.target;
      if (!mainNav.contains(target) && !navToggle.contains(target)) {
        closeMenu();
      }
    });

    // Reset the menu state when the viewport grows to the desktop layout.
    var desktopQuery = window.matchMedia("(min-width: " + DESKTOP_MIN_WIDTH + "px)");

    function handleViewportChange(event) {
      if (event.matches) {
        closeMenu();
      }
    }

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else if (typeof desktopQuery.addListener === "function") {
      // Fallback for older browsers.
      desktopQuery.addListener(handleViewportChange);
    }

    // Initial state: menu closed.
    closeMenu();
  });
})();
