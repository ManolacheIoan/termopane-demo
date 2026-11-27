// Server static minimal pentru out/ (QA local). Utilizare: node scripts/serve.mjs [port] [basePath]
import http from "http"; import fs from "fs"; import path from "path"; import zlib from "zlib";
const port = +(process.argv[2] ?? 4173), base = process.argv[3] ?? "";
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".json": "application/json" };
http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split("?")[0]);
  if (base && u.startsWith(base)) u = u.slice(base.length) || "/";
  let f = path.join("out", u);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404, { "content-type": types[".html"] }); return res.end(fs.readFileSync("out/404.html")); }
  const ext = path.extname(f), gz = [".html", ".css", ".js", ".svg", ".xml", ".txt", ".json"].includes(ext) && /gzip/.test(req.headers["accept-encoding"] ?? "");
  res.writeHead(200, { "content-type": types[ext] ?? "application/octet-stream", "cache-control": "max-age=3600", ...(gz ? { "content-encoding": "gzip" } : {}) });
  (gz ? fs.createReadStream(f).pipe(zlib.createGzip()) : fs.createReadStream(f)).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}${base}/`));
