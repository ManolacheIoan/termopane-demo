/**
 * Fotografii stock cu licență liberă (Unsplash License: uz comercial permis, fără atribuire obligatorie).
 * Autori și link-uri: CREDITS.md. Fișiere: public/images/<cheie>-{640,1024,1600}.webp (scripts/optimize-images.mjs).
 * Nicio fotografie nu arată lucrări reale ale firmei: pe site sunt marcate „[exemplu]” / „Foto ilustrativă”.
 */
export type StockImage = { w: number; h: number; alt: string; autor: string; profil: string; sursa: string };

const u = (autor: string, user: string, id: string) => ({ autor, profil: `https://unsplash.com/@${user}`, sursa: `https://unsplash.com/photos/${id}` });

export const stock = {
  hero: { w: 1600, h: 1066, alt: "Casă modernă albă, cu ferestre mari, într-o zi senină", ...u("Salvo Media LLC", "salvomedia", "W7XqqixNnII") },
  pvc: { w: 1600, h: 2400, alt: "Dormitor luminos cu ferestre albe înalte și parchet de lemn", ...u("Julia", "beazy", "ABohRftG_Os") },
  aluminiu: { w: 1600, h: 1066, alt: "Casă modernă cu pereți de sticlă în profile subțiri, deschisă spre curte", ...u("Salvo Media LLC", "salvomedia", "ylzGfY-xzBY") },
  usi: { w: 1600, h: 2134, alt: "Ușă de intrare cu toc negru și panouri de sticlă, lângă un perete din lemn", ...u("Capped X", "cappedx", "9r4RVJMOyYs") },
  glisante: { w: 1600, h: 1066, alt: "Cameră goală cu o ușă glisantă mare de sticlă spre balcon", ...u("Lisa Anna", "lisaanna195", "bqxXFQ8s2Y4") },
  cortina: { w: 1600, h: 2400, alt: "Fațadă de sticlă cu profile verticale și reflexii", ...u("Bernd Dittrich", "hdbernd", "WiKYc51VAVY") },
  rulouri: { w: 1600, h: 1066, alt: "Trei ferestre cu rulouri exterioare albe coborâte, pe o fațadă verde", ...u("Pawel Czerwinski", "pawel_czerwinski", "LBwVPZtTDyM") },
  pervaz: { w: 1600, h: 2400, alt: "Glastră cu flori pe un pervaz alb lat, lângă fereastră", ...u("Chris Linnett", "chrislinnett", "cM0cQZKzaEY") },
  casa4: { w: 1600, h: 1067, alt: "Vilă albă cu terase vitrate și piscină", ...u("John Fornander", "johnfo", "Id7u0EkTjBE") },
  casa5: { w: 1600, h: 1069, alt: "Casă modernă cu ferestre mari de colț, lângă o casă tradițională", ...u("André François McKenzie", "silverhousehd", "08uIUe2a9XY") },
  casa6: { w: 1600, h: 900, alt: "Casă modernă cu ușă de intrare vitrată și placare din lemn", ...u("Salman Saqib", "salmansaqib", "URD4NdWyd60") },
  patio: { w: 1600, h: 2400, alt: "Terasă cu masă și scaune, în fața unor uși albe spre grădină", ...u("Georg D", "georg_d", "wj3wBOVtRWU") },
  planta: { w: 1600, h: 2400, alt: "Cameră albă luminoasă, cu perdea subțire la fereastră și plantă verde", ...u("Julia", "beazy", "d0YgbeWLEtk") },
  hol: { w: 1600, h: 2400, alt: "Interior alb cu ușă de sticlă cu toc alb și ferestre spre grădină", ...u("Julia", "beazy", "WdYf7XFvrQE") },
  fatadaAlba: { w: 1600, h: 895, alt: "Fațadă albă cu un șir de ferestre albe cu ramă gri", ...u("Steinar Engeland", "steinart", "9hCoIC4qkRc") },
  ferestreRosii: { w: 1600, h: 1143, alt: "Două ferestre cu toc roșu pe o fațadă din lambriu alb", ...u("Khamkéo", "mahkeo", "7pX5bhNQJqQ") },
  usaAluminiu: { w: 1600, h: 1066, alt: "Ușă dublă din profil metalic gri, cu sticlă, într-un hol", ...u("Sebastian Herrmann", "herrherrmann", "Ax6IJkNFXX4") },
  rulou2: { w: 1600, h: 2392, alt: "Fereastră cu rulou exterior alb complet coborât", ...u("Markus Spiske", "markusspiske", "-045rdpAsZA") },
  pervaz2: { w: 1600, h: 1066, alt: "Lumină caldă prin fereastră, cu perdea trasă într-o parte", ...u("K Adams", "kadams77", "K05k7OD7yGY") },
  vitraliu: { w: 1600, h: 2134, alt: "Perete vitrat cu profile negre și sticlă mată", ...u("Pedro Vit", "pedrovit", "HzvhYbHLtlc") },
  inainte: { w: 1600, h: 1066, alt: "Fereastră veche din lemn, cu vopsea scorojită și geam spart", ...u("Pawel Czerwinski", "pawel_czerwinski", "T3XUccTgw7s") },
  dupa: { w: 1600, h: 1066, alt: "Două ferestre albe noi pe o fațadă galbenă", ...u("Waldemar Brandt", "waldemarbrandt67w", "xkSX9r6m0MU") },
} satisfies Record<string, StockImage>;

export type StockKey = keyof typeof stock;
