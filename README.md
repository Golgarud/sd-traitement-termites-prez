# SD Traitement Termites · présentation avant / après

Une page qui présente la refonte du site de SD Traitement Termites : l’ancien site WordPress face au nouveau site Astro, chiffres à l’appui.

Elle reprend l’apparence du site public de Keirozen (`keirozen-front`) : palette, typographies Manrope / Lato, styles et composants de base (`src/styles/keirozen.css`, `src/components`).

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # site statique dans dist/
```

## Données

- `src/data/lighthouse.json` : scores Lighthouse 13.7 (mobile, réglages par défaut) de cinq pages, ancien site mesuré en ligne et nouveau site servi en local, le 8 décembre 2026.
- `src/data/facts.ts` : sécurité (constats faits de l’extérieur, sans tentative d’intrusion), validation W3C, poids, technologies, contenu repris et corrections (voir `docs/corrections-orthographe.md` dans le dépôt du site).
- `src/components/Logo.astro` : logo Keir, le logo Keirozen dont le nom est raccourci après « Keir ».
- `public/shots/` : captures de l’accueil, avant et après, sur ordinateur (1440 × 900) et téléphone (390 × 844).
