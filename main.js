// Vennik Painting — shared behaviours

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
      });
    });
  }

  // Project filter tabs (projects.html)
  var filterBtns = document.querySelectorAll(".filter-btn");
  var tiles = document.querySelectorAll("[data-category]");
  if (filterBtns.length && tiles.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var filter = btn.getAttribute("data-filter");
        tiles.forEach(function (tile) {
          var show = filter === "all" || tile.getAttribute("data-category") === filter;
          tile.style.display = show ? "" : "none";
        });
      });
    });
  }

  // Contact / quote form — front-end only demo handling
  var form = document.querySelector("#quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var success = document.querySelector(".form-success");
      if (success) {
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });
  }
});
