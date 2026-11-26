"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { stock } from "@/content/images";
import { lucrari } from "@/content/site";
import { img, srcSet } from "@/lib";

/** Galerie masonry cu lightbox: click/Enter deschide, săgeți pentru navigare, Esc sau click pe fundal închide. */
export function Gallery() {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const n = lucrari.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const open = (x: number) => { setI(x); ref.current?.showModal(); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!ref.current?.open) return;
      if (e.key === "ArrowRight") setI((x) => (x + 1) % n);
      if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);

  const cur = lucrari[i];
  return (
    <>
      <ul className="masonry">
        {lucrari.map((it, x) => {
          const s = stock[it.k];
          return (
            <li key={it.k} className="reveal">
              <button type="button" onClick={() => open(x)} className="zoom sheen group relative block w-full overflow-hidden rounded-2xl text-left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(it.k, 640)} srcSet={srcSet(it.k)} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" className="block h-auto w-full" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10 text-white">
                  <span className="block text-sm font-semibold">{it.titlu}</span>
                  <span className="block text-xs text-white/85">{it.loc} · exemplu</span>
                </span>
                <span aria-hidden="true" className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <span className="sr-only">Mărește fotografia</span>
              </button>
            </li>
          );
        })}
      </ul>
      <dialog
        ref={ref} aria-label="Galerie lucrări"
        onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
        className="m-auto max-h-[92vh] w-[min(94vw,72rem)] overflow-visible bg-transparent p-0 backdrop:bg-ink/90"
      >
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(cur.k, 1600)} alt={stock[cur.k].alt} loading="lazy" decoding="async" className="max-h-[78vh] w-full rounded-2xl object-contain" />
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-white/90">
            <span>{cur.titlu}, {cur.loc} · foto ilustrativă <span className="tbd">exemplu</span></span>
            <span aria-live="polite">{i + 1} / {n}</span>
          </figcaption>
        </figure>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Închide galeria" className="absolute -top-14 right-0 grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-lg">
          <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(-1)} aria-label="Fotografia anterioară" className="absolute top-[39vh] left-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg">
          <ChevronLeft className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Fotografia următoare" className="absolute top-[39vh] right-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg">
          <ChevronRight className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
