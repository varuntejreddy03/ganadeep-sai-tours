// Generates public/sitemap.xml from the static routes and the slugs in
// app/data/services.ts and app/data/packages.ts.
//
// The data files are TypeScript, so they are NOT imported here — Node cannot
// import them reliably in every setup. Slugs and siteUrl are extracted by
// regex instead. Run with: node scripts/generate-sitemap.mjs
// (also wired as `npm run sitemap` and as the `prebuild` script).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const appData = join(root, "app", "data");

function extractSlugs(file) {
  const text = readFileSync(join(appData, file), "utf8");
  const slugs = [...text.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  const unique = [...new Set(slugs)];
  if (unique.length !== slugs.length) {
    throw new Error(`Duplicate slugs found in ${file}: ${slugs.join(", ")}`);
  }
  return unique;
}

function extractSiteUrl() {
  const text = readFileSync(join(appData, "site.ts"), "utf8");
  const match = text.match(/siteUrl:\s*"([^"]+)"/);
  if (!match) throw new Error("siteUrl not found in app/data/site.ts");
  return match[1].replace(/\/$/, "");
}

const siteUrl = extractSiteUrl();
const serviceSlugs = extractSlugs("services.ts");
const packageSlugs = extractSlugs("packages.ts");

const staticRoutes = [
  "/",
  "/services",
  "/fleet",
  "/packages",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/cancellation-policy",
];

const routes = [
  ...staticRoutes,
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  ...packageSlugs.map((slug) => `/packages/${slug}`),
];

const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map(
    (route) =>
      `  <url>\n    <loc>${siteUrl}${route}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

mkdirSync(join(root, "public"), { recursive: true });
writeFileSync(join(root, "public", "sitemap.xml"), xml, "utf8");
console.log(
  `Wrote public/sitemap.xml with ${routes.length} URLs (${staticRoutes.length} static, ${serviceSlugs.length} services, ${packageSlugs.length} packages) for ${siteUrl}`,
);
