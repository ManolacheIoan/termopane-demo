import { stock, type StockKey } from "@/content/images";
import { img, srcSet } from "@/lib";

/** Fotografie responsive (WebP 640/1024/1600), lazy implicit. */
export function Photo({ k, sizes = "100vw", className = "", priority = false, label }: { k: StockKey; sizes?: string; className?: string; priority?: boolean; label?: string }) {
  const s = stock[k];
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img(k, 1024)} srcSet={srcSet(k)} sizes={sizes} alt={s.alt} width={s.w} height={s.h}
        loading={priority ? "eager" : "lazy"} decoding={priority ? "sync" : "async"} fetchPriority={priority ? "high" : "auto"}
        className="h-full w-full object-cover"
      />
      {label && (
        <span className="absolute top-3 left-3 z-10 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-slate shadow-sm">{label}</span>
      )}
    </div>
  );
}
