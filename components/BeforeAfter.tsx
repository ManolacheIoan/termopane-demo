"use client";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { stock } from "@/content/images";
import { img, srcSet } from "@/lib";

/** Slider înainte/după, controlabil cu mouse, touch și tastatură (input range nativ). */
export function BeforeAfter() {
  const [x, setX] = useState(50);
  const pic = (k: "inainte" | "dupa", cls: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={img(k, 1024)} srcSet={srcSet(k)} sizes="(min-width: 1024px) 50vw, 100vw" alt={stock[k].alt} width={1600} height={1066} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover ${cls}`} />
  );
  return (
    <figure className="reveal">
      <div className="relative aspect-[3/2] touch-pan-y overflow-hidden rounded-2xl border border-line select-none">
        {pic("dupa", "")}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>{pic("inainte", "")}</div>
        <span className="absolute top-3 left-3 rounded-md bg-ink/80 px-2 py-1 text-xs font-semibold text-white">Înainte</span>
        <span className="absolute top-3 right-3 rounded-md bg-petrol px-2 py-1 text-xs font-semibold text-white">După</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(13_27_36/.15)]" style={{ left: `${x}%` }}>
          <span className="glass absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-petrol-d">
            <MoveHorizontal className="h-5 w-5" strokeWidth={1.8} />
          </span>
        </div>
        <input
          type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)}
          aria-label="Compară înainte și după: trage stânga sau dreapta" aria-valuetext={`${x}% înainte`}
          className="ba absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-xs text-slate">Comparație ilustrativă cu două fotografii stock diferite, nu aceeași lucrare. <span className="tbd">exemplu</span></figcaption>
    </figure>
  );
}
