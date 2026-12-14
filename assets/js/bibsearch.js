import { highlightSearchTerm } from "./highlight-search-term.js";

document.addEventListener("DOMContentLoaded", function () {
  const inputEl = document.getElementById("bibsearch");
  const chips = Array.from(document.querySelectorAll(".bib-chip"));
  const countEl = document.getElementById("bib-count");
  let activeFilter = "all";

  const matchesTopic = (li) => {
    if (activeFilter === "all") return true;
    const row = li.querySelector(".row[data-topics]");
    if (!row) return true;
    if (activeFilter === "code") {
      return row.dataset.hasCode === "true";
    }
    const topics = (row.dataset.topics || "").split(/\s+/).filter(Boolean);
    return topics.includes(activeFilter);
  };

  const applyFilters = () => {
    const searchTerm = inputEl ? inputEl.value.trim().toLowerCase() : "";
    document.querySelectorAll(".bibliography, .unloaded").forEach((element) => element.classList.remove("unloaded"));

    const allItems = Array.from(document.querySelectorAll(".bibliography > li"));
    const nonMatchingText = new Set();

    if (CSS.highlights) {
      CSS.highlights.delete("search");
      if (searchTerm) {
        const res = highlightSearchTerm({ search: searchTerm, selector: ".bibliography > li" });
        if (res) {
          res.forEach((el) => nonMatchingText.add(el));
        }
      }
    } else if (searchTerm) {
      allItems.forEach((el) => {
        if (el.innerText.toLowerCase().indexOf(searchTerm) === -1) {
          nonMatchingText.add(el);
        }
      });
    }

    let visibleCount = 0;
    allItems.forEach((li) => {
      const ok = matchesTopic(li) && !nonMatchingText.has(li);
      if (!ok) {
        li.classList.add("unloaded");
      } else {
        visibleCount += 1;
      }
    });

    document.querySelectorAll("h2.bibliography").forEach(function (element) {
      let iterator = element.nextElementSibling;
      let hideFirstGroupingElement = true;
      while (iterator && iterator.tagName !== "H2") {
        if (iterator.tagName === "OL") {
          const ol = iterator;
          const unloadedSiblings = ol.querySelectorAll(":scope > li.unloaded");
          const totalSiblings = ol.querySelectorAll(":scope > li");

          if (unloadedSiblings.length === totalSiblings.length) {
            ol.previousElementSibling.classList.add("unloaded");
            ol.classList.add("unloaded");
          } else {
            hideFirstGroupingElement = false;
          }
        }
        iterator = iterator.nextElementSibling;
      }
      if (hideFirstGroupingElement) {
        element.classList.add("unloaded");
      }
    });

    if (countEl) {
      const total = allItems.length;
      countEl.textContent =
        visibleCount === total ? `${total} publications` : `Showing ${visibleCount} of ${total} publications`;
    }
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      chips.forEach((btn) => {
        const isActive = btn === chip;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      applyFilters();
    });
  });

  const updateInputField = () => {
    const hashValue = decodeURIComponent(window.location.hash.substring(1));
    if (inputEl) inputEl.value = hashValue;
    applyFilters();
  };

  let timeoutId;
  if (inputEl) {
    inputEl.addEventListener("input", function () {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => applyFilters(), 200);
    });
  }

  window.addEventListener("hashchange", updateInputField);

  updateInputField();
});
