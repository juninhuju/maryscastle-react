import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { createServer } from "vite";

const projectDirectory = dirname(dirname(fileURLToPath(import.meta.url)));
const outputDirectory = join(projectDirectory, "dist");
const publicDirectory = join(projectDirectory, "public");
const rootTemplate = await readFile(join(outputDirectory, "index.html"), "utf8");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function upsertMeta(html, attribute, value, content) {
  const tagPattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}="${escapeRegExp(value)}")[^>]*>`,
    "i",
  );
  const escapedContent = escapeHtml(content);

  if (tagPattern.test(html)) {
    return html.replace(tagPattern, (tag) =>
      /\bcontent="/i.test(tag)
        ? tag.replace(/\bcontent="[^"]*"/i, `content="${escapedContent}"`)
        : tag.replace(/\s*\/?>$/, ` content="${escapedContent}" />`),
    );
  }

  return html.replace(
    "</head>",
    `  <meta ${attribute}="${escapeHtml(value)}" content="${escapedContent}" />\n  </head>`,
  );
}

function setCanonical(html, url) {
  const tagPattern = /<link\b(?=[^>]*\brel="canonical")[^>]*>/i;
  const escapedUrl = escapeHtml(url);

  if (tagPattern.test(html)) {
    return html.replace(tagPattern, (tag) =>
      tag.replace(/\bhref="[^"]*"/i, `href="${escapedUrl}"`),
    );
  }

  return html.replace(
    "</head>",
    `  <link rel="canonical" href="${escapedUrl}" />\n  </head>`,
  );
}

function applyMetadata(html, metadata) {
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(metadata.title)}</title>`,
  );

  for (const [attribute, value, content] of [
    ["name", "description", metadata.description],
    [
      "name",
      "robots",
      metadata.noIndex ? "noindex, nofollow" : "index, follow",
    ],
    ["property", "og:title", metadata.title],
    ["property", "og:description", metadata.description],
    ["property", "og:type", "website"],
    ["property", "og:url", metadata.canonicalUrl],
    ["property", "og:image", metadata.imageUrl],
    ["property", "og:image:secure_url", metadata.imageUrl],
    ["property", "og:image:alt", metadata.imageTitle || metadata.title],
    ["property", "og:image:width", String(metadata.imageWidth)],
    ["property", "og:image:height", String(metadata.imageHeight)],
    ["property", "og:locale", "pt_BR"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", metadata.title],
    ["name", "twitter:description", metadata.description],
    ["name", "twitter:image", metadata.imageUrl],
    ["name", "twitter:image:alt", metadata.imageTitle || metadata.title],
  ]) {
    html = upsertMeta(html, attribute, value, content);
  }

  html = setCanonical(html, metadata.canonicalUrl);
  html = html.replace(
    /<script\b(?=[^>]*data-seo="structured-data")[^>]*>[\s\S]*?<\/script>/gi,
    "",
  );
  const structuredData = JSON.stringify(metadata.structuredData).replace(
    /</g,
    "\\u003c",
  );

  return html.replace(
    "</head>",
    `  <script type="application/ld+json" data-seo="structured-data">${structuredData}</script>\n  </head>`,
  );
}

function buildSitemapXml(routes, getSeoMetadata, bookTrailerVideo) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = routes.map((route) => {
    const metadata = getSeoMetadata(route);
    const imageBlock = metadata.sitemapImages
      .map(
        (image) => `
    <image:image>
      <image:loc>${escapeHtml(image.url)}</image:loc>
      <image:title>${escapeHtml(image.title)}</image:title>
      <image:caption>${escapeHtml(image.caption)}</image:caption>
    </image:image>`,
      )
      .join("");
    const videoTags = (bookTrailerVideo?.tags || [])
      .map((tag) => `      <video:tag>${escapeHtml(tag)}</video:tag>`)
      .join("\n");
    const videoBlock =
      metadata.canonicalPath === "/" && bookTrailerVideo
        ? `
    <video:video>
      <video:thumbnail_loc>${escapeHtml(bookTrailerVideo.thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${escapeHtml(bookTrailerVideo.name)}</video:title>
      <video:description>${escapeHtml(bookTrailerVideo.description)}</video:description>
      <video:content_loc>${escapeHtml(bookTrailerVideo.contentUrl)}</video:content_loc>
      <video:duration>${bookTrailerVideo.durationSeconds}</video:duration>
      <video:publication_date>${escapeHtml(bookTrailerVideo.uploadDate)}</video:publication_date>
      <video:category>${escapeHtml(bookTrailerVideo.category)}</video:category>
${videoTags}
      <video:uploader info="${escapeHtml(bookTrailerVideo.uploaderUrl)}">${escapeHtml(bookTrailerVideo.uploader)}</video:uploader>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`
        : "";

    return `  <url>
    <loc>${escapeHtml(metadata.canonicalUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${metadata.changefreq || "monthly"}</changefreq>
    <priority>${metadata.priority || "0.8"}</priority>${imageBlock}${videoBlock}
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.join("\n")}
</urlset>
`;
}

const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const [
    { AppContent },
    { bookTrailerVideo, getSeoMetadata, prerenderPaths },
  ] = await Promise.all([
    vite.ssrLoadModule("/src/App.jsx"),
    vite.ssrLoadModule("/src/data/seo.js"),
  ]);

  for (const route of prerenderPaths) {
    const metadata = getSeoMetadata(route);
    const appHtml = renderToString(
      createElement(
        StaticRouter,
        { location: metadata.canonicalPath },
        createElement(AppContent),
      ),
    );
    const routeHtml = applyMetadata(rootTemplate, metadata).replace(
      '<div id="root"></div>',
      `<div id="root" data-prerender-path="${escapeHtml(metadata.canonicalPath)}">${appHtml}</div>`,
    );

    if (routeHtml === rootTemplate) {
      throw new Error(
        `Não foi possível gerar o HTML pré-renderizado de ${route}.`,
      );
    }

    const relativeSegment = metadata.canonicalPath.replace(/^\/+|\/+$/g, "");
    const routeDirectory = relativeSegment
      ? join(outputDirectory, relativeSegment)
      : outputDirectory;
    await mkdir(routeDirectory, { recursive: true });
    await writeFile(join(routeDirectory, "index.html"), routeHtml);
  }

  const sitemapXml = buildSitemapXml(
    prerenderPaths,
    getSeoMetadata,
    bookTrailerVideo,
  );
  await Promise.all([
    writeFile(join(outputDirectory, "sitemap.xml"), sitemapXml),
    writeFile(join(publicDirectory, "sitemap.xml"), sitemapXml),
  ]);

  console.log(
    `HTML pré-renderizado para ${prerenderPaths.length} rotas e sitemap.xml atualizado.`,
  );
} finally {
  await vite.close();
}
