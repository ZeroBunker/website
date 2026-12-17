// Turns the Vite build into finished static pages:
//   dist/index.html (ro), dist/<lang>/index.html (the other 29 languages), dist/termeni/, dist/en/terms/,
//   dist/confidentialitate/, dist/en/privacy/, dist/404.html, dist/sitemap.xml, dist/robots.txt.
// The provider list and platform settings are read from the live API at build time (same
// VITE_API_BASE as the browser) so the HTML carries real providers and prices. If the list cannot
// be read, no providers are invented: the page renders its neutral "shown in the app" state.
// The home page refreshes the list from the API in the browser.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const ssr = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const { LANG_INFO, loadAllContent, PAGES, pageLangs, routeOf, headTags, absoluteUrl, site, FALLBACK_MARKET, PLATFORM_URL, PROVIDERS_URL, normalizePlatform, normalizeProviders, render } =
  ssr;

// Every language is its own chunk: load them all before rendering.
await loadAllContent();

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000), headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function buildTimeMarket() {
  let platform = FALLBACK_MARKET.platform; // null: limits are left out, never guessed
  try {
    platform = normalizePlatform(await getJson(PLATFORM_URL));
    if (!platform) console.warn(`[prerender] ${PLATFORM_URL} answered without the expected fields; platform limits left out`);
  } catch (err) {
    console.warn(`[prerender] ${PLATFORM_URL} unreachable (${err.message ?? err}); platform limits left out`);
  }
  try {
    const providers = normalizeProviders(await getJson(PROVIDERS_URL));
    console.log(`[prerender] ${providers.length} providers from ${PROVIDERS_URL}${providers.length === 0 ? " (empty directory state)" : ""}`);
    return { platform, providers, source: "api" };
  } catch (err) {
    console.warn(`[prerender] ${PROVIDERS_URL} unreachable (${err.message ?? err}); neutral state, no providers`);
    return { platform, providers: null, source: "fallback" };
  }
}

// JSON inside <script>: escape "<" so no "</script>" can close the tag early.
const safeJson = (v) => JSON.stringify(v).replace(/</g, "\\u003c");

const template = await readFile(join(dist, "index.html"), "utf8");

// Each language's copy is its own chunk (src/i18n/<lang>.ts): preload the page's one with the HTML.
const manifestPath = join(dist, ".vite", "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
await rm(join(dist, ".vite"), { recursive: true, force: true });
const langChunk = (lang) => manifest[`src/i18n/${lang}.ts`]?.file ?? null;
const market = await buildTimeMarket();
const year = new Date().getFullYear();

function renderPage(lang, page) {
  // Only the home page needs the provider list; legal pages carry the platform settings only.
  const m = page === "home" ? market : { ...market, providers: null };
  const html = render(lang, page, m, year);
  const boot = `<script id="zb-boot" type="application/json">${safeJson({ lang, page, market: m, year })}</script>`;
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${LANG_INFO[lang].tag}" dir="${LANG_INFO[lang].dir}"`)
    .replace(
      "<!--app-head-->",
      headTags(lang, page) + (langChunk(lang) ? `\n    <link rel="modulepreload" crossorigin href="/${langChunk(lang)}" />` : ""),
    )
    .replace("<!--app-html-->", html)
    .replace("</body>", `  ${boot}\n  </body>`);
}

// Home in every language; legal pages only in the languages they exist in (RO, EN).
for (const page of PAGES) {
  for (const lang of pageLangs(page)) {
    const route = routeOf(page, lang);
    const out = join(dist, route, "index.html");
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, renderPage(lang, page));
    console.log(`[prerender] ${route} -> ${out.slice(root.length + 1)}`);
  }
}

// Static hosts serve 404.html for unknown paths: give it the Romanian page, marked noindex.
await writeFile(
  join(dist, "404.html"),
  renderPage("ro", "home").replace("<head>", '<head>\n    <meta name="robots" content="noindex" />'),
);

const today = new Date().toISOString().slice(0, 10);
const alternates = (page) =>
  [
    ...pageLangs(page).map((l) => `    <xhtml:link rel="alternate" hreflang="${LANG_INFO[l].tag}" href="${absoluteUrl(routeOf(page, l))}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(routeOf(page, "ro"))}" />`,
  ].join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.flatMap((page) =>
  pageLangs(page).map(
    (l) => `  <url>
    <loc>${absoluteUrl(routeOf(page, l))}</loc>
    <lastmod>${today}</lastmod>
${alternates(page)}
  </url>`,
  ),
).join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), sitemap);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`[prerender] done (${market.source} provider list, site URL ${site.siteUrl})`);
