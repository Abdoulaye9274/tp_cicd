const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const distDirectory = path.resolve(__dirname, "../dist");
const distApp = path.join(distDirectory, "app.js");
const appPath = fs.existsSync(distApp)
  ? distApp
  : path.resolve(__dirname, "../src/app.js");
const { renderPage } = require(appPath);

test("la page affiche le titre du projet", () => {
  assert.match(renderPage(), /Exercices CI\/CD/);
});

test("l'artefact contient la page HTML quand il est présent", () => {
  if (fs.existsSync(distApp)) {
    const htmlPath = path.join(distDirectory, "index.html");
    assert.ok(fs.existsSync(htmlPath), "dist/index.html doit être présent");
    assert.match(fs.readFileSync(htmlPath, "utf8"), /Exercices CI\/CD/);
  }
});
