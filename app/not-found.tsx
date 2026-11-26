import Link from "next/link";
import { ArtPanel } from "@/components/Art";

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-20 md:grid-cols-2">
      <ArtPanel name="usa" className="aspect-square rounded-3xl border border-line" />
      <div>
        <p className="font-display text-sm font-bold tracking-widest text-petrol-d uppercase">Eroare 404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Ușa asta nu duce nicăieri</h1>
        <p className="mt-4 text-lg text-slate">Pagina nu există sau a fost mutată.</p>
        <Link href="/" className="mt-7 inline-flex rounded-xl bg-petrol px-6 py-3.5 font-semibold text-white hover:bg-petrol-d">Înapoi la pagina principală</Link>
      </div>
    </section>
  );
}
