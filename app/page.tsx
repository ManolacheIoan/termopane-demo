import { preload } from "react-dom";
import { srcSet, img } from "@/lib";
import { Beneficii, Contact, CumLucram, Garantie, Hero, Intrebari, Lucrari, Oferta, Produse, Recenzii, Tehnic, Zona } from "@/components/Sections";

export default function Home() {
  preload(img("hero", 1024), { as: "image", imageSrcSet: srcSet("hero"), imageSizes: "(min-width: 1024px) 48vw, 100vw", fetchPriority: "high" });
  return (
    <>
      <Hero />
      <Tehnic />
      <Produse />
      <Beneficii />
      <Oferta />
      <CumLucram />
      <Lucrari />
      <Zona />
      <Garantie />
      <Intrebari />
      <Recenzii />
      <Contact />
    </>
  );
}
