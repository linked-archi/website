// Checks every address outside the site that the built pages and llms.txt in out/public use. Needs a connection.
//
// An address has to answer, a page has to contain the anchor, and the label "Contains code."
// has to be right. Some servers refuse automated requests. Those are listed, to open by hand.
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve("out/public");
const refuses = ["help.opengroup.org"];
const uses = new Map();
const labels = new Map();

function files(folder) {
  return readdirSync(folder).flatMap(name => {
    const file = path.join(folder, name);
    return statSync(file).isDirectory() ? files(file) : name.endsWith(".html") || name === "llms.txt" ? [file] : [];
  });
}

const plain = text => text.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
for (const file of files(root)) {
  // The addresses in the head describe the page itself. The fonts of the home page have to answer too.
  const html = readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/<link rel="(?:canonical|preconnect)"[^>]*>/g, "");
  for (const [, inPage, inText] of html.matchAll(/href="(https?:[^"]*)"|\]\((https?:[^)]*)\)/g)) {
    const address = plain(inPage || inText);
    if (address.startsWith("https://linked.archi/")) continue;
    uses.set(address, (uses.get(address) || new Set()).add(path.relative(root, file)));
  }
  for (const [, item] of html.matchAll(/<li>(<a href="[^"]*" target="_blank"[\s\S]*?)<\/li>/g)) {
    labels.set(plain(item.match(/href="([^"]*)"/)[1]), item.includes("Contains code."));
  }
}

const loaded = new Map();
function load(address) {
  if (!loaded.has(address)) {
    loaded.set(address, fetch(address, {
      headers: { "user-agent": "Mozilla/5.0 (link check)" },
      signal: AbortSignal.timeout(30_000)
    }).then(async answer => ({ status: answer.status, text: await answer.text() }),
      error => ({ status: String(error.cause?.code || error.name), text: "" })));
  }
  return loaded.get(address);
}

// Says whether a reader sees code on the page without opening anything. A page of definitions
// may have one example among its terms.
function showsCode(url, html) {
  if (/sparql\.html$/.test(url.pathname)) return true;
  const visible = html.replace(/<details\b[\s\S]*?<\/details>/g, "").replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
  const blocks = [...visible.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g)]
    .map(([, block]) => block.replace(/<[^>]+>/g, "").trim())
    .filter(block => /\S:\S[\s\S]*[;.{}]\s*$/m.test(block) || /\b(SELECT|PREFIX|curl|npm|pip|git)\b/.test(block));
  const definitions = url.hostname === "meta.linked.archi" && !url.pathname.startsWith("/docs/");
  return blocks.length > (definitions ? 1 : 0);
}

const faults = [], byHand = [];
async function check(address) {
  const url = new URL(address);
  if (refuses.includes(url.hostname)) return byHand.push(address);
  const anchor = decodeURIComponent(url.hash.slice(1));
  const model = url.searchParams.get("model");
  url.hash = "";
  const pages = [url.href, ...(model ? [model] : [])];
  for (const page of pages) {
    const { status, text } = await load(page);
    if (status !== 200) return faults.push([status, page, address]);
    // la-gram and rdf2docs read what stands behind the # with a script.
    if (page === url.href && anchor && !/[=/]/.test(anchor) && !new RegExp('(?:id|name)="?' + anchor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '["\\s>]').test(text)) {
      return faults.push(["no anchor", address, address]);
    }
    if (page === url.href && labels.has(address) && labels.get(address) !== showsCode(url, text)) {
      return faults.push([labels.get(address) ? "has the label and no code" : "contains code, without the label", address, address]);
    }
  }
}

const queue = [...uses.keys()].sort();
await Promise.all(Array.from({ length: 8 }, async () => {
  while (queue.length) await check(queue.shift());
}));
for (const [reason, page, address] of faults) {
  console.log("%s · %s · on %s", reason, page, [...uses.get(address)].join(", "));
}
for (const address of byHand) console.log("open by hand · " + address);
console.log("Checked %d addresses, %d with a fault, %d to open by hand.", uses.size, faults.length, byHand.length);
process.exitCode = faults.length ? 1 : 0;
