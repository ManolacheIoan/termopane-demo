// Taie o captură full-page în felii (pentru revizie). Utilizare: node scripts/slice.mjs <png> <înălțime-felie> [scară]
import sharp from "sharp";
const [f, hs, sc = "1"] = process.argv.slice(2);
const m = await sharp(f).metadata(); const H = +hs;
for (let i = 0, y = 0; y < m.height; i++, y += H) {
  await sharp(f).extract({ left: 0, top: y, width: m.width, height: Math.min(H, m.height - y) }).resize(Math.round(m.width * +sc)).png().toFile(f.replace(".png", `.s${i}.png`));
}
console.log(m.width, m.height);
