"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/content/site";

/** Harta Google se încarcă doar la cerere (mai rapid, fără cookie-uri terțe până la click). */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  return (
    <div className="blueprint relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-ice to-mist sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[22rem]">
      {on ? (
        <iframe title="Hartă Google: Tecuci, județul Galați" src={site.google.embedUrl} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink transition hover:bg-white/40">
          <span className="glass grid h-14 w-14 place-items-center rounded-full text-petrol"><MapPin aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} /></span>
          <span className="font-semibold">Afișează harta Google</span>
          <span className="text-sm text-slate">Punct generic: centrul orașului Tecuci</span>
        </button>
      )}
    </div>
  );
}
