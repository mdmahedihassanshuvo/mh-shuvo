import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
const output = resolve("dist");
const base = process.env.PAGES_BASE_PATH || "/";
writeFileSync(resolve(output, ".nojekyll"), "");
writeFileSync(resolve(output, "CNAME"), "shuvocse.pro.bd\n");
// Redirect older clean URLs to the hash routes supported by static hosting.
writeFileSync(
  resolve(output, "404.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>MH Shuvo — Portfolio</title><script>const base=${JSON.stringify(base)};const path=location.pathname.startsWith(base)?location.pathname.slice(base.length):location.pathname.slice(1);location.replace(base+'#/'+path+location.search);</script></head><body><a href="${base}">Open MH Shuvo's portfolio</a></body></html>`,
);
console.log("Prepared GitHub Pages routes and custom domain.");
