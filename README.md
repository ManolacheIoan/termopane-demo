# ClarView Termopane — site demonstrativ

Site demo pentru o firmă **fictivă** de tâmplărie PVC și aluminiu (Tecuci / Galați), realizat de Manotek ca exemplu de portofoliu. Toate datele (nume, adresă, telefon, email, program, note, garanții, prețuri) sunt fictive sau placeholder și sunt marcate pe site cu „[exemplu]” / „[de confirmat]”.

## Stack
Next.js 16 (App Router, `output: "export"`), TypeScript, Tailwind CSS 4, lucide-react, next/font (Manrope + Inter). Animații CSS + IntersectionObserver, oprite la `prefers-reduced-motion`.

## Conținut
- Tot textul: `content/site.ts` (produse, beneficii, pași, galerie, zone, garanție, întrebări).
- Fotografii: `content/images.ts` + `CREDITS.md`.
- Formular: `site.formspree` (endpoint placeholder `XXXXXXXX`; cât timp e placeholder, cererea nu pleacă și se oferă varianta WhatsApp).

## Comenzi
```bash
npm run dev        # dezvoltare
npm run lint && npm run typecheck && npm run build   # export static în out/
node scripts/optimize-images.mjs <dir-surse>          # regenerează WebP-urile
```

## Publicare
GitHub Pages prin `.github/workflows/pages.yml` (`BASE_PATH=/termopane-demo`).
