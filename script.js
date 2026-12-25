// Library Hub: safe, small client-side search with validation and error logging.
"use strict";

(function () {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("bookSearch");
  const grid = document.getElementById("bookGrid");
  const cards = Array.from(document.querySelectorAll(".book-card"));
  const message = document.getElementById("resultMessage");
  const emptyState = document.getElementById("emptyState");

  function logError(context, error) {
    // Keep a useful message in the browser console without breaking the page.
    console.error(`[Library Hub] ${context}:`, error);
  }

  function searchBooks(query) {
    if (typeof query !== "string") {
      throw new TypeError("Search query must be text.");
    }
    const normalizedQuery = query.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.dataset.title || "";
      const author = card.dataset.author || "";
      const matches = !normalizedQuery || title.includes(normalizedQuery) || author.includes(normalizedQuery);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    emptyState.hidden = visibleCount !== 0;
    message.textContent = normalizedQuery
      ? `${visibleCount} book${visibleCount === 1 ? "" : "s"} found for "${query.trim()}".`
      : "Showing all featured books.";
    return visibleCount;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      const query = input.value;
      if (query.length > 60) {
        message.textContent = "Please keep your search under 60 characters.";
        return;
      }
      searchBooks(query);
    } catch (error) {
      logError("Unable to search books", error);
      message.textContent = "Something went wrong. Please refresh and try again.";
    }
  });

  input.addEventListener("input", () => {
    try {
      if (input.value.trim() === "") searchBooks("");
    } catch (error) {
      logError("Unable to reset book search", error);
    }
  });

  // Guard against unexpected setup problems so the page remains usable.
  try {
    if (!form || !input || !grid || cards.length === 0 || !message || !emptyState) {
      throw new Error("A required Library Hub page element is missing.");
    }
  } catch (error) {
    logError("Page initialization check failed", error);
  }
})();
