#!/bin/zsh
# Controlla i dati del giorno, ne salva una copia nell'archivio e li pubblica su GitHub Pages.
# Funziona anche con bash (la routine cloud lo lancia con: bash scripts/publish.sh).
# Uso: ./scripts/publish.sh
set -e
cd "$(dirname "$0")/.."

node scripts/validate-data.mjs

DATA=$(node -p "require('./docs/data/latest.json').date || ''")
[ -n "$DATA" ] || DATA=$(TZ=Europe/Rome date +%Y-%m-%d)
mkdir -p docs/data/archive
# una copia per giorno: se esiste già, vale l'ultima versione del giorno
cp docs/data/latest.json "docs/data/archive/$DATA.json"
node scripts/build-index.mjs

git add docs/data
if git diff --cached --quiet; then
  echo "Nessuna novità da pubblicare."
  exit 0
fi
git commit -q -m "Edizione $DATA"
git push -q origin main
echo "Pubblicata l'edizione $DATA."
