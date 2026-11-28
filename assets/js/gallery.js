(function () {
  function indexOf(viewport) {
    var width = viewport.clientWidth || 1;
    return Math.max(0, Math.round(viewport.scrollLeft / width));
  }

  function bind(root) {
    var viewport = root.querySelector("[data-gallery-viewport]");
    if (!viewport) return;
    var slides = viewport.children;
    if (!slides || slides.length < 2) return;

    var prev = root.querySelector("[data-gallery-prev]");
    var next = root.querySelector("[data-gallery-next]");
    var dots = root.querySelectorAll("[data-gallery-dot]");

    function go(target) {
      var width = viewport.clientWidth || 1;
      var max = slides.length - 1;
      var nextIndex = Math.min(max, Math.max(0, target));
      viewport.scrollTo({ left: width * nextIndex, behavior: "smooth" });
    }

    function sync() {
      var current = indexOf(viewport);
      Array.prototype.forEach.call(dots, function (dot, dotIndex) {
        var on = dotIndex === current;
        dot.setAttribute("aria-current", on ? "true" : "false");
      });
      if (prev) {
        var atStart = current <= 0;
        prev.disabled = atStart;
        prev.setAttribute("aria-disabled", atStart ? "true" : "false");
      }
      if (next) {
        var atEnd = current >= slides.length - 1;
        next.disabled = atEnd;
        next.setAttribute("aria-disabled", atEnd ? "true" : "false");
      }
    }

    if (prev) {
      prev.addEventListener("click", function () {
        go(indexOf(viewport) - 1);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        go(indexOf(viewport) + 1);
      });
    }
    Array.prototype.forEach.call(dots, function (dot, dotIndex) {
      dot.addEventListener("click", function () {
        go(dotIndex);
      });
    });

    var frame = 0;
    viewport.addEventListener(
      "scroll",
      function () {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(sync);
      },
      { passive: true }
    );
    viewport.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(indexOf(viewport) + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(indexOf(viewport) - 1);
      }
    });
    window.addEventListener("resize", sync);
    sync();
  }

  document.querySelectorAll("[data-gallery]").forEach(bind);
})();
