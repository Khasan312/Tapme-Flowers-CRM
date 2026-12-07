import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Plugin } from "vite";
import { legalLinks } from "./src/marketing/content";
import { legalDocuments } from "./src/marketing/legal";

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/**
 * Meta's crawlers read the legal pages without running JavaScript, so the build
 * writes each document as <path>.html. In a browser React replaces this markup.
 */
export function staticLegalPages(): Plugin {
  let base = "/";
  return {
    name: "static-legal-pages",
    apply: "build",
    configResolved(config) {
      base = config.base;
    },
    writeBundle({ dir }) {
      if (!dir) throw new Error("Static legal pages need an output directory");
      const template = readFileSync(join(dir, "index.html"), "utf8");
      const replace = (html: string, from: string | RegExp, to: string) => {
        const result = html.replace(from, () => to);
        if (result === html) throw new Error(`index.html has no ${from}`);
        return result;
      };

      for (const [path, document] of Object.entries(legalDocuments)) {
        const title = escape(`${document.title} · Tapme Flowers`);
        const sections = document.sections
          .map(
            ({ title, paragraphs }, i) =>
              `<section id="section-${i + 1}"><h2>${escape(title)}</h2>${paragraphs
                .map((text) => `<p>${escape(text)}</p>`)
                .join("")}</section>`,
          )
          .join("");
        const links = legalLinks
          .filter((link) => link.path !== path)
          .map((link) => `<a href="${base}${link.path}">${link.label}</a>`)
          .join(" ");

        let html = template;
        if (document.lang)
          html = replace(
            html,
            '<html lang="ru">',
            `<html lang="${document.lang}">`,
          );
        html = replace(
          html,
          /<title>.*?<\/title>/,
          `<title>${title}</title><meta property="og:title" content="${title}" />`,
        );
        html = replace(
          html,
          /(?<=<meta\s+name="description"\s+content=")[^"]*/,
          `${title}. ${escape(document.notice)}`,
        );
        if (document.draft)
          html = replace(
            html,
            "</head>",
            '<meta name="robots" content="noindex" /></head>',
          );
        html = replace(
          html,
          '<div id="root"></div>',
          `<div id="root"><div class="mk"><main><article class="mk-wrap mk-section mk-article"><h1>${escape(document.title)}</h1><p class="mk-legal-notice">${escape(document.notice)}</p>${sections}<nav class="mk-related">${links}</nav></article></main></div></div>`,
        );

        const file = join(dir, `${path}.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
    },
  };
}
