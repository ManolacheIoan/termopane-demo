import { Info } from "lucide-react";
import { legal } from "@/content/site";

export function Legal({ titlu, children }: { titlu: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
      <p className="flex items-start gap-2 rounded-xl border border-dashed border-[#d19a2e] bg-[#fff6e0] p-4 text-sm text-[#5c3a00]">
        <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />Text exemplu — de verificat. Pagina aparține unui site demonstrativ pentru o firmă fictivă și nu constituie consultanță juridică.
      </p>
      <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight">{titlu}</h1>
      <p className="mt-2 text-sm text-slate">Ultima actualizare: {legal.actualizat}</p>
      <div className="legal mt-8 space-y-4 text-[16px] leading-relaxed text-slate [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink">{children}</div>
    </article>
  );
}
