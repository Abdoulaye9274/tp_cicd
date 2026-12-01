const fs = require("node:fs");
const path = require("node:path");
const { renderPage } = require("../src/app");

const distDirectory = path.resolve(__dirname, "../dist");
fs.mkdirSync(distDirectory, { recursive: true });

fs.copyFileSync(
  path.resolve(__dirname, "../src/app.js"),
  path.join(distDirectory, "app.js")
);

fs.writeFileSync(
  path.join(distDirectory, "index.html"),
  `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <title>Exercices CI/CD</title>
  </head>
  <body>
    ${renderPage()}
  </body>
</html>
`
);

console.log("Build créé dans dist/.");
