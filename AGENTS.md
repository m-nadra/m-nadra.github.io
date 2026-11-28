# Portfolio

- Projekt to statyczna witryna Astro z TypeScript. Kod źródłowy znajduje się w `src/`.
- Trasy definiują pliki w `src/pages/`: portfolio (`/`), projekty (`/projekty/`) i blog (`/blog/`).
- Uruchom lokalny serwer poleceniem `npm run dev`.
- Przed zakończeniem zmian uruchom `npm run check`, `npm run typecheck` i `npm run build`. Do formatowania użyj `npm run format`.
- GitHub Actions przekazuje adres i ścieżkę bazową GitHub Pages do Astro. Przy odwołaniach do lokalnych tras i zasobów uwzględniaj `import.meta.env.BASE_URL`.
