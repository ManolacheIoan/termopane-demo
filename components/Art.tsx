/**
 * Desene line-art (ferestre, uși, pași de lucru). Folosite ca placeholder premium unde nu avem fotografie
 * și ca ilustrații în timeline. Linia se „desenează” la intrarea în ecran (clasa .draw, doar fără reduced-motion).
 */
export type ArtName =
  | "fereastra" | "aluminiu" | "usa" | "glisanta" | "cortina" | "rulou" | "pervaz"
  | "cerere" | "masura" | "oferta" | "productie" | "montaj";

const A = "#0b6e7f"; // accent

const art: Record<ArtName, React.ReactNode> = {
  fereastra: (
    <>
      <rect x="22" y="14" width="76" height="92" rx="2" />
      <rect x="28" y="20" width="64" height="80" rx="1" />
      <line x1="60" y1="20" x2="60" y2="100" />
      <rect x="32" y="24" width="24" height="72" stroke={A} />
      <rect x="64" y="24" width="24" height="72" />
      <path d="M58 56v10" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M36 30l10-6M36 40l16-10" stroke={A} strokeOpacity=".5" />
      <line x1="14" y1="106" x2="106" y2="106" />
    </>
  ),
  aluminiu: (
    <>
      <rect x="12" y="18" width="96" height="84" rx="1" />
      <line x1="44" y1="18" x2="44" y2="102" />
      <line x1="76" y1="18" x2="76" y2="102" />
      <line x1="12" y1="78" x2="108" y2="78" />
      <path d="M20 30l14-8M20 44l20-14M52 30l14-8" stroke={A} strokeOpacity=".55" />
      <rect x="48" y="22" width="24" height="52" stroke={A} />
      <line x1="6" y1="102" x2="114" y2="102" />
    </>
  ),
  usa: (
    <>
      <rect x="34" y="10" width="52" height="98" rx="1" />
      <rect x="40" y="16" width="40" height="88" />
      <rect x="47" y="24" width="10" height="70" stroke={A} />
      <path d="M72 58v12" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="72" cy="76" r="1.6" stroke={A} />
      <line x1="20" y1="108" x2="100" y2="108" />
      <line x1="30" y1="112" x2="90" y2="112" strokeOpacity=".5" />
    </>
  ),
  glisanta: (
    <>
      <rect x="10" y="20" width="100" height="80" rx="1" />
      <rect x="16" y="26" width="50" height="68" />
      <rect x="54" y="28" width="50" height="64" stroke={A} />
      <path d="M78 104h20M92 100l6 4-6 4" stroke={A} />
      <path d="M22 36l14-8M22 48l22-14" stroke={A} strokeOpacity=".5" />
      <path d="M58 56v10" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  cortina: (
    <>
      <path d="M14 108V12h92v96" />
      <line x1="37" y1="12" x2="37" y2="108" />
      <line x1="60" y1="12" x2="60" y2="108" />
      <line x1="83" y1="12" x2="83" y2="108" />
      <line x1="14" y1="40" x2="106" y2="40" />
      <line x1="14" y1="70" x2="106" y2="70" />
      <path d="M18 34l12-14M41 64l14-18M64 34l14-18M87 64l14-18" stroke={A} strokeOpacity=".55" />
      <rect x="60" y="70" width="23" height="38" stroke={A} />
      <line x1="6" y1="108" x2="114" y2="108" />
    </>
  ),
  rulou: (
    <>
      <rect x="22" y="12" width="76" height="16" rx="2" stroke={A} />
      <rect x="26" y="28" width="68" height="78" />
      {[36, 44, 52, 60, 68].map((y) => <line key={y} x1="26" y1={y} x2="94" y2={y} stroke={A} strokeOpacity=".7" />)}
      <line x1="60" y1="68" x2="60" y2="106" strokeOpacity=".5" />
      <path d="M100 40v24M96 60l4 4 4-4" />
    </>
  ),
  pervaz: (
    <>
      <rect x="26" y="12" width="68" height="70" />
      <line x1="60" y1="12" x2="60" y2="82" />
      <path d="M14 82h92l-6 10H20z" stroke={A} />
      <path d="M20 92v14M100 92v14" strokeOpacity=".5" />
      <path d="M34 22l12-8M34 32l18-12" stroke={A} strokeOpacity=".5" />
    </>
  ),
  cerere: (
    <>
      <rect x="34" y="12" width="52" height="96" rx="8" />
      <line x1="52" y1="20" x2="68" y2="20" />
      <rect x="42" y="34" width="36" height="14" rx="4" stroke={A} />
      <rect x="42" y="56" width="28" height="14" rx="4" />
      <circle cx="60" cy="96" r="4" />
    </>
  ),
  masura: (
    <>
      <rect x="20" y="26" width="64" height="76" />
      <path d="M20 16h64M20 12v8M84 12v8" stroke={A} />
      <path d="M94 26v76M90 26h8M90 102h8" stroke={A} />
      <rect x="40" y="52" width="40" height="18" rx="3" />
      {[46, 52, 58, 64, 70].map((x) => <line key={x} x1={x} y1="52" x2={x} y2="58" />)}
    </>
  ),
  oferta: (
    <>
      <path d="M30 10h44l18 18v82H30z" />
      <path d="M74 10v18h18" />
      <line x1="40" y1="44" x2="80" y2="44" />
      <line x1="40" y1="56" x2="80" y2="56" />
      <line x1="40" y1="68" x2="66" y2="68" />
      <path d="M44 90l8 8 16-18" stroke={A} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  productie: (
    <>
      <line x1="8" y1="96" x2="112" y2="96" />
      <rect x="18" y="40" width="40" height="56" />
      <rect x="24" y="46" width="28" height="44" stroke={A} />
      <rect x="66" y="56" width="36" height="40" />
      <path d="M66 56l18-20 18 20" />
      <circle cx="84" cy="76" r="8" stroke={A} />
      <path d="M84 68v-4M84 88v-4M76 76h-4M96 76h-4" stroke={A} />
    </>
  ),
  montaj: (
    <>
      <path d="M14 108V20h92v88" strokeOpacity=".5" />
      <rect x="30" y="30" width="60" height="70" stroke={A} />
      <line x1="60" y1="30" x2="60" y2="100" stroke={A} />
      <path d="M24 30h-6M24 100h-6M102 30h-6M102 100h-6" />
      <path d="M8 108h104" />
      <path d="M66 70l14-14M76 52l8 8" />
    </>
  ),
};

export function Art({ name, className = "", draw = false, title }: { name: ArtName; className?: string; draw?: boolean; title?: string }) {
  return (
    <svg
      viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"
      className={`${draw ? "draw" : ""} ${className}`} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}
    >
      {art[name]}
    </svg>
  );
}

/** Placeholder premium: gradient pe paleta site-ului + desen line-art. Niciodată căsuță gri. */
export function ArtPanel({ name, className = "", label }: { name: ArtName; className?: string; label?: string }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-ice via-white to-mist-2 blueprint ${className}`}>
      <div aria-hidden="true" className="absolute -top-1/3 -right-1/4 h-[80%] w-[80%] bg-[radial-gradient(circle,rgb(143_211_224/.45),transparent_68%)]" />
      <Art name={name} draw className="absolute inset-0 m-auto h-3/5 w-3/5 text-ink/70" title={label} />
    </div>
  );
}
