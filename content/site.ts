/**
 * Tot conținutul site-ului demo ClarView Termopane. Firma și datele sunt FICTIVE.
 * Marcajele „[exemplu]” și „[de confirmat]” apar pe site ca etichete vizibile (componenta <T>).
 */
import type { StockKey } from "./images";

export const EX = "[exemplu]";
export const DC = "[de confirmat]";

export const site = {
  nume: "ClarView Termopane",
  numeScurt: "ClarView",
  slogan: "Tâmplărie PVC și aluminiu",
  descriere:
    "Termopane Tecuci și Galați: ferestre PVC și aluminiu, uși de intrare, uși glisante, rulouri și plase de insecte. Măsurători gratuite și ofertă în 24h.",
  bandaDemo: "Site demonstrativ realizat de Manotek — firmă fictivă",
  manotekUrl: "https://manotek.ro",
  adresa: { strada: "Str. Exemplu nr. 7", localitate: "Tecuci", judet: "Galați", cod: "805300", tara: "RO" },
  telefon: { afisat: "07XX XXX XXX", tel: "+40700000000" },
  /** Număr WhatsApp placeholder (format internațional, fără +). */
  whatsapp: "40700000000",
  email: "oferte@exemplu.ro",
  program: [
    { zile: "Luni – Vineri", ore: "8:00 – 17:00" },
    { zile: "Sâmbătă", ore: "9:00 – 13:00" },
    { zile: "Duminică", ore: "Închis" },
  ],
  programNota: "Program [exemplu]",
  /** Endpoint Formspree placeholder. Cât timp conține „XXXX”, formularul nu trimite nimic și oferă varianta WhatsApp. */
  formspree: "https://formspree.io/f/XXXXXXXX",
  google: {
    nota: "4,9",
    recenzii: "[exemplu]",
    reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Tecuci%2C+Gala%C8%9Bi",
    embedUrl: "https://www.google.com/maps?q=Tecuci,+Gala%C8%9Bi,+Romania&z=14&output=embed",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tecuci%2C+Gala%C8%9Bi",
  },
  geo: { lat: 45.8496, lng: 27.4344 },
};

export const nav = [
  { href: "/#produse", label: "Produse" },
  { href: "/#oferta", label: "Configurator" },
  { href: "/#cum-lucram", label: "Cum lucrăm" },
  { href: "/#lucrari", label: "Lucrări" },
  { href: "/#zona", label: "Zona de montaj" },
  { href: "/#intrebari", label: "Întrebări" },
  { href: "/#contact", label: "Contact" },
];

export const hero = {
  eticheta: "Tecuci · Galați · tot județul",
  titlu: "Termopane și uși la comandă, montate corect din prima",
  text: "Ferestre PVC și aluminiu, uși și glisante, făcute pe măsura golului tău. Venim la măsurători gratuit și îți trimitem oferta în 24 de ore.",
  puncte: ["Măsurători gratuite la domiciliu", "Ofertă clară, pe bucată", "Montaj și debarasare incluse în ofertă"],
};

/** Valori tehnice generale (nu cifre de business). Contorul animat le numără la intrarea în ecran. */
export const tehnic = [
  { prefix: "până la", valoare: 7, sufix: "camere", text: "în profilul PVC. Mai multe camere de aer înseamnă izolare mai bună." },
  { prefix: "", valoare: 3, sufix: "foi de sticlă", text: "la geamul triplu, cu două spații umplute cu gaz inert." },
  { prefix: "", valoare: 24, sufix: "ore", text: "până primești oferta scrisă, după ce avem dimensiunile." },
  { prefix: "", valoare: 0, sufix: "lei", text: "costă măsurătorile la domiciliu, oriunde în zona de montaj." },
];

export type Produs = {
  slug: string;
  nume: string;
  scurt: string;
  imagine: StockKey;
  arta: "fereastra" | "aluminiu" | "usa" | "glisanta" | "cortina" | "rulou" | "pervaz";
  descriere: string[];
  avantaje: string[];
  optiuni: { titlu: string; valori: string[] }[];
  pret: string;
  seo: { titlu: string; descriere: string };
  materiale: string[];
};

export const produse: Produs[] = [
  {
    slug: "ferestre-pvc",
    nume: "Ferestre PVC",
    scurt: "Cea mai cerută variantă pentru case și apartamente. Izolează bine și se întrețin ușor.",
    imagine: "pvc",
    arta: "fereastra",
    descriere: [
      "Fereastra din PVC are în interiorul profilului mai multe „camere” de aer. Aerul prins acolo nu lasă frigul să treacă. De obicei lucrăm cu profile de 5 până la 7 camere, cu armătură din oțel în interior.",
      "Le facem fixe, cu deschidere simplă sau oscilobatantă (se deschid și pe lateral, și rabatat sus, pentru aerisire).",
    ],
    avantaje: [
      "Izolare termică și fonică foarte bună pentru preț",
      "Nu se vopsesc, se curăță cu apă și detergent",
      "Feronerie cu mai multe puncte de închidere",
      "Garnituri pe tot conturul, fără curent pe la margini",
    ],
    optiuni: [
      { titlu: "Culori", valori: ["Alb", "Antracit", "Gri", "Bicolor (alt decor la exterior)"] },
      { titlu: "Decor lemn", valori: ["Stejar auriu", "Nuc", "Mahon", "Stejar natur"] },
      { titlu: "Tip de geam", valori: ["Dublu (2 foi)", "Triplu (3 foi)", "Low-E", "Mat / decorativ", "Securizat"] },
    ],
    pret: "Preț de la [exemplu] lei/mp",
    seo: { titlu: "Ferestre PVC Tecuci și Galați", descriere: "Ferestre PVC cu profile de 5–7 camere, geam dublu sau triplu, culori și decor lemn. Termopane Tecuci și Galați, măsurători gratuite." },
    materiale: ["PVC"],
  },
  {
    slug: "ferestre-usi-aluminiu",
    nume: "Ferestre și uși din aluminiu",
    scurt: "Profile subțiri și rigide, pentru deschideri mari și un aspect modern.",
    imagine: "aluminiu",
    arta: "aluminiu",
    descriere: [
      "Aluminiul e rezistent și stabil, așa că profilul poate fi mai subțire la aceeași suprafață de sticlă. Rezultatul: mai multă lumină și linii curate.",
      "Pentru case folosim profile cu barieră termică: o bandă izolatoare între partea dinspre interior și cea dinspre exterior, care oprește frigul.",
    ],
    avantaje: [
      "Suprafețe mari de sticlă cu rame subțiri",
      "Nu se deformează la soare și la ger",
      "Vopsire în câmp electrostatic, în orice culoare RAL",
      "Durată de viață foarte lungă",
    ],
    optiuni: [
      { titlu: "Culori", valori: ["Orice culoare RAL", "Antracit mat", "Negru", "Alb", "Bronz"] },
      { titlu: "Decor lemn", valori: ["Folie decor lemn la cerere"] },
      { titlu: "Tip de geam", valori: ["Dublu", "Triplu", "Low-E", "Securizat / laminat"] },
    ],
    pret: "Preț de la [exemplu] lei/mp",
    seo: { titlu: "Ferestre și uși din aluminiu Galați", descriere: "Tâmplărie din aluminiu cu barieră termică pentru case și spații comerciale. Montaj în Tecuci, Galați și tot județul." },
    materiale: ["Aluminiu"],
  },
  {
    slug: "usi-de-intrare",
    nume: "Uși de intrare",
    scurt: "Uși PVC sau aluminiu, cu panou plin sau vitrat, gândite să țină caldul și hoții afară.",
    imagine: "usi",
    arta: "usa",
    descriere: [
      "Ușa de intrare e cea mai folosită piesă din casă. O facem cu prag termic, garnituri duble și închidere în mai multe puncte.",
      "Alegi între panou plin, panou cu sticlă sau ușă vitrată, plus lateral sau supralumină dacă golul e mai mare.",
    ],
    avantaje: [
      "Încuietoare multipunct și cilindru de siguranță",
      "Prag jos, ușor de trecut",
      "Panouri decorative sau minimaliste",
      "Variante PVC (mai accesibil) sau aluminiu (mai robust)",
    ],
    optiuni: [
      { titlu: "Culori", valori: ["Alb", "Antracit", "Negru", "Orice culoare RAL (aluminiu)"] },
      { titlu: "Decor lemn", valori: ["Stejar auriu", "Nuc", "Wenge"] },
      { titlu: "Tip de geam", valori: ["Securizat", "Mat", "Laminat (anti-efracție)"] },
    ],
    pret: "Preț de la [exemplu] lei/bucată",
    seo: { titlu: "Uși PVC și aluminiu Galați – uși de intrare", descriere: "Uși de intrare din PVC sau aluminiu, cu închidere multipunct și prag termic. Uși PVC Galați și Tecuci, ofertă gratuită în 24h." },
    materiale: ["PVC", "Aluminiu"],
  },
  {
    slug: "usi-glisante",
    nume: "Uși glisante și culisante",
    scurt: "Deschideri mari spre terasă sau grădină, fără să ocupe loc în cameră.",
    imagine: "glisante",
    arta: "glisanta",
    descriere: [
      "La ușa glisantă, foaia alunecă pe lângă cea fixă. Nu se rotește spre interior, deci nu-ți ia loc din cameră.",
      "Pentru goluri mari recomandăm sistemul ridică-și-culisează: foaia se ridică puțin când rotești mânerul, apoi alunecă ușor, chiar dacă e grea.",
    ],
    avantaje: [
      "Suprafață mare de sticlă, multă lumină",
      "Nu ocupă spațiu la deschidere",
      "Variante cu prag aproape la nivelul pardoselii",
      "Disponibile în PVC și aluminiu",
    ],
    optiuni: [
      { titlu: "Culori", valori: ["Alb", "Antracit", "Gri", "Bicolor"] },
      { titlu: "Decor lemn", valori: ["Stejar auriu", "Nuc", "Stejar natur"] },
      { titlu: "Tip de geam", valori: ["Dublu", "Triplu", "Low-E", "Securizat"] },
    ],
    pret: "Preț de la [exemplu] lei/mp",
    seo: { titlu: "Uși glisante și culisante – Tecuci, Galați", descriere: "Uși glisante și culisante din PVC și aluminiu pentru terase și grădini. Măsurători gratuite în județul Galați." },
    materiale: ["PVC", "Aluminiu"],
  },
  {
    slug: "pereti-cortina-vitrine",
    nume: "Pereți cortină și vitrine",
    scurt: "Fațade vitrate și vitrine pentru magazine, birouri și spații comerciale.",
    imagine: "cortina",
    arta: "cortina",
    descriere: [
      "Peretele cortină e o fațadă din sticlă prinsă pe o structură din aluminiu. Lasă multă lumină și dă clădirii un aspect curat.",
      "Pentru magazine facem vitrine cu uși de acces, sticlă securizată și, la cerere, uși automate.",
    ],
    avantaje: [
      "Vizibilitate mare din stradă",
      "Sticlă securizată sau laminată",
      "Integrare cu uși de acces și copertine",
      "Proiect adaptat pe golul real",
    ],
    optiuni: [
      { titlu: "Culori", valori: ["Orice culoare RAL", "Antracit", "Argintiu eloxat"] },
      { titlu: "Decor lemn", valori: ["Nu se aplică de obicei"] },
      { titlu: "Tip de geam", valori: ["Securizat", "Laminat", "Low-E / control solar", "Serigrafiat"] },
    ],
    pret: "Ofertă pe proiect, gratuită în 24h",
    seo: { titlu: "Pereți cortină și vitrine comerciale Galați", descriere: "Vitrine și pereți cortină din aluminiu pentru magazine și birouri în Tecuci și Galați. Ofertă pe proiect." },
    materiale: ["Aluminiu"],
  },
  {
    slug: "rulouri-plase-insecte",
    nume: "Rulouri și plase de insecte",
    scurt: "Umbră, intimitate și fără țânțari. Se pot monta și pe ferestrele existente.",
    imagine: "rulouri",
    arta: "rulou",
    descriere: [
      "Ruloul exterior coboară în fața geamului. Vara ține soarele afară, iarna mai adaugă un strat de izolare. Poate fi acționat manual sau cu motor.",
      "Plasele de insecte se fac pe fix, pe balamale sau pe rulou, după tipul ferestrei sau al ușii.",
    ],
    avantaje: [
      "Cameră răcoroasă vara, fără aer condiționat pornit non-stop",
      "Intimitate și siguranță în plus",
      "Variante cu motor și telecomandă",
      "Plase demontabile pentru curățare",
    ],
    optiuni: [
      { titlu: "Culori", valori: ["Alb", "Gri", "Antracit", "Maro"] },
      { titlu: "Decor lemn", valori: ["Lamele în decor lemn la cerere"] },
      { titlu: "Acționare", valori: ["Manuală (chingă sau manivelă)", "Motor cu întrerupător", "Motor cu telecomandă"] },
    ],
    pret: "Preț de la [exemplu] lei/bucată",
    seo: { titlu: "Rulouri exterioare și plase de insecte Tecuci", descriere: "Rulouri exterioare manuale sau cu motor și plase de insecte pe măsură, pentru ferestre noi sau existente. Tecuci și Galați." },
    materiale: ["Aluminiu", "PVC"],
  },
  {
    slug: "pervazuri-glafuri",
    nume: "Pervazuri și glafuri",
    scurt: "Finisajul care închide corect montajul, la interior și la exterior.",
    imagine: "pervaz",
    arta: "pervaz",
    descriere: [
      "Pervazul e placa de la interior, pe care pui glastra. Glaful e la exterior și duce apa de ploaie departe de perete.",
      "Le măsurăm odată cu fereastra, ca să se potrivească exact cu adâncimea zidului.",
    ],
    avantaje: [
      "Protejează zidul de apă și umezeală",
      "Ascund îmbinarea dintre fereastră și perete",
      "Rezistente la căldură și la zgârieturi",
      "Se montează odată cu fereastra",
    ],
    optiuni: [
      { titlu: "Culori", valori: ["Alb", "Antracit", "Maro", "Gri"] },
      { titlu: "Decor lemn", valori: ["Stejar auriu", "Nuc", "Marmură (pervaz interior)"] },
      { titlu: "Material", valori: ["PVC (interior)", "Aluminiu (glaf exterior)", "Tablă vopsită"] },
    ],
    pret: "Preț de la [exemplu] lei/ml",
    seo: { titlu: "Pervazuri și glafuri PVC – Tecuci, Galați", descriere: "Pervazuri interioare PVC și glafuri exterioare din aluminiu, măsurate și montate odată cu ferestrele." },
    materiale: ["PVC", "Aluminiu"],
  },
];

export const beneficii = [
  { icon: "termic", titlu: "Izolare termică", text: "Caldul rămâne în casă iarna, iar vara camerele se încălzesc mai greu. Contează profilul, geamul și, mai ales, montajul." },
  { icon: "fonic", titlu: "Izolare fonică", text: "Mașinile de pe stradă și vecinii se aud mult mai încet. Geamul cu foi de grosimi diferite ajută cel mai mult." },
  { icon: "siguranta", titlu: "Siguranță", text: "Feroneria cu mai multe puncte de închidere și geamul laminat îngreunează mult o spargere." },
  { icon: "factura", titlu: "Factură mai mică la încălzire", text: "Dacă nu mai pierzi căldură pe la ferestre, centrala pornește mai rar. Diferența se vede în fiecare iarnă." },
];

export const pasi = [
  { titlu: "Cerere", text: "Ne suni, ne scrii pe WhatsApp sau completezi configuratorul. Ne spui ce vrei să schimbi." },
  { titlu: "Măsurători gratuite la domiciliu", text: "Venim la tine, măsurăm fiecare gol și verificăm zidul. Îți explicăm variantele pe loc." },
  { titlu: "Ofertă", text: "În 24 de ore primești oferta scrisă, pe bucată, cu tot ce include. Fără costuri ascunse." },
  { titlu: "Producție", text: "După confirmare, tâmplăria intră în producție pe dimensiunile exacte. Termenul îl afli din ofertă." },
  { titlu: "Montaj și debarasare", text: "Scoatem ferestrele vechi, montăm cele noi, etanșăm și facem curat. Tâmplăria veche o luăm noi." },
];

/** Galerie „Lucrări realizate”: poze stock, marcate [exemplu]. */
export const lucrari: { k: StockKey; titlu: string; loc: string; tall?: boolean }[] = [
  { k: "casa4", titlu: "Vilă cu terase vitrate", loc: "Galați" },
  { k: "patio", titlu: "Uși spre terasă", loc: "Tecuci", tall: true },
  { k: "casa6", titlu: "Ușă de intrare vitrată", loc: "Liești" },
  { k: "planta", titlu: "Ferestre PVC albe, interior", loc: "Tecuci", tall: true },
  { k: "fatadaAlba", titlu: "Fațadă, ferestre PVC", loc: "Ivești" },
  { k: "vitraliu", titlu: "Perete vitrat cu profile negre", loc: "Galați", tall: true },
  { k: "casa5", titlu: "Ferestre de colț, aluminiu", loc: "Galați" },
  { k: "rulou2", titlu: "Rulou exterior", loc: "Matca", tall: true },
  { k: "usaAluminiu", titlu: "Ușă dublă din aluminiu", loc: "Tecuci" },
  { k: "hol", titlu: "Ușă interioară cu sticlă", loc: "Cudalbi", tall: true },
  { k: "ferestreRosii", titlu: "Ferestre în decor colorat", loc: "Munteni" },
  { k: "pervaz2", titlu: "Fereastră cu pervaz lat", loc: "Tecuci" },
];

/** Localități din zona de montaj (coordonate aproximative, pentru schema hărții; et = poziția etichetei). */
export const zone: { nume: string; et: "t" | "r" | "l"; lat: number; lng: number; sediu?: boolean }[] = [
  { nume: "Tecuci", et: "t", lat: 45.849, lng: 27.434, sediu: true },
  { nume: "Galați", et: "r", lat: 45.435, lng: 28.008 },
  { nume: "Liești", et: "l", lat: 45.62, lng: 27.53 },
  { nume: "Ivești", et: "r", lat: 45.68, lng: 27.52 },
  { nume: "Matca", et: "r", lat: 45.857, lng: 27.533 },
  { nume: "Munteni", et: "t", lat: 45.93, lng: 27.43 },
  { nume: "Cosmești", et: "l", lat: 45.86, lng: 27.31 },
  { nume: "Umbrărești", et: "l", lat: 45.72, lng: 27.47 },
  { nume: "Cudalbi", et: "r", lat: 45.785, lng: 27.7 },
  { nume: "Valea Mărului", et: "r", lat: 45.83, lng: 27.69 },
  { nume: "Pechea", et: "r", lat: 45.633, lng: 27.8 },
  { nume: "Tudor Vladimirescu", et: "r", lat: 45.57, lng: 27.65 },
  { nume: "Târgu Bujor", et: "r", lat: 45.87, lng: 27.91 },
  { nume: "Berești", et: "r", lat: 46.1, lng: 27.89 },
  { nume: "Șendreni", et: "l", lat: 45.4, lng: 27.93 },
];

export const garantie = {
  text: "Răspundem pentru ce montăm. Garanția acoperă atât produsul, cât și montajul, și o primești în scris, odată cu factura.",
  puncte: [
    { titlu: "Profile și feronerie", perioada: "[exemplu] ani", text: "Deformări, decolorări neobișnuite, defecte la mecanisme." },
    { titlu: "Geam termoizolant", perioada: "[exemplu] ani", text: "Condens sau aburire între foile de sticlă." },
    { titlu: "Montaj", perioada: "[exemplu] ani", text: "Infiltrații și etanșare la îmbinarea cu zidul." },
  ],
  service:
    "Facem și service: reglaj de feronerie, schimbat garnituri, mânere și geamuri sparte. Inclusiv pentru tâmplărie care nu a fost montată de noi.",
};

export const intrebari = [
  { q: "Cât durează montajul?", a: "O fereastră obișnuită se montează în 1–2 ore. Un apartament întreg se face, de regulă, într-o singură zi. O casă cu multe goluri poate lua 2–3 zile." },
  { q: "Măsurătorile sunt gratuite?", a: "Da. Venim la domiciliu, măsurăm fiecare gol și îți explicăm variantele. Nu ești obligat să comanzi după aceea." },
  { q: "Ce diferență e între PVC și aluminiu?", a: "PVC-ul izolează foarte bine și e mai accesibil, potrivit pentru majoritatea caselor. Aluminiul e mai rigid, permite rame subțiri și deschideri mari, dar costă mai mult." },
  { q: "Geam dublu sau triplu?", a: "Geamul triplu are trei foi de sticlă și izolează mai bine, mai ales pe fațadele dinspre nord. Geamul dublu cu sticlă Low-E e suficient în multe situații. La măsurători îți spunem ce merită pentru casa ta." },
  { q: "Ce înseamnă sticlă Low-E?", a: "E o sticlă cu un strat foarte subțire, invizibil, care reflectă căldura înapoi în cameră. Pierzi mai puțină căldură iarna, fără să pierzi lumină." },
  { q: "Se strică pereții la schimbarea ferestrelor?", a: "Scoatem tâmplăria veche cu grijă. Pot apărea mici retușuri la glafuri, pe care le discutăm de la început. Ce ține de noi, facem curat la final." },
  { q: "Pot monta iarna?", a: "Da. Scoatem și montăm fereastră cu fereastră, așa că încăperea rămâne deschisă doar câteva minute. Spuma și siliconul se aleg pentru temperaturi scăzute." },
  { q: "Ce fac cu ferestrele vechi?", a: "Le luăm noi și le ducem la colectare. Debarasarea e trecută în ofertă, ca să nu ai surprize." },
];

export const legal = {
  firma: "ClarView Termopane SRL (firmă fictivă)",
  cui: "[exemplu]",
  regCom: "[exemplu]",
  actualizat: "27 noiembrie 2026",
};
