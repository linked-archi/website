import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const home = "https://linked.archi/";
const laGram = "https://app.linked.archi/la-gram/?model=";
const newTab = [laGram, "https://linked-archi.github.io/rdf2docs/", "https://meta.linked.archi/"];

// Returns the address of a page or file as the guides see it. On the site all guides stand side by side
// in learn/, so a link to another guide needs only its name.
function siteHref(href) {
  if (/^(?:[a-z]+:|\/|#)/i.test(href)) return href;
  const [file, anchor = ""] = href.split(/(?=#)/);
  if (file.endsWith(".md")) return path.posix.basename(file, ".md") + ".html" + anchor;
  return file.replace(/^\.\.\//, "") + anchor;
}

// Browsers reuse a style sheet or script for a while without asking the server. The version in the address
// changes with the content, so that a new page never appears with an old style sheet.
function withVersions(html, folder) {
  return html.replace(/(<(?:link rel="stylesheet" href|script defer src)=")([^":?]+)"/g, (_, tag, name) => {
    const hash = createHash("sha256").update(readFileSync(path.join(folder, name))).digest("hex");
    return tag + name + "?v=" + hash.slice(0, 8) + '"';
  });
}

// Adds the page's address for search engines, and what a link preview shows.
function headTags(html, address) {
  const title = html.match(/<title>(.*?)<\/title>/)[1].replace(/ · Linked\.Archi$/, "").replaceAll('"', "&quot;");
  const description = html.match(/<meta name="description" content="([^"]*)">/)[1];
  const type = address === home + "learn/" ? "website" : "article";
  return html.replace("</head>", `  <link rel="canonical" href="${address}">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Linked.Archi">
  <meta property="og:url" content="${address}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${home}learn/assets/card.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Enterprise architecture guides. The Learning Centre of Linked.Archi.">
  <meta name="twitter:card" content="summary_large_image">
</head>`);
}

export default function (config) {
  config.addGlobalData("layout", "page.njk");
  config.addGlobalData("permalink", () => data => "learn/" + (data.page.fileSlug || "index") + ".html");

  config.addCollection("guides", collection => {
    const guides = collection.getFilteredByGlob("learn/guides/*.md");
    for (const { inputPath, data } of guides) {
      const missing = ["title", "summary", "teaser", "action", "next", "deeper"].filter(key => !data[key]);
      if (missing.length) throw new Error(inputPath + " needs " + missing.join(", ") + ".");
    }
    return guides;
  });
  config.addFilter("bySlug", (guides, slug) => {
    const guide = guides.find(g => g.fileSlug === slug);
    if (!guide) throw new Error("There is no guide called " + slug + ".");
    return guide;
  });
  config.addFilter("category", (topics, slug) => {
    const topic = topics.find(t => t.items.includes(slug));
    if (!topic) throw new Error("No topic in _data/topics.json lists the guide " + slug + ".");
    return topic;
  });
  config.addFilter("pick", (links, keys, group) => keys.map(key => {
    if (!links[key]) throw new Error("No link called " + key + " in _data/references.json.");
    return links[key];
  }).filter(link => link.group === group));
  config.addFilter("splitExample", html => html.split("<!-- results -->"));
  config.addFilter("outline", html => Array.from(
    html.matchAll(/<h2 id="(part-\d+)">([^<]+)<\/h2>/g),
    ([, id, text]) => ({ id, text })
  ));
  config.addFilter("shortTitle", title =>
    title.replace(/^How to (.)/, (_, first) => first.toUpperCase())
  );

  // Lets the front matter and the data files use emphasis and links in a sentence.
  let markdown;
  config.addFilter("inline", text => markdown.renderInline(text));

  config.amendLibrary("md", md => {
    markdown = md;
    // The headings of a guide get anchors for the list "On this page".
    md.core.ruler.push("lesson-headings", state => {
      let part = 0;
      state.tokens.forEach((token, i) => {
        if (token.type === "heading_open" && token.tag === "h2") {
          const label = state.tokens[i + 1].content;
          token.attrSet("id", label === "Try it in Linked.Archi" ? "try" : "part-" + ++part);
        }
      });
    });
    // Says what la-gram is under the first button that opens a model, unless the guide introduces it in bold.
    md.core.ruler.push("tool", state => {
      if (state.src.includes("**la-gram**")) return;
      const i = state.tokens.findIndex(t => t.type === "inline" && t.children[0]?.type === "link_open" &&
        t.children[0].attrGet("href").startsWith(laGram) && t.children.at(-1).type === "link_close");
      if (i < 0) return;
      const note = new state.Token("html_block", "", 0);
      note.content = '<p class="tool">la-gram is the modelling tool of Linked.Archi. It opens in your browser. ' +
        "You need no account and install nothing.</p>\n";
      state.tokens.splice(i + 2, 0, note);
    });
    // An image that has a title and stands alone becomes a figure with the title as its caption.
    md.core.ruler.push("drawings", state => {
      state.tokens.forEach((token, i) => {
        const [only, ...others] = token.children || [];
        if (token.type !== "inline" || only?.type !== "image" || others.length || !only.attrGet("title")) return;
        only.meta = { caption: only.attrGet("title") };
        only.attrs = only.attrs.filter(([name]) => name !== "title");
        state.tokens[i - 1].hidden = state.tokens[i + 1].hidden = true;
      });
    });
    const image = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, i, ...args) => {
      const token = tokens[i];
      token.attrSet("src", siteHref(token.attrGet("src")));
      const picture = image(tokens, i, ...args);
      return token.meta?.caption ? '<figure class="drawing"><div>' + picture + "</div><figcaption>" +
        md.utils.escapeHtml(token.meta.caption) + "</figcaption></figure>\n" : picture;
    };
    md.renderer.rules.link_open = (tokens, i, options, env, renderer) => {
      const link = tokens[i];
      const href = siteHref(link.attrGet("href"));
      if (href.startsWith(laGram)) link.attrSet("class", "model");
      if (href.startsWith("https://meta.linked.archi/")) link.attrSet("class", "term");
      link.attrSet("href", href);
      if (href.startsWith("assets/") && /\.(svg|xlsx|txt)$/.test(href)) link.attrSet("download", path.basename(href));
      if (/^architects\/(worksheet|pricing-review)\.html$/.test(href) || newTab.some(start => href.startsWith(start))) {
        link.attrSet("target", "_blank");
        link.attrSet("rel", "noopener");
      }
      return renderer.renderToken(tokens, i, options);
    };
  });

  config.addPassthroughCopy({
    "home": "/",
    "learn/learn.css": "learn/learn.css",
    "learn/assets": "learn/assets",
    "learn/architects": "learn/architects"
  });
  config.on("eleventy.after", ({ dir }) => {
    for (const folder of ["learn/", "learn/architects/"]) {
      for (const name of readdirSync(path.join(dir.output, folder)).filter(n => n.endsWith(".html"))) {
        const file = path.join(dir.output, folder, name);
        const html = withVersions(readFileSync(file, "utf8"), path.dirname(file));
        writeFileSync(file, headTags(html, home + folder + (name === "index.html" ? "" : name)));
      }
    }
  });

  return {
    dir: { input: "learn", output: "out/public" },
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: false
  };
}
