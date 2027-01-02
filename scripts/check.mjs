// Checks the built site in out/public. Needs no connection.
//
// AGENTS.md explains the rules for the pages. This script holds the ones a program can check.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { headOf, home } from "../discovery.js";

const root = path.resolve("out/public");
const learn = path.join(root, "learn");
const read = file => readFileSync(file, "utf8");
const data = name => JSON.parse(read("learn/_data/" + name + ".json"));
const count = (text, pattern) => (text.match(pattern) || []).length;

const faults = [];
const fault = (file, message) => faults.push(path.relative(root, file) + ": " + message);

function files(folder) {
  return readdirSync(folder).flatMap(name => {
    const file = path.join(folder, name);
    return statSync(file).isDirectory() ? files(file) : [file];
  });
}

const all = files(root);
const pages = all.filter(file => file.endsWith(".html"));
const notFound = path.join(root, "404.html"); // The server shows it for an address it does not know.
const addressOf = page => home + path.relative(root, page).replace(/(^|\/)index\.html$/, "$1");

// Every link and picture has to lead to a file of the site, and every anchor has to exist.
const used = new Set();
let links = 0;
function follow(from, href) {
  const own = href.startsWith(home) ? href.slice(home.length - 1) : href;
  if (/^[a-z]+:/i.test(own)) return;
  const [address, anchor] = own.split("#");
  const name = decodeURIComponent(address.split("?")[0]);
  if (/(^|\/)index\.html$/.test(name)) {
    fault(from, "leads to " + href + ". Leave out index.html, so that a page has one address.");
  }
  let target = !name ? from : name.startsWith("/") ? path.join(root, name) : path.resolve(path.dirname(from), name);
  if (target.startsWith(root) && existsSync(target) && statSync(target).isDirectory()) target = path.join(target, "index.html");
  links++;
  if (!target.startsWith(root) || !existsSync(target)) return fault(from, "nothing is at " + href);
  used.add(target);
  if (anchor && target.endsWith(".html") && !read(target).includes('id="' + anchor + '"')) fault(from, "no anchor for " + href);
}
for (const file of all.filter(file => /\.(html|css|js)$/.test(file))) {
  const text = read(file).replace(/<!--[\s\S]*?-->/g, "");
  for (const [, href] of text.matchAll(/(?:href|src)="([^"]+)"/g)) follow(file, href);
  for (const [, href] of text.matchAll(/property="og:(?:image|url)" content="([^"]+)"/g)) follow(file, href);
  for (const [, href] of text.matchAll(/"(?:url|item|image|logo)": "([^"]+)"/g)) follow(file, href);
  for (const [, href] of text.matchAll(/url\(["']?([^"')#][^"')]*)["']?\)/g)) follow(file, href);
}

// Files that no page here links to. The server adds the icon to every page and shows the page 404.html. The pages of
// the other Linked.Archi sites show the logo. Search engines ask for robots.txt and sitemap.xml by their names. The
// licences of the fonts ask that their text goes wherever the font files go.
const elsewhere = ["favicon.svg", "img/la-logo-v1.png", "404.html", "robots.txt", "sitemap.xml",
  "fonts/OFL-Sora.txt", "fonts/OFL-IBM-Plex.txt"];
for (const file of all) {
  const name = path.relative(root, file);
  if (!/\.(html|css|js|svg|png|ico|pdf|csv|txt|xlsx|xml|woff2)$/.test(name)) fault(file, "is a kind of file the site does not serve.");
  else if (!file.endsWith("index.html") && !used.has(file) && !elsewhere.includes(name)) fault(file, "no page uses this file.");
}

function checkTrademarks(file, words) {
  for (const mark of ["ArchiMate", "TOGAF"]) {
    if (words.includes(mark) && !words.includes(mark + " is a registered trademark of The Open Group.")) {
      fault(file, "needs the trademark sentence for " + mark + ".");
    }
  }
}

const shown = new Map();
for (const page of pages) {
  const html = read(page);
  checkTrademarks(page, html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " "));
  if (count(html, /<h1\b/g) !== 1) fault(page, "needs one main heading.");
  if (/(?:href|src)="[^"?]*\.ttl"/.test(html)) fault(page, "offers a model file as a download. Open it in la-gram instead.");
  // A search result shows the title and the description, and a reader has to tell two pages apart by them.
  for (const [part, text] of Object.entries(headOf(html))) {
    if (!text) fault(page, "needs a " + part + ".");
    else if (shown.has(text)) fault(page, "has the same " + part + " as " + shown.get(text) + ".");
    shown.set(text, path.relative(root, page));
  }
  if (page === notFound) {
    if (!html.includes('<meta name="robots" content="noindex">')) fault(page, "has to be hidden from search engines.");
    if (/(?:href|src)="(?!\/|#|https:)/.test(html)) {
      fault(page, "has a link that works in one folder only. Start it with a slash.");
    }
  } else if (html.includes("noindex")) fault(page, "is hidden from search engines.");
  if (/<(?:link|script)\b[^>]*(?:href|src)="[^":?]+\.(?:css|js)"/.test(html)) fault(page, "loads a style sheet or script without a version.");
  if (!page.startsWith(learn)) continue;
  const address = addressOf(page);
  for (const tag of ['<link rel="canonical" href="' + address + '">', '<meta property="og:url" content="' + address + '">',
    '<meta property="og:title" content="', '<meta property="og:description" content="', '<meta property="og:image" content="']) {
    if (html.split(tag).length !== 2) fault(page, "needs one " + tag);
  }
}

// The home page leads to the guides and cases first. A link to the technical site has to stand in an element that is
// marked as technical and says so in words. The page on trademarks is for everybody.
const start = path.join(root, "index.html");
const technicalPart = /<(a|article|details|div|p)\b[^>]*\bdata-level="technical"[^>]*>[\s\S]*?<\/\1>/g;
for (const [part] of read(start).matchAll(technicalPart)) {
  if (!/technical/i.test(part.replace(/<[^>]+>/g, " "))) fault(start, "has a technical part that does not say so.");
}
const forEverybody = read(start).replace(technicalPart, "").replace('href="https://meta.linked.archi/docs/TRADEMARKS/"', "");
for (const [, href] of forEverybody.matchAll(/href="(https:\/\/meta\.linked\.archi\/[^"]*)"/g)) {
  fault(start, "leads to " + href + " from a part that is not marked as technical.");
}
for (const [, href] of read(start).matchAll(/<a class="[^"]*(?:btn-primary|nav-cta)[^"]*"[^>]*href="([^"]+)"/g)) {
  if (!href.startsWith("/learn/")) fault(start, "has a main button that leads to no guide or case: " + href);
}

// Words that an architect should not have to know. They may stand in the closing section "Go deeper".
const technical = /\b(RDF|OWL|SHACL|SPARQL|SKOS|Turtle|JSON|YAML|[Oo]ntolog\w+|[Tt]riples?|IRIs?|URIs?|[Nn]amespaces?)\b/;
function checkText(page, text) {
  const visible = text.replace(/<img[^>]*>/g, m => m.match(/alt="([^"]*)"/)?.[1] ?? "").replace(/<[^>]+>/g, " ");
  const word = visible.match(technical)?.[0];
  if (word) fault(page, "uses the word " + word + " outside the closing section.");
  if (/<(pre|code)\b/.test(text)) fault(page, "shows code.");
  if (/href="[^"]*sparql\.html/.test(text)) fault(page, "leads to a query outside the closing section.");
}

const guides = data("topics").flatMap(topic => topic.items);
const sources = readdirSync("learn/guides").map(name => path.basename(name, ".md"));
if (new Set(guides).size !== guides.length || guides.length !== sources.length) {
  faults.push("learn/_data/topics.json has to list every guide once.");
}
for (const slug of guides) {
  const page = path.join(learn, slug + ".html");
  const html = read(page);
  const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)[1];
  const deeper = article.match(/<section class="deeper" id="deeper"[\s\S]*?<\/section>/g) || [];
  if (count(article, /<aside class="audience">/g) !== 1) fault(page, "needs one note that says who it is for.");
  if (deeper.length !== 1) fault(page, 'needs one section "Go deeper".');
  if (count(article, /<h2 id="try">/g) !== 1) fault(page, 'needs one section "Try it in Linked.Archi".');
  if (!html.includes('href="#part-1"')) fault(page, "needs a list of its sections.");
  if (article.includes("<!-- results -->")) fault(page, "has a place for results that stayed empty.");
  if (!/href="https:\/\/(?:app\.linked\.archi\/la-gram|linked-archi\.github\.io\/rdf2docs)/.test(article)) {
    fault(page, "needs a link to a model that the reader can try.");
  }
  const text = article.replace(deeper[0] || "", "");
  checkText(page, text);
  // In a table a name may lead to its definition. The running text leads to no technical page.
  if (text.replace(/<table[\s\S]*?<\/table>/g, "").includes('href="https://meta.linked.archi')) {
    fault(page, "leads to a technical page from the running text.");
  }
}

const overview = path.join(learn, "index.html");
const listed = [...read(overview).matchAll(/data-guide="([^"]+)"/g)].map(match => match[1]);
if (String(listed) !== String(guides)) fault(overview, "has to list the guides in the order of topics.json.");
checkText(overview, read(overview).replace(/<section class="deeper"[\s\S]*?<\/section>/, "").replace(/^[\s\S]*<main/, "<main"));

// Every page has the same header, so that the menu stands at the same place on all of them. Two things may differ:
// only the home page has the menu "Technical" in it, and a page for architects marks the entry "For architects".
const headerOf = page => (read(page).match(/<header class="site-head">[\s\S]*?<\/header>/)?.[0] || "")
  .replace(/ *<details class="more"[\s\S]*?<\/details>\n/, "").replace(' aria-current="true"', "");
if (!headerOf(start)) fault(start, "needs the header of the site.");
for (const page of pages) {
  if (headerOf(page) !== headerOf(start)) fault(page, "has another header than the home page.");
}
// The pages for architects also have the same links at the top of the footer.
const footerLinks = page => read(page).match(/<div class="foot-top">[\s\S]*?<\/div>/)?.[0] || "";
if (!footerLinks(overview)) fault(overview, "needs the links at the top of the footer.");
for (const page of pages.filter(page => page.startsWith(learn))) {
  if (footerLinks(page) !== footerLinks(overview)) fault(page, "has other links in its footer than the overview of the guides.");
}

const { groups, links: references } = data("references");
const written = [overview, ...guides.map(slug => path.join(learn, slug + ".html"))].map(read);
for (const [key, { group, url }] of Object.entries(references)) {
  if (!groups.some(g => g.id === group)) faults.push("The link " + key + " in references.json needs a known group.");
  if (url && !written.some(html => html.includes('href="' + url + '"'))) faults.push("No page uses the link " + key + " of references.json.");
}
for (const [key, { url, rows }] of Object.entries(data("vio"))) {
  if (!rows.length || !written.some(html => html.includes(url))) faults.push("The saved answer " + key + " needs results and a guide.");
}

// Search engines and AI agents read the structured data. A reader does not see it, so a mistake there would go unnoticed.
function structuredData(page) {
  const blocks = [...read(page).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  try {
    if (blocks.length !== 1) throw new Error("There are " + blocks.length + " blocks.");
    return JSON.parse(blocks[0][1])["@graph"];
  } catch (error) {
    fault(page, "needs one block of structured data that a program can read. " + error.message);
    return [{}];
  }
}
const described = new Map(pages.filter(page => page !== notFound).map(page => [page, structuredData(page)]));
for (const [page, [subject]] of described) {
  if (!page.startsWith(learn)) continue;
  const html = read(page);
  if (subject.url !== addressOf(page)) fault(page, "has another address in its structured data.");
  const ending = ['<a href="' + subject.license + '">', '<time datetime="' + subject.dateModified + '">'];
  if (page !== overview && !ending.every(part => html.includes(part))) {
    fault(page, "needs a line at the end with its licence and the day of its last change.");
  }
  if (html.includes("<h3>Definitions</h3>") !== Boolean(subject.mentions)) {
    fault(page, 'needs the definitions of "Go deeper" in its structured data.');
  }
}
const cases = [...described.keys()].filter(page => described.get(page)[0].learningResourceType === "Case study");
// A case shows two days: that of its publication under the heading, written by hand, and that of its last change at the
// end, which the build writes. A later day under the heading would soon be out of date.
for (const page of cases) {
  const html = read(page);
  const [, line = ""] = html.match(/<p class="byline">([\s\S]*?)<\/p>/) || [];
  const [published = "", day, words] = line.match(/^<time datetime="([^"]+)">([^<]+)<\/time>/) || [];
  if (Date.parse(words + " UTC") !== Date.parse(day) || /\d{4}/.test(line.replace(published, ""))) {
    fault(page, "needs one day under its heading, that of its publication, the same in words and in the attribute datetime.");
  }
  if (count(html, / · Updated <time /g) !== 1) fault(page, "needs the day of its last change once, at the end.");
}
for (const [page, items] of [
  [overview, guides.map(slug => path.join(learn, slug + ".html"))],
  [path.join(learn, "architects/index.html"), cases]
]) {
  const named = (described.get(page)[0].hasPart || []).map(part => part.url);
  if (String(named.sort()) !== String(items.map(addressOf).sort())) {
    fault(page, "has to list every page of its kind, and name it in its structured data.");
  }
}
// The home page describes the project and the site in full. The other pages repeat what identifies them.
for (const part of described.get(overview).slice(2)) {
  const full = described.get(start).find(other => other["@id"] === part["@id"]) || {};
  if (Object.entries(part).some(([key, value]) => full[key] !== value)) {
    fault(start, "describes " + part["@id"] + " differently from the guides.");
  }
}

const addresses = [...described.keys()].map(addressOf);
const sitemap = path.join(root, "sitemap.xml");
const dated = [...read(sitemap).matchAll(/<loc>([^<]+)<\/loc><lastmod>\d{4}-\d\d-\d\d<\/lastmod>/g)];
if (String(dated.map(match => match[1]).sort()) !== String([...addresses].sort())) {
  fault(sitemap, "has to name every page once, with the day of its last change.");
}

const robots = path.join(root, "robots.txt");
if (!read(robots).includes("\nSitemap: " + home + "sitemap.xml\n")) fault(robots, "has to name the sitemap.");
if (/^Disallow: *\S/im.test(read(robots))) fault(robots, "hides a part of the site.");

const agents = path.join(root, "llms.txt");
const map = read(agents);
checkTrademarks(agents, map);
for (const [, href] of map.matchAll(/\]\(([^)]+)\)/g)) follow(agents, href);
for (const address of addresses) {
  if (address !== home && !map.includes("](" + address + ")")) fault(agents, "does not list " + address);
}
if (/[^\n -~]/.test(map)) fault(agents, "has a character outside ASCII. The server does not say how a text file is encoded.");

// The pricing review exists as a page and as a text file. Both have to give the same nine answers.
const sheet = path.join(learn, "architects/pricing-review.html");
const answers = [...read(sheet).matchAll(/data-example="([^"]*)"/g)].map(match =>
  match[1].replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&amp;", "&"));
const review = read(path.join(learn, "assets/impact/pricing-review.txt")).trim().split(/\r?\n\r?\n/)
  .filter(part => /^\d+\. /.test(part)).map(part => part.slice(part.indexOf("\n") + 1));
if (answers.length !== 9 || String(answers) !== String(review)) fault(sheet, "differs from assets/impact/pricing-review.txt.");

for (const message of faults) console.log(message);
console.log("Checked %d pages, %d files and %d links. %s", pages.length, all.length, links,
  faults.length ? faults.length + " faults." : "No faults.");
process.exitCode = faults.length ? 1 : 0;
