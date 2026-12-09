# SD Traitement Termites · présentation avant / après

La proposition de Keir pour le site de SD Traitement Termites, en quatre pages :

- `/` : Pourquoi Keir ;
- `/comparatif/` : l’ancien site WordPress face au nouveau site Astro, chiffres à l’appui ;
- `/premiere-proposition/` : les curseurs avant / après (ordinateur, téléphone, Firefox) et, en bas, le lien vers le nouveau site ;
- `/tarifs/` : les deux formules (agence web, SaaS), les options, puis la présentation de Keirozen CRM avec ses captures en mode clair et sombre (`public/shots/keirozen-*.webp`).

Le lien vers le nouveau site, en bas de la « Première proposition », se règle dans `src/data/site.ts` (`PROPOSAL_URL`) : le jeton y est ajouté, le nouveau site demandant le même.

La présentation reprend l’apparence du site public de Keirozen (`keirozen-front`) : palette, typographies Manrope / Lato, styles et composants de base (`src/styles/keirozen.css`, `src/components`).

```sh
bun install
cp .env.example .env   # puis renseigner ACCESS_TOKEN (le même que sur le nouveau site)
bun run dev            # http://localhost:4321
bun run build          # serveur Node dans dist/
bun run deploy         # publication sur le VPS, voir plus bas
```

## Accès par jeton

Même fonctionnement que `bbm-assistant-ia` : chaque page est rendue par le serveur (`output: "server"`, `src/middleware.ts`), le contenu n’arrive donc jamais au navigateur sans le jeton.

- `ACCESS_TOKEN` (dans `.env`) : 40 caractères hexadécimaux en minuscules (format SHA-1). Le générer avec `node -e "console.log(require('crypto').randomBytes(20).toString('hex'))"`.
- Sans jeton, toute page renvoie vers `/acces/`, qui demande le jeton puis ramène à la page demandée. Un jeton valide est gardé 90 jours dans un cookie `httpOnly`.
- Lien à partager : `https://sd-termites.rozenkier.com/?token=<ACCESS_TOKEN>` (fonctionne sur n’importe quelle page). Le serveur garde le cookie puis retire le jeton de l’adresse.
- `/deconnexion/` efface le cookie.
- Les réponses portent `Cache-Control: private, no-store` et `X-Robots-Tag: noindex`. Les fichiers de `public/` (captures, polices) restent servis sans jeton.
- Changer le jeton invalide tous les liens et cookies déjà donnés.

## Publication

Comme `bbm-assistant-ia`, sans Docker : Node (installé depuis nodejs.org dans `/opt/node`) fait tourner le site sur le VPS comme service systemd `sd-termites` (`deploy/sd-termites.service`, port local 4332, utilisateur jetable, système en lecture seule), derrière Apache pour `sd-termites.rozenkier.com` (`deploy/apache.conf`).

`bun run deploy` construit le site, installe ici ses dépendances de production pour Linux (`.release/`), envoie le tout dans `/opt/sd-termites/release` et redémarre le service. Si la nouvelle version ne répond pas sous 15 s, la précédente est remise en place. La première fois, il copie aussi `.env` et installe le site Apache, puis indique la commande `certbot` à lancer une fois le DNS en place. Journaux : `journalctl -u sd-termites`.

## Données

- `src/data/lighthouse.json` : scores Lighthouse 13.7 (mobile, réglages par défaut) de cinq pages, ancien site mesuré en ligne et nouveau site servi en local, le 8 décembre 2026.
- `src/data/facts.ts` : sécurité (constats faits de l’extérieur, sans tentative d’intrusion), validation W3C, poids, technologies, contenu repris et corrections (voir `docs/corrections-orthographe.md` dans le dépôt du site).
- `src/components/Logo.astro` : logo Keir, le logo Keirozen dont le nom est raccourci après « Keir ».
- `public/shots/` : captures de l’accueil, avant et après, sur ordinateur (1440 × 900) et téléphone (390 × 844).
