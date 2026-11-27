import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, CircleCheck, Phone } from "lucide-react";
import { produse, site } from "@/content/site";
import { og } from "@/lib";
import { ArtPanel } from "@/components/Art";
import { Photo } from "@/components/Photo";
import { T } from "@/components/T";

export const dynamicParams = false;
export const generateStaticParams = () => produse.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = produse.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `produse/${p.slug}/`;
  return { title: p.seo.titlu, description: p.seo.descriere, alternates: { canonical: url }, openGraph: og(`${p.seo.titlu} | ClarView Termopane`, p.seo.descriere, url) };
}

export default async function ProdusPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = produse.find((x) => x.slug === slug);
  if (!p) notFound();
  const alte = produse.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-mist">
        <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:py-14 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-slate">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" prefetch={false} className="hover:text-petrol">Acasă</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li><a href="/#produse" className="hover:text-petrol">Produse</a></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li aria-current="page" className="font-medium text-ink">{p.nume}</li>
              </ol>
            </nav>
            <h1 className="hero-in mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl">{p.nume}</h1>
            <p className="hero-in d1 mt-4 max-w-xl text-lg leading-relaxed text-slate">{p.scurt}</p>
            <p className="hero-in d2 mt-5 inline-flex rounded-xl border border-line bg-white px-4 py-2 font-semibold"><T>{p.pret}</T></p>
            <div className="hero-in d3 mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={`/?produs=${p.slug}#oferta`} className="inline-flex items-center justify-center gap-2 rounded-xl bg-petrol px-6 py-3.5 font-semibold text-white hover:bg-petrol-d">Cere ofertă pentru {p.nume.toLowerCase()}<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
              <a href={`tel:${site.telefon.tel}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3.5 font-semibold hover:border-petrol"><Phone aria-hidden="true" className="h-4 w-4 text-petrol" />Sună acum</a>
            </div>
          </div>
          <Photo k={p.imagine} priority sizes="(min-width: 1024px) 45vw, 100vw" label="Foto ilustrativă" className="aspect-[4/3] rounded-[1.75rem] border border-white shadow-[0_40px_80px_-40px_rgb(13_27_36/.5)]" />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Pe scurt, ce trebuie să știi</h2>
            {p.descriere.map((d) => <p key={d} className="mt-4 text-[17px] leading-relaxed text-slate">{d}</p>)}
            <h2 className="mt-12 font-display text-2xl font-extrabold sm:text-3xl">Avantaje</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {p.avantaje.map((a) => (
                <li key={a} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[15px]"><CircleCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-petrol" strokeWidth={1.8} />{a}</li>
              ))}
            </ul>
          </div>
          <aside className="space-y-5">
            <ArtPanel name={p.arta} label={`Desen schematic: ${p.nume}`} className="aspect-[16/10] rounded-2xl border border-line" />
            <div className="rounded-2xl border border-line bg-mist p-6">
              <h2 className="font-display text-lg font-bold">Opțiuni</h2>
              <dl className="mt-4 space-y-4">
                {p.optiuni.map((o) => (
                  <div key={o.titlu}>
                    <dt className="text-sm font-semibold text-slate">{o.titlu}</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">{o.valori.map((v) => <span key={v} className="rounded-lg border border-line bg-white px-2.5 py-1 text-sm">{v}</span>)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-xs text-slate">Mărcile de profile și sticlă le alegem împreună la ofertă. <T>[de confirmat]</T></p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Alte produse</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {alte.map((x) => (
              <li key={x.slug}>
                <Link href={`/produse/${x.slug}/`} className="lift zoom flex h-full items-center overflow-hidden rounded-2xl border border-line bg-white sm:flex-col sm:items-stretch">
                  <Photo k={x.imagine} sizes="(min-width: 640px) 33vw, 96px" className="aspect-square w-24 shrink-0 sm:aspect-[16/10] sm:w-auto" />
                  <span className="flex flex-1 items-center justify-between gap-3 p-4 font-display text-base font-bold sm:p-5 sm:text-lg">{x.nume}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-petrol" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
