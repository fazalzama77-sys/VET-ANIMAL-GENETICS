/* Stamp the static site before it is served, copied or published. */
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const textExtensions = /\.(?:html?|css|[cm]?js|json|webmanifest|xml|csv|tsv|ya?ml|txt)$/i;
const appVersion = /(<meta name="app-version" content=")[^"]+(")/;
const workerVersion = /(var BUILD_HASH = ")[^"]+(")/;
const ignoredDirectories = new Set(["build", "dist", "node_modules", "repo", "tmp", "__pycache__"]);

function inputFiles(directory = "") {
  return fs.readdirSync(path.join(root, directory), { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".")) return [];
    const name = directory + entry.name;
    if (entry.isDirectory()) {
      return ignoredDirectories.has(entry.name) ? [] : inputFiles(name + "/");
    }
    if (entry.isFile() && name !== "version.json" &&
        (textExtensions.test(name) || name.startsWith("data/"))) return [name];
    return [];
  });
}

function stampIndex(html, hash) {
  return html.replace(appVersion, (_, start, end) => start + hash + end).replace(
    /<(?:script|link)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi,
    (tag) => tag.replace(/(\s(?:src|href)\s*=\s*)(["'])(.*?)\2/i, (attribute, prefix, quote, url) => {
      if (!url || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(url)) return attribute;
      const fragmentStart = url.indexOf("#");
      const fragment = fragmentStart === -1 ? "" : url.slice(fragmentStart);
      let asset = fragmentStart === -1 ? url : url.slice(0, fragmentStart);
      if (/[?&](?:amp;)?v=[^&]*/.test(asset)) {
        asset = asset.replace(/([?&](?:amp;)?v=)[^&]*/, (_, parameter) => parameter + hash);
      } else {
        asset += (asset.includes("?") ? "&amp;" : "?") + "v=" + hash;
      }
      return prefix + quote + asset + fragment + quote;
    })
  );
}

function stampWorker(script, hash) {
  return script.replace(workerVersion, (_, start, end) => start + hash + end);
}

const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
if (!appVersion.test(index) || !workerVersion.test(worker)) {
  throw new Error("Missing build hash marker in index.html or service-worker.js");
}

const digest = createHash("sha256");
for (const name of inputFiles().sort()) {
  let contents = fs.readFileSync(path.join(root, name));
  // Generated values are normalized so stamping a build does not change its own hash.
  if (name === "index.html") contents = stampIndex(index, "build");
  if (name === "service-worker.js") contents = stampWorker(worker, "build");
  if (textExtensions.test(name)) contents = contents.toString().replace(/\r\n/g, "\n");
  const fileHash = createHash("sha256").update(contents).digest("hex");
  digest.update(name + "\0" + fileHash + "\n");
}
const hash = digest.digest("hex");

function writeIfChanged(name, contents) {
  const file = path.join(root, name);
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== contents) {
    fs.writeFileSync(file, contents);
  }
}

writeIfChanged("index.html", stampIndex(index, hash));
writeIfChanged("service-worker.js", stampWorker(worker, hash));
writeIfChanged("version.json", JSON.stringify({ hash }, null, 2) + "\n");
console.log("Site version " + hash);
