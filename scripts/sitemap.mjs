import fs from "node:fs";
import path from "node:path";

const dist = ".output/public";
const base = "https://cmmdr.studio";

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });

const urls = walk(dist)
  .map((file) => {
    const route = file
      .slice(dist.length)
      .replace(/\/index\.html$/, "")
      .replace(/\.html$/, "");
    return base + (route || "/");
  })
  .filter((url) => !/\/(200|404)$/.test(url));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(dist, "sitemap.xml"), xml);
console.log(`sitemap.xml: ${urls.length} urls`);
