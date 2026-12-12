// Loads tekt.catalog.yaml, the same file install.sh / install.ps1 read, and
// flattens it into catalog entries grouped by kind (the four shelves:
// tool, agent, mcp, skill) for the home page and /catalog/.
const path = require("path");
const { loadCatalogFile, siteCatalog } = require("../scripts/catalog-lib");

module.exports = () => siteCatalog(loadCatalogFile(path.join(__dirname, "..", "tekt.catalog.yaml")));
