export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Open Graph complet per pagină (Next înlocuiește tot obiectul openGraph, deci repetăm imaginea). */
export const og = (title: string, description: string, url: string) => ({
  type: "website" as const, locale: "ro_RO", siteName: "ClarView Termopane", title, description, url,
  images: [{ url: "og.jpg", width: 1200, height: 630, alt: "ClarView Termopane – termopane Tecuci și Galați (firmă fictivă)" }],
});

export const img = (k: string, w: 640 | 1024 | 1600 = 1600) => `${BASE}/images/${k}-${w}.webp`;
export const srcSet = (k: string) => [640, 1024, 1600].map((w) => `${BASE}/images/${k}-${w}.webp ${w}w`).join(", ");
