
(function () {
  "use strict";

  function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderIcons);
  } else {
    renderIcons();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var drawer   = document.getElementById("land-drawer");
    var backdrop = document.getElementById("land-drawer-backdrop");
    var openBtn  = document.getElementById("land-nav-toggle");
    var closeBtn = document.getElementById("land-drawer-close");

    if (!drawer || !openBtn) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      backdrop.classList.add("is-open");
      document.body.classList.add("land-drawer-open");
      openBtn.setAttribute("aria-expanded", "true");
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      backdrop.classList.remove("is-open");
      document.body.classList.remove("land-drawer-open");
      openBtn.setAttribute("aria-expanded", "false");
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    // Close when a nav link is tapped (SPA-friendly: drawer closes before navigation)
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 860) closeDrawer();
      });
    });

    // Reset if the user rotates / resizes to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  });
})();

(function () {
  var type = new URLSearchParams(location.search).get("type");
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  document.querySelectorAll("form.enquiry").forEach(function (form) {
    var el = form.elements;
    if (type === "demo" || type === "quote") el["type"].value = type;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var subject = "Librya: " + el["type"].options[el["type"].selectedIndex].text;
      var text = subject + "\n\nName: " + el["name"].value + "\nEmail: " + el["email"].value +
        "\nSchool: " + el["school"].value + "\n\n" + el["message"].value;
      if (e.submitter && e.submitter.value === "email") {
        location.href = "mailto:hello@librya.co.ke?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      } else {
        window.open("https://wa.me/254701519479?text=" + encodeURIComponent(text), "_blank", "noopener");
      }
    });
  });
})();
