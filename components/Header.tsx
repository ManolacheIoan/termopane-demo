"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ClipboardList, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function DemoBand() {
  return (
    <div className="bg-ink px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white/85">
      {site.bandaDemo} · <a href={site.manotekUrl} className="underline underline-offset-2 hover:text-white">manotek.ro</a>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setScrolled(window.scrollY > 24)); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <header data-scrolled={scrolled} className="site-header sticky top-0 z-40 border-b border-line/80 bg-white/90">
      <a href="#continut" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-white">Sari la conținut</a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Logo />
        <nav aria-label="Navigare principală" className="hidden xl:block">
          <ul className="flex gap-7 text-[14px] font-medium text-slate">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-petrol after:transition-transform hover:text-ink hover:after:scale-x-100">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={`tel:${site.telefon.tel}`} className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-petrol">
            <Phone aria-hidden="true" className="h-4 w-4 text-petrol" strokeWidth={1.8} />{site.telefon.afisat}
          </a>
          <a href="/#oferta" className="inline-flex items-center gap-2 rounded-xl bg-petrol px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-petrol-d">
            <ClipboardList aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />Cere ofertă gratuită
          </a>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}

/** Bara fixă de jos pe mobil: Sună + Cere ofertă. */
export function CallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-20px_rgb(13_27_36/.4)] lg:hidden">
      <a href={`tel:${site.telefon.tel}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-petrol/40 bg-white py-3 text-sm font-semibold text-petrol-d">
        <Phone aria-hidden="true" className="h-4 w-4" strokeWidth={1.9} />Sună
      </a>
      <Link href="/#oferta" className="inline-flex items-center justify-center gap-2 rounded-xl bg-petrol py-3 text-sm font-semibold text-white">
        <ClipboardList aria-hidden="true" className="h-4 w-4" strokeWidth={1.9} />Cere ofertă
      </Link>
    </div>
  );
}
