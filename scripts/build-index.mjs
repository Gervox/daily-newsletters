// Rigenera docs/data/archive/indice.json dai file AAAA-MM-GG.json presenti nella cartella.
// Per ogni edizione: data, mattina/sera e i titoli delle prime tre notizie (anteprima nel selettore).
// Uso: node scripts/build-index.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const ARCHIVE = "docs/data/archive";
const editions = readdirSync(ARCHIVE)
  .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
  .sort()
  .reverse()
  .map((f) => {
    const d = JSON.parse(readFileSync(`${ARCHIVE}/${f}`, "utf8"));
    return { date: f.slice(0, 10), edition: d.edition, titles: d.news.slice(0, 3).map((n) => n.title) };
  });

writeFileSync(`${ARCHIVE}/indice.json`, JSON.stringify({ editions }, null, 2) + "\n");
console.log(`Indice archivio: ${editions.length} edizioni (${editions.at(-1)?.date} → ${editions[0]?.date}).`);
