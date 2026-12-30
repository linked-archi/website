// Compares the built site in out/public with what a server delivers. Needs a connection.
//
//   node scripts/served.mjs                          compares with https://linked.archi/
//   node scripts/served.mjs http://localhost:8080/   compares with another address
//
// Build the release that is served first. Its address and its commit are in https://linked.archi/release.json.
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const site = process.argv[2] || "https://linked.archi/";
const root = path.resolve("out/public");

function files(folder) {
  return readdirSync(folder).flatMap(name => {
    const file = path.join(folder, name);
    return statSync(file).isDirectory() ? files(file) : [path.relative(root, file)];
  });
}

async function fault(name) {
  const built = readFileSync(path.join(root, name));
  let answer;
  try {
    answer = await fetch(new URL(name, site), { signal: AbortSignal.timeout(30_000) });
  } catch (error) {
    return String(error.cause?.code || error.name);
  }
  if (answer.status !== 200) return "answers " + answer.status;
  const served = Buffer.from(await answer.arrayBuffer());
  if (served.equals(built)) return;
  // The server adds an icon and the visitor statistics at the end of the head.
  const [head, ...body] = built.toString().split("</head>");
  const page = served.toString();
  if (name.endsWith(".html") && page.startsWith(head) && page.endsWith("</head>" + body.join("</head>"))) return;
  return "differs from the build";
}

const names = files(root);
const queue = [...names];
let faults = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const name = queue.shift();
    const message = await fault(name);
    if (message) { faults++; console.log(name + ": " + message); }
  }
}));
console.log("%d of %d files are served as built at %s", names.length - faults, names.length, site);
process.exitCode = faults ? 1 : 0;
