# Testing Checklist

Open `index.html` in a modern browser and verify:

1. Desktop: header, hero, statistics, four book cards, about section and footer align correctly.
2. Tablet: book cards display in two columns without horizontal scrolling.
3. Mobile: hero and footer stack; navigation remains usable; cards fit the screen.
4. Search `Atomic Habits`: only that book remains visible.
5. Search `Paulo Coelho`: The Alchemist remains visible.
6. Search a term such as `nonexistent`: no cards show and the empty-state message appears.
7. Clear the search field: all featured books return.
8. Submit an empty search: all featured books remain visible.
9. Submit a query with spaces around it: matching still works because input is trimmed.
10. Check browser console: normal searches should not produce errors.

Input validation: the search field has a 60-character maximum and JavaScript also checks the length before searching.
