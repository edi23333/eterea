# ETEREA

Statični Next.js sajt za ETEREA – masaža i hidžama. Nema backend-a, baze ni admin panela. Sadržaj tretmana je u `src/data`.

## Pokretanje

```bash
npm install
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000).

## Produkcija

```bash
npm run typecheck
npm run build
npm run start
```

Na Vercelu opcionalno postavi `NEXT_PUBLIC_SITE_URL` na produkcijski domen (za sitemap i Open Graph). Ako nije postavljen, koristi se Vercel production URL.

## Struktura

- `src/app/page.tsx` — početna
- `src/components` — sekcije i UI
- `src/data/site.ts` — kontakt, logo, SEO tekst
- `src/data/treatments.ts` — cjenovnik tretmana
