// Transformă fotografiile originale (JPG de pe Unsplash) în WebP responsive: public/images/<cheie>-{640,1024,1600}.webp
// Utilizare: node scripts/optimize-images.mjs <dir-surse> ; maparea cheie -> fișier e mai jos.
import sharp from "sharp"; import fs from "fs"; import path from "path";
const src = process.argv[2];
const map = {
  hero: "raw/casa1.jpg", pvc: "raw/dormitor.jpg", aluminiu: "raw2/casa3.jpg", usi: "raw/usa2.jpg",
  glisante: "raw/glisanta2.jpg", cortina: "raw/fatada.jpg", rulouri: "raw2/rulou1.jpg", pervaz: "raw2/pervaz3.jpg",
  casa4: "raw2/casa4.jpg", casa5: "raw2/casa5.jpg", casa6: "raw2/casa6.jpg", patio: "raw/patio.jpg",
  planta: "raw/planta.jpg", hol: "raw/fotoliu.jpg", fatadaAlba: "raw2/alb2.jpg", ferestreRosii: "raw2/alb3.jpg",
  usaAluminiu: "raw/usaal.jpg", rulou2: "raw2/rulou2.jpg", pervaz2: "raw2/pervaz1.jpg", vitraliu: "raw2/negru3.jpg",
  inainte: "raw2/vechi3.jpg", dupa: "raw2/alb1.jpg",
};
const out = "public/images"; fs.mkdirSync(out, { recursive: true });
const dims = {};
for (const [k, f] of Object.entries(map)) {
  let img = sharp(path.join(src, f)).rotate();
  if (k === "inainte" || k === "dupa") img = img.resize(2000, 1333, { fit: "cover" });
  const buf = await img.toBuffer();
  const meta = await sharp(buf).metadata();
  for (const w of [640, 1024, 1600]) {
    await sharp(buf).resize(w).webp({ quality: w > 1024 ? 72 : 76, effort: 6 }).toFile(`${out}/${k}-${w}.webp`);
  }
  dims[k] = [1600, Math.round(1600 * meta.height / meta.width)];
}
await sharp(path.join(src, map.hero)).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true }).toFile("public/og.jpg");
console.log(JSON.stringify(dims));
