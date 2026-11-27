import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Clock, Flame, Mail, MapPin, Phone, Plus, ShieldCheck, Star, ThermometerSnowflake, Volume1, Wrench,
} from "lucide-react";
import { beneficii, garantie, hero, intrebari, pasi, produse, site, tehnic, zone } from "@/content/site";
import { Art, type ArtName } from "./Art";
import { BeforeAfter } from "./BeforeAfter";
import { Configurator } from "./Configurator";
import { Counter } from "./Counter";
import { Gallery } from "./Gallery";
import { MapEmbed } from "./MapEmbed";
import { Photo } from "./Photo";
import { T } from "./T";

export function SectionHead({ nr, eticheta, titlu, text, center = false }: { nr: string; eticheta: string; titlu: string; text?: string; center?: boolean }) {
  return (
    <div className={`reveal max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`flex items-center gap-3 text-xs font-bold tracking-[.18em] text-petrol-d uppercase ${center ? "justify-center" : ""}`}>
        <span className="font-display tabular-nums">{nr}</span><span aria-hidden="true" className="h-px w-8 bg-petrol/50" />{eticheta}
      </p>
      <h2 className="mt-4 font-display text-[1.85rem] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]">{titlu}</h2>
      {text && <p className="mt-4 text-[17px] leading-relaxed text-slate text-pretty">{text}</p>}
    </div>
  );
}

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";

/* 1. Hero */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-mist">
      <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className={`${wrap} relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:py-20 2xl:py-24`}>
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-petrol/20 bg-white px-3 py-1 text-xs font-semibold text-petrol-d">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />{hero.eticheta}
          </p>
          <h1 className="hero-in d1 mt-5 font-display text-[2.3rem] leading-[1.06] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-[3.6rem] 2xl:text-[4rem]">
            {hero.titlu.replace(", montate corect din prima", ",")} <span className="text-petrol">montate corect din prima</span>
          </h1>
          <p className="hero-in d2 mt-5 max-w-xl text-[17px] leading-relaxed text-slate sm:text-lg">{hero.text}</p>
          <div className="hero-in d3 mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#oferta" className="sheen inline-flex items-center justify-center gap-2 rounded-xl bg-petrol px-6 py-3.5 font-semibold text-white shadow-[0_12px_30px_-12px_rgb(11_110_127/.7)] transition hover:bg-petrol-d">
              Cere ofertă gratuită<ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a href={`tel:${site.telefon.tel}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3.5 font-semibold text-ink transition hover:border-petrol">
              <Phone aria-hidden="true" className="h-4 w-4 text-petrol" />Sună acum · {site.telefon.afisat}
            </a>
          </div>
          <ul className="hero-in d3 mt-8 grid gap-2.5 text-[15px] text-ink sm:grid-cols-3 sm:gap-4 lg:grid-cols-1 xl:grid-cols-3">
            {hero.puncte.map((p) => (
              <li key={p} className="flex items-start gap-2"><BadgeCheck aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-petrol" strokeWidth={1.8} />{p}</li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <Photo k="hero" priority sizes="(min-width: 1024px) 48vw, 100vw" className="aspect-[4/3] rounded-[1.75rem] border border-white shadow-[0_40px_80px_-40px_rgb(13_27_36/.5)] lg:aspect-[5/5.2] xl:aspect-[5/4.6]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-[linear-gradient(120deg,rgb(255_255_255/.35),transparent_40%)]" />
          <div className="glass absolute right-3 -bottom-6 left-3 rounded-2xl p-4 sm:right-auto sm:-bottom-8 sm:left-6 sm:w-80 lg:-left-8">
            <p className="text-xs font-semibold tracking-wide text-slate uppercase">Ofertă gratuită</p>
            <p className="mt-1 font-display text-lg font-bold">Răspuns în 24 de ore</p>
            <p className="mt-1 hidden text-sm text-slate sm:block">după ce avem dimensiunile, de la tine sau de la măsurători.</p>
          </div>
          <span className="absolute top-3 right-3 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-slate">Foto ilustrativă</span>
        </div>
      </div>
    </section>
  );
}

/* Bandă tehnică cu contoare */
export function Tehnic() {
  return (
    <section aria-label="Repere tehnice" className="bg-mist pt-14 pb-4 sm:pt-16">
      <div className={wrap}><ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {tehnic.map((t, i) => (
          <li key={t.sufix} className={`reveal d${i} bg-white p-4 sm:p-6`}>
            <p className="font-display text-ink">
              {t.prefix && <span className="mr-1.5 text-xs font-semibold text-slate sm:text-sm">{t.prefix}</span>}
              <span className="text-3xl font-extrabold tracking-tight text-petrol sm:text-4xl"><Counter to={t.valoare} /></span>
              <span className="ml-1.5 block text-base font-bold sm:inline sm:text-lg">{t.sufix}</span>
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-slate sm:text-sm">{t.text}</p>
          </li>
        ))}
      </ul></div>
    </section>
  );
}

/* 2. Produse */
export function Produse() {
  return (
    <section id="produse" className="bg-mist py-20 sm:py-24">
      <div className={wrap}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead nr="01" eticheta="Produse" titlu="Tot ce ține de ferestre și uși, de la un singur meseriaș" text="Alegi produsul, noi venim să măsurăm. Fiecare bucată se face pe dimensiunea golului tău." />
          <a href="#oferta" className="reveal inline-flex shrink-0 items-center gap-2 font-semibold text-petrol-d hover:underline">Configurează oferta<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {produse.map((p, i) => (
            <li key={p.slug} className={`reveal d${i % 3} ${i === 0 ? "lg:col-span-2 lg:row-span-1" : ""}`}>
              <Link href={`/produse/${p.slug}/`} className="lift zoom group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative">
                  <Photo k={p.imagine} sizes={i === 0 ? "(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"} className={i === 0 ? "aspect-[16/10] lg:aspect-[2/1]" : "aspect-[16/10]"} />
                  <span className="glass absolute bottom-3 left-3 grid h-12 w-12 place-items-center rounded-xl text-ink/80"><Art name={p.arta} className="h-8 w-8" /></span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-xl font-bold">{p.nume}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate">{p.scurt}</p>
                  <p className="mt-4 text-sm font-medium text-ink"><T>{p.pret}</T></p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-petrol-d">
                    Detalii și opțiuni<ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
          <li className="reveal d1">
            <a href="#oferta" className="lift flex h-full flex-col justify-between rounded-2xl border border-petrol/25 bg-gradient-to-br from-petrol to-petrol-d p-6 text-white">
              <Art name="masura" className="h-28 w-28 text-white/85" />
              <div>
                <h3 className="mt-6 font-display text-xl font-bold">Nu știi ce ți se potrivește?</h3>
                <p className="mt-2 text-[15px] text-white/85">Venim gratuit, măsurăm și îți explicăm variantele pe loc.</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">Programează măsurătorile<ArrowRight aria-hidden="true" className="h-4 w-4" /></span>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* 3. De ce contează */
const icons: Record<string, React.ReactNode> = {
  termic: <ThermometerSnowflake className="h-6 w-6" strokeWidth={1.6} />,
  fonic: <Volume1 className="h-6 w-6" strokeWidth={1.6} />,
  siguranta: <ShieldCheck className="h-6 w-6" strokeWidth={1.6} />,
  factura: <Flame className="h-6 w-6" strokeWidth={1.6} />,
};

export function Beneficii() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center`}>
        <div>
          <SectionHead nr="02" eticheta="De ce contează" titlu="Un termopan bun se simte în casă, nu doar pe hârtie" text="Profilul, geamul și montajul lucrează împreună. Dacă una dintre ele e slabă, pierzi din toate celelalte." />
          <div className="reveal mt-8 grid grid-cols-[auto_1fr] items-center gap-5 rounded-2xl border border-line bg-mist p-5">
            <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
              <rect x="10" y="14" width="100" height="92" rx="3" fill="#fff" stroke="#0d1b24" strokeOpacity=".55" strokeWidth="1.4" />
              {[32, 60, 88].map((x, i) => <rect key={x} x={x - 3} y="22" width="6" height="76" rx="1" fill="#8fd3e0" fillOpacity={0.35 + i * 0.2} stroke="#0b6e7f" strokeWidth="1" />)}
              <path d="M38 40h16M38 60h16M38 80h16M66 40h16M66 60h16M66 80h16" stroke="#0b6e7f" strokeOpacity=".35" strokeDasharray="2 3" />
            </svg>
            <p className="text-[15px] leading-relaxed text-slate"><strong className="text-ink">Geam triplu, pe scurt:</strong> trei foi de sticlă, cu gaz între ele. Fiecare strat în plus încetinește trecerea frigului și a zgomotului.</p>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {beneficii.map((b, i) => (
            <li key={b.titlu} className={`reveal d${i % 2} lift sheen rounded-2xl border border-line bg-white p-6`}>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-ice text-petrol-d">{icons[b.icon]}</span>
              <h3 className="mt-5 font-display text-lg font-bold">{b.titlu}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 4. Configurator */
export function Oferta() {
  return (
    <section id="oferta" className="relative overflow-hidden bg-gradient-to-b from-ice to-mist py-20 sm:py-24">
      <div aria-hidden="true" className="blueprint absolute inset-0 opacity-70" />
      <div className={`${wrap} relative grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-14`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead nr="03" eticheta="Configurator de ofertă" titlu="Cere oferta în 2 minute" text="Răspunde la câteva întrebări simple. Nu calculăm prețul automat: îl facem pe golul real. Revenim cu oferta în 24h." />
          <ul className="reveal mt-8 space-y-3 text-[15px]">
            {["Fără obligații: oferta e gratuită", "Dimensiunile pot fi aproximative", "Poți trimite și pe WhatsApp, cu mesajul gata scris"].map((x) => (
              <li key={x} className="flex gap-2.5"><BadgeCheck aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-petrol" />{x}</li>
            ))}
          </ul>
        </div>
        <div className="reveal"><Configurator /></div>
      </div>
    </section>
  );
}

/* 5. Cum lucrăm */
const artPasi: ArtName[] = ["cerere", "masura", "oferta", "productie", "montaj"];
export function CumLucram() {
  return (
    <section id="cum-lucram" className="py-20 sm:py-24">
      <div className={wrap}>
        <SectionHead nr="04" eticheta="Cum lucrăm" titlu="Cinci pași, fără surprize" text="Știi de la început ce urmează și cine răspunde de fiecare etapă." />
        <ol className="relative mt-14 grid gap-6 lg:grid-cols-5 lg:gap-5">
          <span aria-hidden="true" className="absolute top-[3.25rem] right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-petrol/10 via-petrol/50 to-petrol/10 lg:block" />
          {pasi.map((p, i) => (
            <li key={p.titlu} className={`reveal d${i % 4} relative grid grid-cols-[auto_1fr] gap-5 lg:block`}>
              <div className="relative grid h-[6.5rem] w-[6.5rem] place-items-center rounded-2xl border border-line bg-white shadow-[0_14px_30px_-22px_rgb(13_27_36/.5)] lg:mx-auto">
                <Art name={artPasi[i]} draw className="h-16 w-16 text-ink/75" />
                <span className="absolute -top-2.5 -left-2.5 grid h-7 w-7 place-items-center rounded-full bg-petrol font-display text-sm font-bold text-white">{i + 1}</span>
              </div>
              <div className="lg:mt-5 lg:text-center">
                <h3 className="font-display text-lg font-bold">{p.titlu}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 6. Lucrări */
export function Lucrari() {
  return (
    <section id="lucrari" className="bg-mist py-20 sm:py-24">
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHead nr="05" eticheta="Lucrări realizate" titlu="Înainte și după" text="Trage de mâner ca să compari. În site-ul real, aici apar fotografii de la lucrările firmei, cu acordul clienților." />
            <p className="reveal mt-5 text-sm text-slate">Toate fotografiile din această secțiune sunt stock, cu licență liberă. <T>[exemplu]</T></p>
          </div>
          <BeforeAfter />
        </div>
        <div className="mt-14"><Gallery /></div>
      </div>
    </section>
  );
}

/* 7. Zona de montaj */
export function Zona() {
  const X = (lng: number) => ((lng - 27.12) / 1.0) * 400;
  const Y = (lat: number) => ((46.17 - lat) / 0.84) * 330 + 18;
  const sediu = zone.find((z) => z.sediu)!;
  return (
    <section id="zona" className="py-20 sm:py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:items-center`}>
        <div>
          <SectionHead nr="06" eticheta="Zona de montaj" titlu="Montăm în Tecuci, Galați și în tot județul" text="Măsurătorile sunt gratuite în toate localitățile de mai jos. Pentru alte zone, întreabă-ne." />
          <p className="reveal mt-4 text-sm"><T>Lista localităților: [de confirmat]</T></p>
          <ul className="reveal mt-6 flex flex-wrap gap-2">
            {zone.map((z) => (
              <li key={z.nume} className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${z.sediu ? "border-petrol bg-petrol text-white" : "border-line bg-white text-ink"}`}>{z.nume}</li>
            ))}
            <li className="rounded-full border border-dashed border-line px-3.5 py-1.5 text-sm text-slate">și împrejurimi</li>
          </ul>
        </div>
        <figure className="reveal glass relative overflow-hidden rounded-3xl p-4 sm:p-6">
          <svg viewBox="0 0 400 360" className="h-auto w-full" role="img" aria-label="Schemă orientativă a zonei de montaj din județul Galați, cu sediul în Tecuci">
            <defs>
              <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" stroke="#0b6e7f" strokeOpacity=".08" /></pattern>
              <radialGradient id="r"><stop offset="0" stopColor="#8fd3e0" stopOpacity=".45" /><stop offset="1" stopColor="#8fd3e0" stopOpacity="0" /></radialGradient>
            </defs>
            <rect width="400" height="360" fill="url(#g)" />
            <circle cx={X(sediu.lng)} cy={Y(sediu.lat)} r="150" fill="url(#r)" />
            <circle cx={X(sediu.lng)} cy={Y(sediu.lat)} r="75" fill="none" stroke="#0b6e7f" strokeOpacity=".35" strokeDasharray="3 5" />
            <circle cx={X(sediu.lng)} cy={Y(sediu.lat)} r="150" fill="none" stroke="#0b6e7f" strokeOpacity=".2" strokeDasharray="3 5" />
            {zone.map((z) => {
              const x = X(z.lng), y = Y(z.lat), r = z.sediu ? 9 : 4.5;
              const [tx, ty, anchor] = (z.et === "t" ? [x, y - r - 7, "middle"] : z.et === "l" ? [x - r - 5, y + 4, "end"] : [x + r + 5, y + 4, "start"]) as [number, number, "middle" | "end" | "start"];
              return (
                <g key={z.nume}>
                  {z.sediu ? <circle cx={x} cy={y} r={r} fill="#0b6e7f" stroke="#fff" strokeWidth="3" /> : <circle cx={x} cy={y} r={r} fill="#fff" stroke="#0b6e7f" strokeWidth="2" />}
                  <text x={tx} y={ty} textAnchor={anchor} fontSize={z.sediu ? 15 : 12} fontWeight={z.sediu ? 800 : 600} fill="#0d1b24" fontFamily="var(--font-inter)" paintOrder="stroke" stroke="#fff" strokeWidth="3">{z.nume}</text>
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate">
            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-petrol" />Sediu (fictiv)</span>
            <span>Schemă orientativă, nu la scară</span>
            <span className="tbd">de confirmat</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* 8. Garanție */
export function Garantie() {
  return (
    <section id="garantie" className="on-dark relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,rgb(11_110_127/.45),transparent)]" />
      <div className={`${wrap} relative grid gap-12 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="reveal">
          <p className="flex items-center gap-3 text-xs font-bold tracking-[.18em] text-sky uppercase"><span className="font-display">07</span><span aria-hidden="true" className="h-px w-8 bg-sky/50" />Garanție și service</p>
          <h2 className="mt-4 font-display text-[1.85rem] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]">Rămânem aproape și după montaj</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-white/80">{garantie.text}</p>
          <div className="mt-8 flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <Wrench aria-hidden="true" className="h-6 w-6 shrink-0 text-sky" strokeWidth={1.6} />
            <p className="text-[15px] leading-relaxed text-white/85">{garantie.service}</p>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {garantie.puncte.map((g, i) => (
            <li key={g.titlu} className={`reveal d${i} grid gap-x-5 rounded-2xl border border-white/12 bg-gradient-to-b from-white/[.09] to-white/[.03] p-6 lg:grid-cols-[auto_1fr_auto] lg:items-center`}>
              <ShieldCheck aria-hidden="true" className="h-7 w-7 text-sky" strokeWidth={1.5} />
              <div className="mt-5 lg:mt-0">
                <h3 className="font-display text-lg font-bold">{g.titlu}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{g.text}</p>
              </div>
              <p className="mt-4 font-display text-xl font-extrabold lg:mt-0 lg:text-right"><T>{g.perioada}</T></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 9. Întrebări */
export function Intrebari() {
  return (
    <section id="intrebari" className="py-20 sm:py-24">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[.8fr_1.2fr]`}>
        <SectionHead nr="08" eticheta="Întrebări frecvente" titlu="Ce ne întreabă oamenii cel mai des" text="Nu găsești răspunsul? Sună-ne. Explicăm simplu, fără termeni de catalog." />
        <div className="reveal divide-y divide-line rounded-2xl border border-line bg-white">
          {intrebari.map((x) => (
            <details key={x.q} className="group px-5 sm:px-6">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-display text-[17px] font-bold">
                {x.q}
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-petrol transition group-open:bg-petrol group-open:text-white">
                  <Plus className="chev h-4 w-4 transition-transform" strokeWidth={2} />
                </span>
              </summary>
              <p className="-mt-1 pr-10 pb-5 text-[15px] leading-relaxed text-slate">{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 10. Recenzii */
export function Recenzii() {
  return (
    <section aria-labelledby="recenzii-t" className="bg-mist py-16 sm:py-20">
      <div className={wrap}>
        <div className="reveal glass mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl p-7 text-center sm:flex-row sm:p-9 sm:text-left">
          <div className="shrink-0">
            <p className="font-display text-5xl font-extrabold tracking-tight">{site.google.nota}</p>
            <div className="mt-1 flex justify-center gap-0.5 text-[#e8a317] sm:justify-start" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
          </div>
          <div className="flex-1">
            <h2 id="recenzii-t" className="font-display text-xl font-bold">Nota pe Google <T>[exemplu]</T></h2>
            <p className="mt-2 text-[15px] text-slate">Nu publicăm recenzii pe site. Le poți citi direct pe Google, scrise de clienți reali. <span className="sr-only">Nota afișată este un exemplu.</span></p>
          </div>
          <a href={site.google.reviewsUrl} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 font-semibold hover:border-petrol">
            Vezi recenziile pe Google<ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* 11. Contact */
export function Contact() {
  const a = site.adresa;
  const rand = "flex gap-4 border-b border-line py-4 last:border-0";
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
        <div>
          <SectionHead nr="09" eticheta="Contact" titlu="Hai să vorbim despre casa ta" text="Sună-ne sau lasă o cerere. Stabilim împreună ziua pentru măsurători." />
          <ul className="reveal mt-8 rounded-2xl border border-line bg-white px-5 sm:px-6">
            <li className={rand}><MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-petrol" /><div><p className="text-sm text-slate">Adresă (fictivă)</p><p className="font-semibold">{a.strada}, {a.localitate}, jud. {a.judet}</p></div></li>
            <li className={rand}><Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-petrol" /><div><p className="text-sm text-slate">Telefon (placeholder)</p><a href={`tel:${site.telefon.tel}`} className="font-semibold hover:text-petrol">{site.telefon.afisat}</a></div></li>
            <li className={rand}><Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-petrol" /><div><p className="text-sm text-slate">Email (placeholder)</p><a href={`mailto:${site.email}`} className="font-semibold hover:text-petrol">{site.email}</a></div></li>
            <li className={rand}><Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-petrol" />
              <div className="flex-1"><p className="text-sm text-slate"><T>{site.programNota}</T></p>
                <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5">
                  {site.program.map((p) => <div key={p.zile} className="contents"><dt>{p.zile}</dt><dd className="font-semibold">{p.ore}</dd></div>)}
                </dl>
              </div>
            </li>
          </ul>
          <div className="reveal mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#oferta" className="inline-flex items-center justify-center gap-2 rounded-xl bg-petrol px-6 py-3.5 font-semibold text-white hover:bg-petrol-d">Cere ofertă gratuită<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
            <a href={site.google.mapsUrl} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-6 py-3.5 font-semibold hover:border-petrol">Deschide în Google Maps</a>
          </div>
        </div>
        <div className="reveal"><MapEmbed /></div>
      </div>
    </section>
  );
}
