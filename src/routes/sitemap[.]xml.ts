import { createFileRoute } from "@tanstack/react-router";

const tours = [
  { slug: "giza", enLastmod: "2026-12-18", trLastmod: "2026-12-18" },
  { slug: "old-cairo", enLastmod: "2026-12-18", trLastmod: "2026-12-18" },
  { slug: "alexandria", enLastmod: "2026-12-18", trLastmod: "2026-12-18" }
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const homeEn = `${origin}/`;
        const homeTr = `${origin}/tr`;
        const urls = [
          `  <url><loc>${homeEn}</loc><lastmod>2026-12-17</lastmod><changefreq>weekly</changefreq><priority>1.0</priority><xhtml:link rel="alternate" hreflang="en" href="${homeEn}"/><xhtml:link rel="alternate" hreflang="tr" href="${homeTr}"/><xhtml:link rel="alternate" hreflang="x-default" href="${homeEn}"/></url>`,
          `  <url><loc>${homeTr}</loc><lastmod>2026-12-18</lastmod><changefreq>weekly</changefreq><priority>0.9</priority><xhtml:link rel="alternate" hreflang="en" href="${homeEn}"/><xhtml:link rel="alternate" hreflang="tr" href="${homeTr}"/><xhtml:link rel="alternate" hreflang="x-default" href="${homeEn}"/></url>`,
          ...tours.flatMap(({ slug, enLastmod, trLastmod }) => {
            const en = `${origin}/journeys/${slug}`;
            const tr = `${origin}/tr/turlar/${slug}`;
            return [
              `  <url><loc>${en}</loc><lastmod>${enLastmod}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="tr" href="${tr}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/></url>`,
              `  <url><loc>${tr}</loc><lastmod>${trLastmod}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="tr" href="${tr}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/></url>`
            ];
          })
        ];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...urls,
          '</urlset>'
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
    }
  }
});
