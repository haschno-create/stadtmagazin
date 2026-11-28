# Stadtmagazin Bad Bramstedt & Umland – Projektanweisungen

Dieses Projekt enthält das Konzept und den **Seitenplaner** für ein gedrucktes Stadtmagazin
für Bad Bramstedt, Boostedt, Lentföhrden und Brokstedt. Arbeitstitel: „Hier bei uns“.

Sprache im Projekt: **Deutsch** (Oberfläche, Texte, Kommentare, Commit-Nachrichten).
Der Herausgeber ist Gestalter und arbeitet sicher in InDesign. Er baut die finalen Seiten und Druck-PDFs
dort nach. Der Planer dient der **Planung und Positionierung**, er erzeugt keine Druckdaten.

## Wichtigste Dokumente
- `docs/konzept.md`: Ziel, Zielgruppe, Rubriken, Heftplan, Anzeigenregeln. **Vor inhaltlichen Änderungen lesen.**
- `docs/raster.md`: Satzspiegel, Spalten, Grundlinie, Orientierungselemente (Vorlage für InDesign-Musterseiten)
- `referenzen/`: Beispielseiten, die dem Herausgeber gefallen, mit Notizen dazu

## Leitlinien für das Magazin (nicht verhandelbar)
1. **Leser zuerst.** Positiv, informativ, echter Mehrwert. Kein Anzeigenblatt.
2. **Werbeanteil höchstens 30 %** (Partnerporträts und Kärtchen eingerechnet). Der Planer zeigt den Wert live.
3. **Kennzeichnung:** Jede bezahlte Fläche trägt sichtbar „Anzeige“, Partnerporträts „Anzeige · Partnerporträt“
   (Trennungsgebot, Landespressegesetz SH, UWG). Redaktionelle Porträts bleiben frei und unbezahlt.
4. **Anzeigen dezent und passend zum Thema platzieren**, in festen Formaten (1/1, 1/2 quer, 1/3 hoch, 1/4, Kärtchen).
5. **Großzügige Ränder**, kleine, kluge Orientierungshilfen (siehe `docs/raster.md`).
6. **Referenzen inspirieren, werden aber nie kopiert.** Prinzipien übernehmen, eigene Gestalt finden.
7. Kritische Themen („Da geht noch was“) **konstruktiv**: über Orte und Möglichkeiten sprechen, nie über Personen;
   Stadt/Gemeinde bekommt immer Gelegenheit zur Antwort.

## Seitenplaner – Aufbau
Reines HTML/CSS/JavaScript, **ohne Build-Schritt und ohne Abhängigkeiten**. `planer/index.html` im Browser öffnen.
Klassische `<script>`-Dateien teilen sich den globalen Bereich – Reihenfolge in `index.html` beachten:

| Datei | Inhalt |
|---|---|
| `planer/js/config.js` | Seitenmaße, Ränder, 12-Spalten-Raster, Rubriken mit Farben und Registerposition (`tab`), Kapitel (`KAP`) |
| `planer/js/inhalte.js` | Platzhalter-Texte, Termine, Faktenkästen (nur Beispiele) |
| `planer/js/vorlagen.js` | Alle Seitenvorlagen (`TPL`) |
| `planer/js/plan.js` | Standard-Heftplan (`RUNS`, `SEQ`), Speichern im Browser (`KEY`) |
| `planer/js/render.js` | Block-Renderer (`REN`), Pagina/Register (`navHTML`), Hilfslinien, `pageHTML` |
| `planer/js/app.js` | Zustand, Oberfläche, Ereignisse |
| `planer/css/style.css` | Oberfläche und Seitendarstellung |

### Konventionen
- **Alle Maße in Millimetern**, Schriftgrößen in Punkt. Umrechnung nur über `P()` (mm → px) und `F()` (pt → px).
- Vorlagen-Blöcke: `b(typ, spalte, breite, y, höhe, {optionen})`. Spalten zählen **vom Bund aus** (0–11);
  auf linken Seiten wird automatisch gespiegelt (außer Vorlage hat `fix:1`). Randabfallend: `bleed:'full'|'top'|'bottom'`.
- Neuer Blocktyp = neuer Eintrag in `REN` mit **zwei Darstellungen**: voll (`k.mini=false`) und Miniatur (`k.mini=true`, nur Flächen/Streifen).
- Jede Rubrik sollte **3–5 eigene Vorlagen** haben, zusätzlich gelten die allgemeinen `x-…`-Vorlagen (Liste `ED`).
- Neue Rubrik: in `R` (config.js) mit Farbe und `tab`, einem Kapitel in `KAP` zuordnen, Beispieltexte in `S`, Vorlagen, `RUNS`/`SEQ` anpassen.
  Gesamtseitenzahl muss **68** bleiben (oder bewusst geändert werden; U1–U4 hängen an 1, 2, 67, 68).
- Wird der Standardplan geändert, `KEY` in `plan.js` hochzählen (sonst sehen Nutzer den alten, gespeicherten Plan).
- Nutzereingaben immer über `esc()` ausgeben.
- Nach Änderungen im Browser prüfen: Konsole fehlerfrei, Doppelseiten, Miniaturen, Werbeanteil.

## Offene Punkte / Ideen
Siehe Abschnitt „Nächste Schritte“ in `docs/konzept.md`.
