#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE_URL = "https://a1.deutsch.abramboutros.com";
const TODAY = "2026-12-08";
const BEACON_TOKEN = "912b31367ff24c48b5bf4c47dd62218f";

global.window = {};
for (const file of [
  "data-ch2-4.js",
  "data-ch5-6.js",
  "data-ch7-8.js",
  "data-ch9.js",
  "data-ch10-11.js",
]) {
  require(path.join(ROOT, file));
}

const chapters = (window.A1_CHAPTERS || []).sort((a, b) => a.id - b.id);

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripTags(html) {
  return String(html ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function renderChapterPage(ch, idx) {
  const prev = chapters[idx - 1] || null;
  const next = chapters[idx + 1] || null;
  const url = `${SITE_URL}/kapitel-${ch.id}/`;
  const title = `Kapitel ${ch.id}: ${ch.title} — German A1 Study Hub`;
  const desc = `Free German A1 Kapitel ${ch.id} (${ch.title}): ${ch.nouns.length} nouns with articles & cases, ${ch.verbs.length} conjugated verbs, ${ch.expressions.length} expressions, and ${ch.grammar.length} grammar guides. ${ch.subtitle}.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        "@id": `${url}#resource`,
        name: `German A1 Kapitel ${ch.id}: ${ch.title}`,
        description: desc,
        url,
        inLanguage: ["de", "en"],
        educationalLevel: "CEFR A1",
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE_URL}/#course` },
        author: {
          "@type": "Person",
          name: "Abram Boutros",
          url: "https://abramboutros.com/",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "German A1 Study Hub",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `Kapitel ${ch.id}: ${ch.title}`,
            item: url,
          },
        ],
      },
    ],
  };

  const nounRows = (ch.nouns || [])
    .map(
      (n) =>
        `<tr><td><strong>${esc(n.art)} ${esc(n.sg)}</strong></td><td>${esc(n.pl)}</td><td>${esc(n.akk)}</td><td>${esc(n.dat)}</td><td>${esc(n.en)}</td></tr>`
    )
    .join("\n          ");

  const verbRows = (ch.verbs || [])
    .map(
      (v) =>
        `<tr><td><strong>${esc(v.inf)}</strong></td><td>${esc(v.ich)} / ${esc(v.du)} / ${esc(v.er)}</td><td>${esc(v.prt || "—")}</td><td>${esc(v.type || "")} ${esc(v.caseGov || "")}</td><td>${esc(v.en)}</td></tr>`
    )
    .join("\n          ");

  const exprRows = (ch.expressions || [])
    .map(
      (e) =>
        `<tr><td><strong>${esc(e.de)}</strong></td><td>${esc(e.en)}</td><td>${esc(e.note || "")}</td></tr>`
    )
    .join("\n          ");

  const grammarSections = (ch.grammar || [])
    .map(
      (g) => `
      <article class="seo-card">
        <h3>${esc(g.title)}</h3>
        ${g.explanation ? `<p>${esc(stripTags(g.explanation))}</p>` : ""}
        ${g.tip ? `<p class="seo-tip"><strong>Tip:</strong> ${esc(stripTags(g.tip))}</p>` : ""}
      </article>`
    )
    .join("\n");

  const chapterNav = chapters
    .map(
      (c) =>
        `<a href="../kapitel-${c.id}/" class="seo-chip${c.id === ch.id ? " active" : ""}">K${c.id}</a>`
    )
    .join(" ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc.slice(0, 160))}" />
  <meta name="author" content="Abram Boutros" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="German A1 Master Study Hub" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc.slice(0, 200))}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:image" content="${SITE_URL}/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc.slice(0, 200))}" />
  <meta name="twitter:image" content="${SITE_URL}/og-image.png" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css?v=k10" />
  <style>
    body { overflow: auto; }
    .seo-wrap { max-width: 1020px; margin: 0 auto; padding: 32px 20px 72px; }
    .seo-crumb { font-size: 13px; color: var(--text-soft); margin-bottom: 16px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .seo-crumb a { color: var(--accent, #2563eb); text-decoration: none; }
    .seo-hero { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 28px; margin-bottom: 24px; }
    .seo-hero h1 { font-family: "Instrument Serif", Georgia, serif; font-size: clamp(28px, 4vw, 42px); line-height: 1.15; margin: 0 0 10px; }
    .seo-hero p { color: var(--text-soft); margin: 0 0 18px; line-height: 1.6; }
    .seo-cta-row { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
    .seo-cta { display: inline-flex; align-items: center; gap: 8px; padding: 11px 18px; border-radius: 10px; background: #111827; color: #fff; font-weight: 600; font-size: 14px; text-decoration: none; }
    .seo-cta-sec { display: inline-flex; align-items: center; gap: 6px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border); color: var(--text); font-weight: 600; font-size: 13px; text-decoration: none; }
    .seo-chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 18px 0 28px; }
    .seo-chip { padding: 6px 11px; border-radius: 999px; border: 1px solid var(--border); font-size: 12px; font-weight: 600; text-decoration: none; color: var(--text); background: var(--surface); }
    .seo-chip.active { background: #111827; color: #fff; border-color: #111827; }
    .seo-section { margin-bottom: 34px; }
    .seo-section h2 { font-size: 20px; margin: 0 0 12px; }
    .seo-table-wrap { overflow-x: auto; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; }
    table.seo-table { width: 100%; border-collapse: collapse; font-size: 14px; }
    table.seo-table th, table.seo-table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--border); vertical-align: top; }
    table.seo-table th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-soft); }
    .seo-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px 18px; margin-bottom: 12px; }
    .seo-card h3 { margin: 0 0 8px; font-size: 16px; }
    .seo-card p { margin: 0 0 8px; line-height: 1.6; color: var(--text-soft); font-size: 14px; }
    .seo-tip { color: var(--text) !important; }
    .seo-footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 13px; color: var(--text-soft); }
    .seo-footer a { color: inherit; }
  </style>
</head>
<body>
  <main class="seo-wrap">
    <nav class="seo-crumb" aria-label="Breadcrumb">
      <a href="../">German A1 Study Hub</a>
      <span>/</span>
      <span>Kapitel ${ch.id}</span>
    </nav>

    <header class="seo-hero">
      <h1>Kapitel ${ch.id}: ${esc(ch.title)}</h1>
      <p>${esc(ch.subtitle)} — ${ch.nouns.length} nouns, ${ch.verbs.length} verbs, ${ch.expressions.length} expressions, and ${ch.grammar.length} grammar guides.</p>
      <div class="seo-cta-row">
        <a class="seo-cta" href="../?chapter=${ch.id}">Open Interactive Kapitel ${ch.id} (Audio &amp; Practice) →</a>
        <a class="seo-cta-sec" href="../">All Chapters &amp; Exam Center</a>
      </div>
    </header>

    <nav class="seo-chips" aria-label="All German A1 Chapters">
      ${chapterNav}
    </nav>

    <section class="seo-section">
      <h2>Grammar Guides (${ch.grammar.length})</h2>
      ${grammarSections}
    </section>

    <section class="seo-section">
      <h2>Nouns &amp; Articles (${ch.nouns.length})</h2>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead>
            <tr><th>Nominativ</th><th>Plural</th><th>Akkusativ</th><th>Dativ</th><th>English</th></tr>
          </thead>
          <tbody>
          ${nounRows}
          </tbody>
        </table>
      </div>
    </section>

    <section class="seo-section">
      <h2>Verbs &amp; Conjugations (${ch.verbs.length})</h2>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead>
            <tr><th>Infinitiv</th><th>ich / du / er·sie·es</th><th>Präteritum</th><th>Type</th><th>English</th></tr>
          </thead>
          <tbody>
          ${verbRows}
          </tbody>
        </table>
      </div>
    </section>

    <section class="seo-section">
      <h2>Key Expressions (${ch.expressions.length})</h2>
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead>
            <tr><th>Deutsch</th><th>English</th><th>Note</th></tr>
          </thead>
          <tbody>
          ${exprRows}
          </tbody>
        </table>
      </div>
    </section>

    <footer class="seo-footer">
      <div>
        ${prev ? `<a href="../kapitel-${prev.id}/">← Kapitel ${prev.id}: ${esc(prev.title)}</a>` : `<a href="../">← Study Hub Home</a>`}
        ${next ? ` · <a href="../kapitel-${next.id}/">Kapitel ${next.id}: ${esc(next.title)} →</a>` : ""}
      </div>
      <div>
        Built by <a href="https://abramboutros.com/">Abram Boutros</a>
      </div>
    </footer>
  </main>
  <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${BEACON_TOKEN}"}'></script>
</body>
</html>
`;
}

for (let i = 0; i < chapters.length; i++) {
  const ch = chapters[i];
  const outDir = path.join(ROOT, `kapitel-${ch.id}`);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), renderChapterPage(ch, i), "utf8");
}

const sitemapUrls = [
  `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  ...chapters.map(
    (c) =>
      `  <url>\n    <loc>${SITE_URL}/kapitel-${c.id}/</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>`
  ),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
console.log(`Generated ${chapters.length} static chapter SEO pages and updated sitemap.xml (${chapters.length + 1} URLs).`);
