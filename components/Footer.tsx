import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { produse, site } from "@/content/site";
import { Logo } from "./Logo";
import { T } from "./T";

export function Footer() {
  const a = site.adresa;
  return (
    <footer className="on-dark bg-ink pb-24 text-white/75 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">Termopane, uși și glisante din PVC și aluminiu, cu montaj în Tecuci, Galați și tot județul.</p>
          <p className="mt-5 inline-block rounded-lg border border-white/15 px-3 py-2 text-xs text-white/70">{site.bandaDemo}</p>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold tracking-wide text-white">Produse</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {produse.map((p) => <li key={p.slug}><Link href={`/produse/${p.slug}/`} className="hover:text-white">{p.nume}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold tracking-wide text-white">Firma</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/#cum-lucram" className="hover:text-white">Cum lucrăm</a></li>
            <li><a href="/#lucrari" className="hover:text-white">Lucrări realizate</a></li>
            <li><a href="/#garantie" className="hover:text-white">Garanție și service</a></li>
            <li><a href="/#zona" className="hover:text-white">Zona de montaj</a></li>
            <li><a href="/#intrebari" className="hover:text-white">Întrebări frecvente</a></li>
            <li><a href="/#oferta" className="hover:text-white">Cere ofertă</a></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold tracking-wide text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky" />{a.strada}, {a.localitate}, jud. {a.judet}</li>
            <li className="flex gap-2.5"><Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky" /><a href={`tel:${site.telefon.tel}`} className="hover:text-white">{site.telefon.afisat}</a></li>
            <li className="flex gap-2.5"><Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li className="flex gap-2.5"><Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky" /><span>L–V 8:00–17:00 · S 9:00–13:00</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 {site.nume} (firmă fictivă). CUI <T>[exemplu]</T></p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/confidentialitate/" className="hover:text-white">Confidențialitate</Link></li>
            <li><Link href="/cookies/" className="hover:text-white">Cookies</Link></li>
            <li><a href="https://anpc.ro" rel="noopener" target="_blank" className="hover:text-white">ANPC</a></li>
            <li><a href={site.manotekUrl} className="hover:text-white">Demo realizat de Manotek</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
