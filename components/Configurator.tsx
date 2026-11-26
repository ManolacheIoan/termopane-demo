"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Info, MessageCircle, Send } from "lucide-react";
import { produse, site, zone } from "@/content/site";
import { Art } from "./Art";

const PASI = ["Produs", "Material", "Dimensiuni", "Culoare", "Opțiuni", "Contact", "Rezumat"] as const;
const CULORI = [
  { v: "Alb", c: "#ffffff" },
  { v: "Antracit", c: "#383e42" },
  { v: "Gri deschis", c: "#c5cacd" },
  { v: "Negru", c: "#16181a" },
  { v: "Decor lemn – stejar auriu", c: "linear-gradient(135deg,#b27a3c,#d29a55 40%,#9a6530)" },
  { v: "Decor lemn – nuc", c: "linear-gradient(135deg,#5a3a24,#7a5236 45%,#4a2f1d)" },
  { v: "Altă culoare (RAL)", c: "conic-gradient(#e57373,#ffd54f,#81c784,#64b5f6,#ba68c8,#e57373)" },
];
const GEAM = ["Dublu (2 foi)", "Triplu (3 foi)", "Nu știu, vreau recomandare"];
const OPTIUNI = ["Rulou exterior", "Plasă de insecte", "Pervaz interior", "Glaf exterior", "Debarasare tâmplărie veche"];

type Date = {
  produs: string; material: string; latime: string; inaltime: string; bucati: string; faraDimensiuni: boolean;
  culoare: string; geam: string; optiuni: string[]; nume: string; telefon: string; email: string; localitate: string; mesaj: string; acord: boolean;
};
const initial: Date = {
  produs: "", material: "", latime: "", inaltime: "", bucati: "1", faraDimensiuni: false,
  culoare: "Alb", geam: GEAM[0], optiuni: ["Debarasare tâmplărie veche"], nume: "", telefon: "", email: "", localitate: "Tecuci", mesaj: "", acord: false,
};

const input = "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none transition placeholder:text-slate/70 focus:border-petrol focus:ring-2 focus:ring-petrol/20";
const formspreeOk = !site.formspree.includes("XXXX");

function Choice({ name, value, checked, onChange, children, type = "radio" }: { name: string; value: string; checked: boolean; onChange: () => void; children: React.ReactNode; type?: "radio" | "checkbox" }) {
  return (
    <label className={`lift relative flex cursor-pointer items-center gap-3 rounded-xl border bg-white p-3.5 text-[15px] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-petrol ${checked ? "border-petrol bg-ice/60 shadow-[inset_0_0_0_1px_var(--color-petrol)]" : "border-line"}`}>
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
      <span aria-hidden="true" className={`ml-auto grid h-5 w-5 shrink-0 place-items-center rounded-full border ${checked ? "border-petrol bg-petrol text-white" : "border-line"}`}>
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
    </label>
  );
}

export function Configurator() {
  const [pas, setPas] = useState(0);
  const [d, setD] = useState<Date>(initial);
  const [err, setErr] = useState("");
  const [stare, setStare] = useState<"" | "trimit" | "ok" | "demo" | "eroare">("");
  const titlu = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const set = <K extends keyof Date>(k: K, v: Date[K]) => { setD((x) => ({ ...x, [k]: v })); setErr(""); };
  const prod = produse.find((p) => p.slug === d.produs);

  // Preselectare din link: /?produs=ferestre-pvc#oferta
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const s = new URLSearchParams(window.location.search).get("produs");
      const p = produse.find((x) => x.slug === s);
      if (p) { setD((x) => ({ ...x, produs: p.slug, material: p.materiale.length === 1 ? p.materiale[0] : "" })); setPas(1); }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    titlu.current?.focus({ preventScroll: true });
    const box = titlu.current?.closest(".glass");
    if (box && box.getBoundingClientRect().top < 64) box.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [pas]);

  const valid = (): string => {
    if (pas === 0 && !d.produs) return "Alege tipul de produs.";
    if (pas === 1 && !d.material) return "Alege materialul.";
    if (pas === 2 && !d.faraDimensiuni) {
      const w = +d.latime, h = +d.inaltime, b = +d.bucati;
      if (!w || !h) return "Completează lățimea și înălțimea sau bifează că vrei măsurători.";
      if (w < 30 || w > 1500 || h < 30 || h > 600) return "Verifică dimensiunile: le scriem în centimetri (ex. 120 × 140).";
      if (!b || b < 1 || b > 99) return "Numărul de bucăți trebuie să fie între 1 și 99.";
    }
    if (pas === 5) {
      if (d.nume.trim().length < 2) return "Scrie-ne numele tău.";
      if (d.telefon.replace(/\D/g, "").length < 9) return "Scrie un număr de telefon valid.";
      if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return "Adresa de email nu pare corectă.";
      if (!d.acord) return "Bifează acordul pentru prelucrarea datelor.";
    }
    return "";
  };
  const next = () => { const e = valid(); if (e) return setErr(e); setPas((p) => Math.min(p + 1, PASI.length - 1)); };
  const back = () => { setErr(""); setPas((p) => Math.max(p - 1, 0)); };

  const rezumat: [string, string][] = [
    ["Produs", prod?.nume ?? "-"],
    ["Material", d.material],
    ["Dimensiuni", d.faraDimensiuni ? "Vreau măsurători gratuite" : `${d.latime} × ${d.inaltime} cm, ${d.bucati} buc.`],
    ["Culoare", d.culoare],
    ["Geam", d.geam],
    ["Opțiuni", d.optiuni.length ? d.optiuni.join(", ") : "Fără"],
    ["Nume", d.nume],
    ["Telefon", d.telefon],
    ...(d.email ? [["Email", d.email] as [string, string]] : []),
    ["Localitate", d.localitate],
    ...(d.mesaj ? [["Mesaj", d.mesaj] as [string, string]] : []),
  ];
  const text = `Bună ziua! Aș dori o ofertă pentru termopane.\n\n${rezumat.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  const trimite = async () => {
    if (!formspreeOk) return setStare("demo");
    setStare("trimit");
    try {
      const r = await fetch(site.formspree, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(rezumat), _subject: `Cerere ofertă: ${prod?.nume}` }) });
      setStare(r.ok ? "ok" : "eroare");
    } catch { setStare("eroare"); }
  };

  if (stare === "ok" || stare === "demo") {
    return (
      <div className="glass rounded-3xl p-6 text-center sm:p-10" role="status">
        <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-petrol" strokeWidth={1.5} />
        <h3 className="mt-4 font-display text-2xl font-bold">Mulțumim, {d.nume.split(" ")[0]}! Revenim cu oferta în 24h.</h3>
        <p className="mx-auto mt-3 max-w-md text-slate">Te sunăm la {d.telefon} să stabilim măsurătorile. Dacă vrei, trimite-ne cererea și pe WhatsApp.</p>
        {stare === "demo" && (
          <p className="mx-auto mt-4 flex max-w-md items-start gap-2 rounded-xl bg-[#fff6e0] p-3 text-left text-sm text-[#5c3a00]">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />Site demonstrativ: formularul nu e conectat la Formspree (endpoint placeholder), deci cererea nu a plecat nicăieri.
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={wa} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-[#1a7f46] px-5 py-3 font-semibold text-white hover:bg-[#146638]"><MessageCircle aria-hidden="true" className="h-4 w-4" />Trimite pe WhatsApp</a>
          <button type="button" onClick={() => { setD(initial); setPas(0); setStare(""); }} className="rounded-xl border border-line px-5 py-3 font-semibold hover:border-petrol">Cerere nouă</button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass overflow-hidden rounded-3xl">
      {/* Progres */}
      <div className="border-b border-line/80 bg-white/60 px-5 pt-5 pb-4 sm:px-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-petrol-d">Pasul {pas + 1} din {PASI.length}</span>
          <span className="text-slate">{PASI[pas]}</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-mist-2" role="progressbar" aria-label="Progres configurator" aria-valuemin={1} aria-valuemax={PASI.length} aria-valuenow={pas + 1}>
          <div className="h-full rounded-full bg-gradient-to-r from-petrol to-sky transition-[width] duration-500" style={{ width: `${((pas + 1) / PASI.length) * 100}%` }} />
        </div>
        <ol className="mt-3 hidden justify-between text-[11px] font-medium text-slate md:flex">
          {PASI.map((p, i) => <li key={p} className={i <= pas ? "text-petrol-d" : ""}>{p}</li>)}
        </ol>
      </div>

      <form className="p-5 sm:p-8" onSubmit={(e) => { e.preventDefault(); if (pas < PASI.length - 1) next(); else trimite(); }} noValidate>
        <h3 ref={titlu} tabIndex={-1} className="font-display text-xl font-bold outline-none sm:text-2xl">
          {["Ce vrei să montezi?", "Din ce material?", "Ce dimensiuni are golul?", "Ce culoare și ce geam?", "Mai adaugi ceva?", "Unde te putem contacta?", "Verifică cererea"][pas]}
        </h3>

        <div className="mt-5">
          {pas === 0 && (
            <fieldset><legend className="sr-only">Tip produs</legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {produse.map((p) => (
                  <Choice key={p.slug} name="produs" value={p.slug} checked={d.produs === p.slug} onChange={() => { set("produs", p.slug); set("material", p.materiale.length === 1 ? p.materiale[0] : ""); }}>
                    <Art name={p.arta} className="h-9 w-9 shrink-0 text-ink/70" /><span className="font-medium">{p.nume}</span>
                  </Choice>
                ))}
              </div>
            </fieldset>
          )}

          {pas === 1 && (
            <fieldset><legend className="sr-only">Material</legend>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[...(prod?.materiale ?? ["PVC", "Aluminiu"]), "Nu știu, vreau recomandare"].map((m) => (
                  <Choice key={m} name="material" value={m} checked={d.material === m} onChange={() => set("material", m)}><span className="font-medium">{m}</span></Choice>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate">PVC: izolează foarte bine, preț mai mic. Aluminiu: rame subțiri, deschideri mari, mai robust.</p>
            </fieldset>
          )}

          {pas === 2 && (
            <fieldset><legend className="sr-only">Dimensiuni aproximative</legend>
              <div className={`grid gap-4 sm:grid-cols-3 ${d.faraDimensiuni ? "opacity-50" : ""}`}>
                <label className="text-sm font-medium">Lățime (cm)<input className={input} inputMode="numeric" type="number" min={30} max={1500} placeholder="ex. 120" value={d.latime} disabled={d.faraDimensiuni} onChange={(e) => set("latime", e.target.value)} /></label>
                <label className="text-sm font-medium">Înălțime (cm)<input className={input} inputMode="numeric" type="number" min={30} max={600} placeholder="ex. 140" value={d.inaltime} disabled={d.faraDimensiuni} onChange={(e) => set("inaltime", e.target.value)} /></label>
                <label className="text-sm font-medium">Număr bucăți<input className={input} inputMode="numeric" type="number" min={1} max={99} value={d.bucati} disabled={d.faraDimensiuni} onChange={(e) => set("bucati", e.target.value)} /></label>
              </div>
              <p className="mt-3 text-sm text-slate">Măsoară golul din zid, de la o margine la alta. E suficient aproximativ: oricum venim să măsurăm exact.</p>
              <div className="mt-4"><Choice type="checkbox" name="fara" value="1" checked={d.faraDimensiuni} onChange={() => set("faraDimensiuni", !d.faraDimensiuni)}><span>Nu am dimensiunile. Vreau măsurători gratuite.</span></Choice></div>
            </fieldset>
          )}

          {pas === 3 && (
            <div className="space-y-6">
              <fieldset><legend className="text-sm font-semibold">Culoare</legend>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {CULORI.map((c) => (
                    <Choice key={c.v} name="culoare" value={c.v} checked={d.culoare === c.v} onChange={() => set("culoare", c.v)}>
                      <span aria-hidden="true" className="h-7 w-7 shrink-0 rounded-lg border border-ink/15" style={{ background: c.c }} /><span>{c.v}</span>
                    </Choice>
                  ))}
                </div>
              </fieldset>
              <fieldset><legend className="text-sm font-semibold">Geam</legend>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {GEAM.map((g) => <Choice key={g} name="geam" value={g} checked={d.geam === g} onChange={() => set("geam", g)}><span>{g}</span></Choice>)}
                </div>
              </fieldset>
            </div>
          )}

          {pas === 4 && (
            <fieldset><legend className="sr-only">Opțiuni suplimentare</legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {OPTIUNI.map((o) => (
                  <Choice key={o} type="checkbox" name="optiuni" value={o} checked={d.optiuni.includes(o)} onChange={() => set("optiuni", d.optiuni.includes(o) ? d.optiuni.filter((x) => x !== o) : [...d.optiuni, o])}><span>{o}</span></Choice>
                ))}
              </div>
            </fieldset>
          )}

          {pas === 5 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">Nume și prenume *<input className={input} autoComplete="name" required value={d.nume} onChange={(e) => set("nume", e.target.value)} /></label>
              <label className="text-sm font-medium">Telefon *<input className={input} type="tel" autoComplete="tel" inputMode="tel" required placeholder="07__ ___ ___" value={d.telefon} onChange={(e) => set("telefon", e.target.value)} /></label>
              <label className="text-sm font-medium">Email (opțional)<input className={input} type="email" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} /></label>
              <label className="text-sm font-medium">Localitate
                <select className={input} value={d.localitate} onChange={(e) => set("localitate", e.target.value)}>
                  {zone.map((z) => <option key={z.nume}>{z.nume}</option>)}<option>Altă localitate</option>
                </select>
              </label>
              <label className="text-sm font-medium sm:col-span-2">Detalii (opțional)<textarea className={`${input} min-h-24`} placeholder="ex. apartament la etajul 3, vreau să schimb toate ferestrele" value={d.mesaj} onChange={(e) => set("mesaj", e.target.value)} /></label>
              <label className="flex items-start gap-3 text-sm text-slate sm:col-span-2">
                <input type="checkbox" checked={d.acord} onChange={(e) => set("acord", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-petrol" />
                <span>Sunt de acord ca datele să fie folosite doar pentru a primi oferta. Detalii în <a href="/confidentialitate/" className="font-medium text-petrol-d underline underline-offset-2">politica de confidențialitate</a>. *</span>
              </label>
            </div>
          )}

          {pas === 6 && (
            <div>
              <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white text-[15px]">
                {rezumat.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[10rem_1fr]"><dt className="text-slate">{k}</dt><dd className="font-medium break-words">{v}</dd></div>
                ))}
              </dl>
              <p className="mt-4 flex items-start gap-2 text-sm text-slate"><Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-petrol" />Nu calculăm prețul automat. Prețul corect depinde de golul real, așa că revenim cu oferta în 24h.</p>
              {stare === "eroare" && <p role="alert" className="mt-3 text-sm font-medium text-[#b42318]">Nu am putut trimite cererea. Încearcă din nou sau trimite-o pe WhatsApp.</p>}
            </div>
          )}
        </div>

        {err && <p role="alert" className="mt-4 text-sm font-medium text-[#b42318]">{err}</p>}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {pas > 0 && (
            <button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-3 font-semibold hover:border-petrol"><ArrowLeft aria-hidden="true" className="h-4 w-4" />Înapoi</button>
          )}
          {pas < PASI.length - 1 ? (
            <button type="submit" className="ml-auto inline-flex items-center gap-2 rounded-xl bg-petrol px-5 py-3 font-semibold text-white hover:bg-petrol-d">Continuă<ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
          ) : (
            <div className="ml-auto flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl border border-[#1a7f46] px-5 py-3 font-semibold text-[#146638] hover:bg-[#1a7f46]/5"><MessageCircle aria-hidden="true" className="h-4 w-4" />Trimite pe WhatsApp</a>
              <button type="submit" disabled={stare === "trimit"} className="inline-flex items-center gap-2 rounded-xl bg-petrol px-5 py-3 font-semibold text-white hover:bg-petrol-d disabled:opacity-60"><Send aria-hidden="true" className="h-4 w-4" />{stare === "trimit" ? "Se trimite…" : "Trimite cererea"}</button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
