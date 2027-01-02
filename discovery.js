// What search engines, link previews and AI agents read about the site: the tags in the head of a page, its structured
// data, the day of its last change and the sitemap.
//
// All of it is taken from the finished page and from the Git history. So it says the same as the page does, and nobody
// has to keep it up to date.
import { execFileSync } from "node:child_process";

export const home = "https://linked.archi/";
const guides = home + "learn/";
const cases = home + "learn/architects/";

// The structured data on meta.linked.archi names the project by the same identifier. The home page describes it in full.
const project = {
  "@type": "Organization",
  "@id": home + "#org",
  name: "Linked.Archi",
  url: home,
  logo: home + "img/la-logo-v1.png"
};
const site = { "@type": "WebSite", "@id": home + "#website", name: "Linked.Archi", url: home };

// Subjects that have an entry in Wikidata. The entry tells a program what the name stands for.
const field = { "@type": "Thing", name: "Enterprise architecture", sameAs: "https://www.wikidata.org/entity/Q1048431" };
const standards = [
  { "@type": "Thing", name: "ArchiMate", sameAs: "https://www.wikidata.org/entity/Q1077796" },
  { "@type": "Thing", name: "TOGAF", sameAs: "https://www.wikidata.org/entity/Q738231" }
];

// Returns the title and the description from the head of a page, as HTML.
export function headOf(html) {
  const find = pattern => html.match(pattern)?.[1] ?? "";
  return {
    title: find(/<title>(.*?)<\/title>/).replace(/ · Linked\.Archi$/, "").replaceAll('"', "&quot;"),
    description: find(/<meta name="description" content="([^"]*)">/)
  };
}

export function plainText(html) {
  return html.replace(/<[^>]+>/g, "").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">").replaceAll("&amp;", "&").replace(/\s+/g, " ").trim();
}

// Returns the days on which a file was first and last committed. A file that was never committed counts as new today.
export function history(file) {
  const git = (...options) => execFileSync("git", options, { encoding: "utf8" }).trim();
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    throw new Error("The dates of the pages come from the Git history, and this copy has only a part of it. " +
      "Get the rest with: git fetch --unshallow");
  }
  // A file that moved keeps its dates. A new file that began as a copy of another one does not take over that one's dates.
  const days = git("log", "--follow", "-M90%", "--format=%cs", "--", file).split("\n").filter(Boolean);
  const today = new Date().toISOString().slice(0, 10);
  return { published: days.at(-1) || today, changed: days[0] || today };
}

// Returns the guides or cases that an overview page lists.
function listed(html, address) {
  const entries = html.matchAll(/<a class="(?:lesson-entry|story)"[^>]* href="([^"]+)">\s*(?:<span class="topic"><b>|<h4>)([^<]+)</g);
  return Array.from(entries, ([, href, name]) => {
    const url = new URL(href, address).href;
    return { "@type": "Article", "@id": url, url, name: plainText(name) };
  });
}

// Returns the definitions on meta.linked.archi that a guide leads to in its section "Go deeper". Their addresses are
// also the identifiers that meta.linked.archi uses for them.
function definitions(html) {
  const [, list = ""] = html.match(/<h3>Definitions<\/h3>\s*<ul>([\s\S]*?)<\/ul>/) || [];
  return Array.from(list.matchAll(/<a href="([^"]+)"[^>]*>([^<]+) ↗<\/a>/g), ([, url, name]) => {
    const [set, term] = url.split("#");
    return term
      ? { "@type": "DefinedTerm", "@id": url, name: plainText(name), inDefinedTermSet: set }
      : { "@type": "CreativeWork", "@id": url, name: plainText(name) };
  });
}

// Returns what schema.org has words for: what kind of page it is, what it is about and where it stands in the site.
function structuredData(html, { address, published, changed, license }) {
  const { title, description } = headOf(html);
  const name = plainText(title);
  const overview = address.startsWith(cases) ? { name: "Case studies", item: cases } : { name: "Guides", item: guides };
  const isOverview = address === overview.item;
  let page = { "@id": address, url: address, name, description: plainText(description), inLanguage: "en-GB" };
  if (isOverview) {
    page = { "@type": "CollectionPage", ...page, about: field, hasPart: listed(html, address) };
  } else if (html.includes('<body class="worksheet">')) {
    page = { "@type": "WebPage", ...page };
  } else {
    page = {
      "@type": ["Article", "LearningResource"],
      ...page,
      headline: name,
      learningResourceType: html.includes('<p class="eyebrow">Architecture in practice') ? "Case study" : "Guide",
      audience: { "@type": "Audience", audienceType: "Enterprise and IT architects" },
      about: [field, ...standards.filter(standard => name.includes(standard.name))],
      image: home + "learn/assets/card.png",
      author: { "@id": project["@id"] }
    };
  }
  const mentions = definitions(html);
  if (mentions.length) page = { ...page, mentions };
  // A case shows the day of its publication under its heading. For another page it is the day of the first commit.
  const [, shown = published] = html.match(/<p class="byline"><time datetime="([^"]+)">/) || [];
  if (license) page = { ...page, license, datePublished: shown, dateModified: changed };
  page = { ...page, publisher: { "@id": project["@id"] }, isPartOf: { "@id": site["@id"] } };

  const steps = [{ name: site.name, item: home }, overview, ...(isOverview ? [] : [{ name, item: address }])];
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: steps.map((step, i) => ({ "@type": "ListItem", position: i + 1, ...step }))
  };
  const data = { "@context": "https://schema.org", "@graph": [page, breadcrumbs, project, site] };
  // A "<" inside the data could end the script element.
  return JSON.stringify(data, null, 2).replaceAll("<", "\\u003c");
}

// Adds to a page what its head needs, and writes the day of its last change after its licence.
export function describe(html, { address, published, changed }) {
  const { title, description } = headOf(html);
  // The last licence on a page is its own. One before it belongs to an example.
  const last = [...html.matchAll(/<a href="(https:\/\/creativecommons\.org\/licenses\/[^"]+)">[^<]*<\/a>/g)].at(-1);
  if (last) {
    const day = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(changed));
    const end = last.index + last[0].length;
    html = html.slice(0, end) + ` · Updated <time datetime="${changed}">${day}</time>` + html.slice(end);
  }
  const type = address === guides || address === cases ? "website" : "article";
  const data = structuredData(html, { address, published, changed, license: last?.[1] });
  return html.replace("</head>", () => `  <link rel="canonical" href="${address}">
  <link rel="describedby" type="text/plain" href="/llms.txt">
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
  <script type="application/ld+json">
${data}
  </script>
</head>`);
}

export function sitemap(pages) {
  const entries = pages.map(({ address, changed }) => `  <url><loc>${address}</loc><lastmod>${changed}</lastmod></url>\n`);
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join("") + "</urlset>\n";
}
