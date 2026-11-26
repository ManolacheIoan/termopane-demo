import Link from "next/link";
import { site } from "@/content/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="9" fill="#0b6e7f" />
      <rect x="9" y="8" width="22" height="24" rx="1.5" fill="none" stroke="#fff" strokeWidth="2" />
      <line x1="20" y1="8" x2="20" y2="32" stroke="#fff" strokeWidth="2" />
      <path d="M12 16l5-4M12 21l6-5" stroke="#8fd3e0" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.nume} – pagina principală`}>
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-display text-[17px] font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>Clar<span className={dark ? "text-sky" : "text-petrol"}>View</span></span>
        <span className={`mt-1 block text-[10px] font-semibold tracking-[.2em] uppercase ${dark ? "text-white/70" : "text-slate"}`}>Termopane</span>
      </span>
    </Link>
  );
}
