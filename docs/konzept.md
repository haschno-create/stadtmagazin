# Konzept: Stadtmagazin für Bad Bramstedt & Umland

Stand: 26. November 2026 · Arbeitstitel „Hier bei uns“

## Idee und Ziel
Ein gedrucktes, lokales Stadtmagazin für **Bad Bramstedt, Boostedt, Lentföhrden und Brokstedt**.
Informativ, positiv, mit echtem Mehrwert für die Leser. Finanziert über Anzeigen lokaler Betriebe,
die zum Teil auch redaktionell oder als gekennzeichnete Partnerporträts vorgestellt werden.
Werbung ist **dezent und thematisch passend** platziert, das Heft ist **nicht** mit Anzeigen überladen.

Print soll überleben: Das Heft soll gesammelt werden und auch in der Hand ein Erlebnis sein.

## Format und Herstellung (vorläufig)
| | |
|---|---|
| Format | A4 hoch, 210 × 297 mm, 3 mm Beschnitt |
| Umfang | 68 Seiten (4 Umschlagseiten + 64 Innenseiten) |
| Umschlag | ca. 300 g/m² Naturkarton |
| Inhalt | ab 120 g/m² Bilderdruck |
| Bindung | PUR-Klebebindung (Rücken ca. 4 mm, mit Name und Ausgabe beschriftbar); Rückendraht bei 300-g-Karton bruchgefährdet |
| Erscheinen | vierteljährlich (Vorschlag) |
| Gestaltung | Planung im Seitenplaner, Reinzeichnung und Druck-PDF in InDesign |

Details zu Papier und Druckerei werden geklärt, wenn das Magazin steht.

## Rubriken und Registerfarben
| Rubrik | Farbe | Inhalt |
|---|---|---|
| Kurz & gut | `#5c6b7a` | Meldungen aus allen vier Orten |
| Titelthema | `#a8322d` | großes Thema pro Ausgabe, viel Raum für Bilder |
| Menschen von hier | `#b8741a` | Porträts; Serie **„Nachbarschaftskunde“** (Steckbrief mit Fragen) |
| Gemacht in der Region | `#3f6b52` | Handwerk, Handel, Höfe; redaktionell **und** gekennzeichnete Partnerporträts |
| Da geht noch was | `#6b4fa0` | konstruktiv: Leerstand, Treffpunkte, Bewegung im öffentlichen Raum |
| Ausflug & Natur | `#2e6a87` | Touren, Natur, Jahreszeiten |
| Essen & Trinken | `#8c4a6b` | Rezepte, Hofläden, Köche aus der Region |
| Gesundheit & Wohlbefinden | `#4f8f8a` | passt zur Kurstadt-Tradition |
| Familie & Vereine | `#c29a1e` | Ehrenamt, Vereinsleben, Kinder |
| Geschichte & Geschichten | `#6e5a47` | Roland, Moorbad, damals/heute |
| Termine | `#2f3b5e` | Kalender für alle vier Orte |
| Gutes von hier | `#6b7f2e` | Branchenverzeichnis aus Anzeigen-Kärtchen |

Dazu: Cover (U1), Inhalt, Editorial, ganzseitige Anzeigen, U3 mit Rätsel, Vorschau und Impressum.

## Heftplan (Standard, 68 Seiten)
| Seiten | Inhalt |
|---|---|
| U1 | Cover |
| U2 | Anzeige 1/1 |
| 3 | Editorial |
| 4–5 | Inhalt als Doppelseite, gegliedert in Kapitel |
| 6–7 | Kurz & gut |
| 8–15 | Titelthema (8 Seiten) |
| 16 | Anzeige |
| 17–22 | Menschen von hier |
| 23–30 | Gemacht in der Region (davon 4 Seiten Partnerporträts) |
| 31–34 | Da geht noch was |
| 35 | Anzeige |
| 36–41 | Ausflug & Natur |
| 42–47 | Essen & Trinken |
| 48 | 2 × Anzeige 1/2 |
| 49–50 | Gesundheit & Wohlbefinden |
| 51–54 | Familie & Vereine |
| 55 | Anzeige |
| 56–59 | Geschichte & Geschichten |
| 60–63 | Termine |
| 64–65 | Gutes von hier |
| 66 | Anzeige |
| U3 | Rätsel, Vorschau, Impressum |
| U4 | Anzeige 1/1 |

Werbeanteil im Standardplan: rund 17 von 68 Seiten = **25 %** (Ziel: höchstens 30 %).

## Kapitel
Die Rubriken sind für das Inhaltsverzeichnis in vier Kapitel gegliedert (`KAP` in `planer/js/config.js`):

| Kapitel | Rubriken |
|---|---|
| Hier & jetzt | Kurz & gut, Titelthema |
| Menschen & Macher | Menschen von hier, Gemacht in der Region, Da geht noch was |
| Draußen & genießen | Ausflug & Natur, Essen & Trinken, Gesundheit & Wohlbefinden |
| Miteinander | Familie & Vereine, Geschichte & Geschichten, Termine, Gutes von hier |
| Immer dabei | Editorial, Rätsel, Vorschau, Impressum |

Die Inhalts-Doppelseite zeigt Bilder aus dem Heft mit großer Seitenzahl, die Kapitel mit kräftigem Titel
und darunter je Rubrik: Seitenzahl in Rubrikfarbe, Rubrikname, Anreißer. Inspiriert von PAGE (siehe `referenzen/`).

## Anzeigen
- Formate: **1/1** (randabfallend), **1/2 quer**, **1/3 hoch**, **1/4**, **Kärtchen** im Verzeichnis „Gutes von hier“
- Platzierung möglichst passend zum Thema (Bäckerei beim Rezept, Fahrradladen bei der Tour)
- **Partnerporträt:** bezahltes Porträt, gekennzeichnet „Anzeige · Partnerporträt“, eigene Vorlagen
- **Redaktionelle Porträts** bleiben frei gewählt und unbezahlt; das ist die Grundlage der Glaubwürdigkeit
- Kennzeichnungspflicht beachten (Trennungsgebot im Landespressegesetz, UWG); vor dem Start rechtlich prüfen lassen
- Mögliche Zusatzleistung: thematisch passende Anzeigen neben „Da geht noch was“ (Bau, Immobilien, Wirtschaftsförderung), Rubrik bleibt aber unabhängig

## Serien und Formate
### Nachbarschaftskunde (Menschen von hier)
Unterzeile: „Wer hier lebt, arbeitet und den Ort prägt“. Inspiriert von einer Brand-eins-Seite, **nicht kopiert**:
- Einstieg mit den Eckdaten zur Person in serifenloser Schrift, Gespräch in der Serifenschrift, Fragen in Rubrikfarbe, Schlusszeichen
- Statt Gehalt/Haushaltskosten (im Ort zu persönlich): **„Im Alltag“** (Zahlen aus dem Arbeitsleben) und
  **„Was kostet hier …?“** mit Hamburg als Vergleich
- Für Betriebe: „Der Betrieb in Zahlen“

### Da geht noch was (konstruktiv)
- **Ein Ort, drei Ideen:** leerer Laden oder Fläche, drei Nutzungsideen, Beispiel aus einer anderen Kleinstadt
- **Bewegung im öffentlichen Raum:** was es gibt, was fehlt (Jung und Alt)
- **Wunschzettel der Leser:** Frage pro Ausgabe, Antworten per Postkarte/E-Mail/QR, Auswahl in der nächsten Ausgabe
- **Was ist daraus geworden?** Verfolgen früherer Ideen mit Stand
- **Nachgefragt im Rathaus** und **Wer hilft weiter**
- Ton: über Orte und Chancen sprechen, nie über Personen; Eigentümer und Verwaltung kommen zu Wort

## Orientierung im Heft
- Seitenzahl außen unten, mit Rubrik (rechte Seite) oder Heftname + Ausgabe (linke Seite)
- Farbregister am Außenrand; auf der Inhaltsseite als Schlüssel mit Linien zu den Marken
- Ortsmarke (Pin) in Dachzeile und Kolumnentitel
- „Weiter mit … · S. x →“ am Ende jeder Rubrik
- Seitenzahlen auf dem Cover und im Editorial kommen aus dem Plan
- „Anzeige“ auf jeder bezahlten Fläche

## Nächste Schritte
- [ ] Weitere Referenzseiten sammeln (`referenzen/`) und daraus Varianten ableiten
- [ ] Je Rubrik 3–5 eigene Vorlagen (Termine, Gutes von hier, Gesundheit ausbauen)
- [ ] Endgültiger Name und Logo
- [ ] Plan als Datei exportieren/importieren (JSON), mehrere Ausgaben verwalten
- [ ] Anzeigenkunden je Fläche erfassen, Mediadaten und Preisliste ableiten
- [ ] Musterseiten in InDesign nach `docs/raster.md` anlegen
- [ ] Druckerei-Angebote (Papier, PUR-Bindung, Auflage)
- [ ] Rechtliche Prüfung: Impressum, Kennzeichnung, V. i. S. d. P.
