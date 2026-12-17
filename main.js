(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");

  function onScroll() {
    header.classList.toggle("at-top", window.scrollY < 24);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  var reviewToggle = document.getElementById("review-toggle");
  var reviewMore = document.getElementById("review-more");
  if (reviewToggle && reviewMore) {
    reviewToggle.addEventListener("click", function () {
      var open = reviewMore.hasAttribute("hidden");
      if (open) {
        reviewMore.removeAttribute("hidden");
      } else {
        reviewMore.setAttribute("hidden", "");
      }
      reviewToggle.setAttribute("aria-expanded", open ? "true" : "false");
      reviewToggle.textContent = open ? "Show fewer reviews" : "See more reviews";
    });
  }
})();
