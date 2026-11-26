import sharp from "sharp"; import fs from "fs"; import path from "path";
const dir = process.argv[2], out = process.argv[3];
const files = fs.readdirSync(dir).filter(f=>f.endsWith(".jpg")).sort();
const W=300,H=300,cols=6; const rows=Math.ceil(files.length/cols);
const comps = await Promise.all(files.map(async (f,i)=>{
  const img = await sharp(path.join(dir,f)).resize(W,H-30,{fit:"contain",background:"#fff"}).toBuffer();
  const svg = Buffer.from(`<svg width="${W}" height="30"><text x="5" y="20" font-size="18" font-family="Arial">${f}</text></svg>`);
  return [{input:img,left:(i%cols)*W,top:Math.floor(i/cols)*H},{input:svg,left:(i%cols)*W,top:Math.floor(i/cols)*H+H-30}];
}));
await sharp({create:{width:W*cols,height:H*rows,channels:3,background:"#fff"}}).composite(comps.flat()).jpeg().toFile(out);
