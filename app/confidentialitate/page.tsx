import type { Metadata } from "next";
import { legal, site } from "@/content/site";
import { og } from "@/lib";
import { Legal } from "@/components/Legal";
import { T } from "@/components/T";

const d = "Cum prelucrează ClarView Termopane (firmă fictivă) datele trimise prin formularul de ofertă. Text exemplu, de verificat.";
export const metadata: Metadata = { title: "Politica de confidențialitate", description: d, alternates: { canonical: "confidentialitate/" }, openGraph: og("Politica de confidențialitate | ClarView Termopane", d, "confidentialitate/") };

export default function Page() {
  return (
    <Legal titlu="Politica de confidențialitate">
      <p>Operatorul datelor este <strong>{legal.firma}</strong>, cu sediul în {site.adresa.strada}, {site.adresa.localitate}, CUI <T>{legal.cui}</T>, Nr. Reg. Com. <T>{legal.regCom}</T>.</p>
      <h2>Ce date colectăm</h2>
      <ul><li>Nume, telefon și, opțional, email și localitate, completate de tine în configurator.</li><li>Detaliile cererii: produs, dimensiuni aproximative, culori și opțiuni.</li></ul>
      <h2>De ce le folosim</h2>
      <p>Doar pentru a-ți răspunde la cerere, a programa măsurătorile și a-ți trimite oferta (temei: demersuri la cererea ta, înainte de încheierea unui contract, art. 6 alin. 1 lit. b GDPR).</p>
      <h2>Cui le transmitem</h2>
      <p>Formularul folosește serviciul Formspree pentru a ne livra mesajul pe email. Dacă alegi WhatsApp, mesajul este trimis prin aplicația WhatsApp, conform politicii acesteia. Nu vindem și nu închiriem datele.</p>
      <h2>Cât timp le păstrăm</h2>
      <p>Cererile fără contract le ștergem după <T>[exemplu]</T> luni. Datele din contracte și facturi se păstrează cât cere legea.</p>
      <h2>Drepturile tale</h2>
      <p>Ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate și opoziție. Ne poți scrie la {site.email}. Ai și dreptul de a depune plângere la ANSPDCP (dataprotection.ro).</p>
    </Legal>
  );
}
