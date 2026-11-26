"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/content/site";

/** Meniu mobil: se închide la click pe link, la schimbarea paginii, la click în afară și la Esc. */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const close = () => ref.current?.removeAttribute("open");
  useEffect(close, [pathname]);
  useEffect(() => {
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);
  return (
    <details ref={ref} className="group relative xl:hidden">
      <summary className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line px-3.5 py-2 text-sm font-semibold text-ink">
        <Menu aria-hidden="true" className="h-4 w-4 group-open:hidden" strokeWidth={1.8} />
        <X aria-hidden="true" className="hidden h-4 w-4 group-open:block" strokeWidth={1.8} />Meniu
      </summary>
      <nav aria-label="Navigare mobil" className="glass absolute right-0 mt-2 w-64 rounded-2xl p-2">
        <ul>
          {nav.map((n) => (
            <li key={n.href}><a href={n.href} onClick={close} className="block rounded-xl px-4 py-2.5 text-[15px] font-medium hover:bg-ice">{n.label}</a></li>
          ))}
          <li className="mt-1 border-t border-line pt-1">
            <a href={`tel:${site.telefon.tel}`} className="flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-petrol-d hover:bg-ice"><Phone aria-hidden="true" className="h-4 w-4" />{site.telefon.afisat}</a>
          </li>
        </ul>
      </nav>
    </details>
  );
}
