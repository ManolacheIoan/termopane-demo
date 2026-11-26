import type { Metadata } from "next";
import { site } from "@/content/site";
import { og } from "@/lib";
import { Legal } from "@/components/Legal";

const d = "Ce cookie-uri folosește site-ul demonstrativ ClarView Termopane. Text exemplu, de verificat.";
export const metadata: Metadata = { title: "Politica de cookies", description: d, alternates: { canonical: "cookies/" }, openGraph: og("Politica de cookies | ClarView Termopane", d, "cookies/") };

export default function Page() {
  return (
    <Legal titlu="Politica de cookies">
      <p>Site-ul nu folosește cookie-uri proprii de analiză sau de publicitate și nu afișează bannere de consimțământ, pentru că nu are nevoie de ele.</p>
      <h2>Harta Google</h2>
      <p>Harta din secțiunea Contact se încarcă doar dacă apeși pe „Afișează harta Google”. Abia atunci Google poate seta cookie-uri, conform politicii sale de confidențialitate.</p>
      <h2>Linkuri externe</h2>
      <p>Linkurile spre Google Maps, Google Recenzii și WhatsApp duc pe site-uri care au propriile reguli de cookies.</p>
      <h2>Întrebări</h2>
      <p>Ne poți scrie la {site.email}.</p>
    </Legal>
  );
}
