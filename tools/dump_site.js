// Prints all site data as JSON (used by tools/make_public_cv.py).
// Usage: node tools/dump_site.js > /tmp/site.json
global.window = {};
const path = require("path");
for (const f of ["profile", "publications", "students", "research", "news", "applications"]) require(path.join(__dirname, "..", "js", f + ".js"));
process.stdout.write(JSON.stringify(window.SITE));
