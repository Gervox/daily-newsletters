# daily-newsletters-app

Creato il 2026-11-16

## Scopo
App mobile (web + Android + iOS) che mostra ogni giorno 10 notizie tech/AI, 10 tool da provare e la sezione "Fuori scaffale" (attualità, tendenze, curiosità), ricavate dalle newsletter a cui è iscritto il proprietario. Questo file è pubblico: non scriverci nomi, email o altri dati personali.

## Stack
- `docs/`: app web in HTML/CSS/JS puro (nessuna build). È anche la cartella servita da GitHub Pages.
- `docs/data/latest.json`: edizione del giorno, il file che l'app mostra all'apertura.
- `docs/data/archive/`: storico, una copia per giorno (`AAAA-MM-GG.json`, identica a latest.json di quel giorno) più `indice.json` (date dalla più recente, con i titoli delle prime tre notizie). Lo legge il selettore "Edizioni passate" dell'app e lo legge la routine del mattino per non ripetere notizie: non rinominare la cartella. Nessuna cancellazione automatica.
- `scripts/build-index.mjs`: rigenera `indice.json` dai file presenti in archivio.
- Capacitor 8: `android/` e `ios/` impacchettano `docs/` come app native.
- `scripts/validate-data.mjs`: pulizia e controllo privacy di latest.json e di tutti i file in archivio. `scripts/publish.sh`: valida, salva la copia del giorno in archivio (sovrascrive se esiste: vale l'ultima versione del giorno), rigenera l'indice, fa commit e push. Deve restare compatibile con bash: la routine cloud lo lancia con `bash scripts/publish.sh`.

## Come si lancia
```
python3 -m http.server 4173 --directory docs
```
Pubblicare l'edizione del giorno:
```
./scripts/publish.sh
```
Ricompilare l'APK dopo modifiche alla grafica:
```
export JAVA_HOME=/opt/homebrew/opt/openjdk@21 ANDROID_HOME=/opt/homebrew/share/android-commandlinetools && npx cap sync && cd android && ./gradlew assembleDebug
```

## Regole del progetto
- Rispondi in italiano.
- Non toccare file fuori da questa cartella.
- Soluzioni semplici, in locale, senza Docker né server complessi.
- Privacy: nei dati e nel codice non devono mai comparire indirizzi email, ID di messaggi, nomi delle caselle o link a Gmail. Solo link pubblici al sito originale; se manca, `url` resta `null`.
- Il repository è pubblico: i commit usano l'indirizzo noreply di GitHub, non l'email personale.
- Colori: palette dell'artifact Daily Newsletters (variabili in `docs/styles.css`). Font: Inter.

## Da non toccare
- `docs/config.js` (indirizzo da cui le app native scaricano i dati), salvo cambio di hosting.

## Stato attuale
App pubblicata su GitHub Pages, APK di debug compilato, progetto iOS pronto per Xcode. Storico delle edizioni dal 16 novembre 2026. Routine quotidiana: routine cloud "Daily Newsletters - edizione del mattino" (7:18 ora di Roma), che clona il repo e lancia `bash scripts/publish.sh`; il vecchio task locale `daily-newsletters-app` è disattivato. Lavorando in locale, fai prima `git pull`: la routine pubblica direttamente su GitHub.
