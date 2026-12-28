# Rotta Genio

Mezz'ora di studio al giorno verso il concorso per il ruolo speciale del Genio Aeronautico, categoria elettronica. PWA in HTML, CSS e JavaScript, senza dipendenze, account o costi.

**Nessun dato personale in questo repository.** Progressi, note e date stanno solo sul telefono; i backup vanno tenuti in un posto privato.

- `dati/`: materie (Allegato C), domande, carte, lezioni
- `js/logica.js`: piano del giorno, ripassi, punteggi, backup
- `js/app.js`, `css/stile.css`: interfaccia
- `sw.js`: uso offline. A ogni pubblicazione cambia `VERSIONE`

Prove: `npm test`. In locale: `python3 -m http.server`.
Pubblicare: Settings, Pages, *Deploy from a branch*, `main`, `/ (root)`.

Font B612, licenza OFL (in `font/`). Scelte in [docs/PROGETTO.md](docs/PROGETTO.md).
Solo fonti aperte: niente documenti di servizio o materiale riservato.
