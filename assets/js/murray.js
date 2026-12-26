(function () {
  var root = document.querySelector("[data-moh-browser]");
  if (!root) return;

  var search = root.querySelector("[data-moh-search]");
  var chapter = root.querySelector("[data-moh-chapter]");
  var count = root.querySelector("[data-moh-count]");
  var empty = root.querySelector("[data-moh-empty]");
  var cards = root.querySelectorAll("[data-moh-card]");
  var total = cards.length;

  function apply() {
    var query = ((search && search.value) || "").trim().toLowerCase();
    var selected = (chapter && chapter.value) || "";
    var shown = 0;

    Array.prototype.forEach.call(cards, function (card) {
      var haystack = card.getAttribute("data-search") || "";
      var cardChapter = card.getAttribute("data-chapter") || "";
      var matchQuery = !query || haystack.indexOf(query) !== -1;
      var matchChapter = !selected || cardChapter === selected;
      var visible = matchQuery && matchChapter;
      card.hidden = !visible;
      if (visible) shown += 1;
    });

    if (count) {
      count.textContent = "Showing " + shown + " of " + total + " quotes";
    }
    if (empty) {
      empty.hidden = shown !== 0;
    }
  }

  if (search) {
    search.addEventListener("input", apply);
  }
  if (chapter) {
    chapter.addEventListener("change", apply);
  }

  apply();
})();
