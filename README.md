# schnyder-berta-bot

Berta ist der Schwarznasenagent von Schnydär. Sie sitzt unten rechts auf der Website, stellt zwei Fragen zum Anklicken und zeigt danach ein Projekt, das zum Vorhaben passt. Eintippen muss niemand etwas.

Vorlage war Michis Demo «Passen wir zusammen?». Dieses Repo ist der Nachbau für die eigene Website: ohne fremde Adresse, ohne Freitextfeld, mit Inhalten, die sich in einer einzigen Datei pflegen lassen.

## Ansehen

`index.html` im Browser öffnen (Doppelklick genügt). Unten rechts meldet sich Berta nach zwei Sekunden.

`uebersicht.html` zeigt alle 32 Kombinationen aus beiden Fragen in Tabellen und meldet, wenn etwas fehlt.

## Was liegt wo

| Datei | Wofür |
| --- | --- |
| `src/inhalte.js` | Fragen, Antworten, Texte, Projekte, Kontakt, auf Deutsch. **Hier wird am meisten gearbeitet.** |
| `src/sprachen/fr.js`, `en.js` | Dieselben Texte auf Französisch und Englisch. |
| `src/sprache.js` | Erkennt die Sprache der Seite und legt die Übersetzung über die deutschen Inhalte. |
| `src/berta.js` | Fenster, Ablauf, Aussehen, Bewegungen. |
| `src/projektsuche.js` | Liest die Projektübersicht der Website und sucht passende Projekte. |
| `src/website-projekte.js` | Schnappschuss der Website-Projekte, nur für Testseite und Übersicht. |
| `assets/berta.webp` | Bertas Bild: die Originaldatei aus Michis Vorlage, unverändert (666 × 768 Pixel, transparenter Hintergrund). |
| `assets/projekte/` | Teaserbilder der Projekte von der Website. Dateiname = Pfad des Projekts, z. B. `kauwerk.webp`. |
| `index.html` | Testseite. |
| `uebersicht.html` | Alle Kombinationen auf einen Blick. |
| `IDEEN.md` | Sammelstelle für Ideen. |

## Inhalte ändern

Alles steht in `src/inhalte.js`, mit Erklärungen direkt in der Datei.

- **Frage 1** sind die Einträge unter `profile` (z. B. «KMU & Handwerk»).
- **Frage 2** sind die `antworten` eines Profils. Jede Antwort hat ein `label` (der Knopf), einen `titel`, einen `text` und ein `projekt`.
- **Projekte** stehen unter `projekte`. Bei einer Antwort steht nur der Kurzname, z. B. `projekt: 'novoglace'`.

Nach einer Änderung `uebersicht.html` neu laden. Steht oben «Alles vollständig», passt es.

## Sprachen

Berta spricht Deutsch, Französisch und Englisch. Sie erkennt die Sprache der Seite selbst: zuerst aus `<html lang="fr-CH">`, sonst aus der Adresse (`/fr/…`, `/en/…`). Wechselt die Seite die Sprache, ohne neu zu laden, wechselt Berta mit. Auf allen anderen Seiten, auch auf Walliserdeutsch (`/gsw`), spricht sie Deutsch.

- Die deutschen Texte stehen in `src/inhalte.js`, die Übersetzungen in `src/sprachen/fr.js` und `src/sprachen/en.js`.
- In den Sprachdateien stehen nur Texte. Welche Antwort zu welchem Projekt gehört und wonach Berta sucht, steht einmal in `inhalte.js` und gilt für alle Sprachen.
- Jede Antwort hat eine `id`. Über sie findet Berta die Übersetzung. Wer eine Antwort hinzufügt, gibt ihr eine `id` und ergänzt die Texte in beiden Sprachdateien.
- Fehlt eine Übersetzung, zeigt Berta an dieser Stelle den deutschen Text. `uebersicht.html` hat oben einen Sprachumschalter und listet auf, was fehlt.
- Links zu Projekten und zur Kontaktseite führen in die Sprache der Seite (`/fr/projekte/…`).
- «Passt auch dazu»: Gesucht wird immer in der deutschen Projektübersicht, weil die Stichwörter deutsch sind. Titel und Link zeigt Berta aus der Übersicht der jeweiligen Sprache.
- Eine weitere Sprache: in `inhalte.js` unter `sprachen` eintragen (mit dem Teil der Adresse, z. B. `it: { pfad: '/it' }`) und eine Datei `src/sprachen/it.js` nach dem Muster von `fr.js` anlegen.

Auf der Testseite lässt sich die Sprache mit den Knöpfen DE, FR und EN umstellen.

## Projekte von der Website

Unter dem Match zeigt Berta unter «Passt auch dazu» bis zu zwei weitere Projekte. Die holt sie direkt aus der Projektübersicht der Website (`/projekte` auf der Seite, auf der sie läuft). Ein neues Projekt auf der Website kennt Berta also sofort, ohne dass es hier jemand nachträgt.

So sucht sie:

- Beim **Profil** steht `branche`: Wörter, die im Projekttitel vorkommen (z. B. `'gemeinde'`, `'restaurant'`).
- Bei der **Antwort** steht `suche`: Stichwörter aus Titel und Tags der Projekte (z. B. `'employer branding'`, `'web'`).
- Punkte: 3, wenn die Branche im Titel steht. 3 für jedes Stichwort im Titel, 1 für jedes Stichwort, das nur in den Tags steht. Bei Gleichstand gewinnt das Projekt, das auf der Website weiter oben steht.
- Das Projekt, das Berta ohnehin als Match zeigt, kommt nicht doppelt.

Welche Projekte Berta pro Kombination findet, zeigt `uebersicht.html` in der Spalte «Dazu von der Website».

Einstellen lässt sich das in `src/inhalte.js` unter `websiteProjekte`: ein- und ausschalten, Adresse der Übersicht, wie viele Projekte durchsucht und gezeigt werden.

Gut zu wissen:

- Berta holt die Übersicht einmal, wenn jemand das Fenster öffnet, und merkt sie sich 30 Minuten.
- Die Bilder der Projekte kommen ebenfalls von der Website: Berta nimmt das Teaserbild der Übersicht in kleiner Auflösung, fürs Match und für «Passt auch dazu».
- Live funktioniert das nur auf `schnyder-werbung.ch` selbst. Auf der Testseite greift Berta auf den Schnappschuss in `src/website-projekte.js` und auf die Bilder in `assets/projekte/` zurück.
- Berta liest die Karten der Übersicht aus: Link auf `/projekte/…`, Überschrift, Tags, Bild. Wird die Übersicht umgebaut, `src/projektsuche.js` prüfen.

## Bilder

**Berta:** `assets/berta.webp` ist die Originaldatei aus Michis Vorlage. Das Widget zeichnet nichts nach und verändert das Bild nicht, es bewegt es nur (hüpfen, wackeln, jubeln). Ein neues Bild von Berta einfach unter demselben Namen ablegen.

**Projekte:** Berta zeigt pro Projekt das Teaserbild aus der Projektübersicht der Website. Auf der Website holt sie es live, neue Projekte haben ihr Bild also automatisch. In `assets/projekte/` liegt eine Kopie aller 28 Teaserbilder (Stand 15.12.2026, 480 Pixel breit), benannt nach dem Pfad des Projekts (`kauwerk.webp`, `novoglace.webp` usw.). Die braucht Berta dort, wo sie die Website nicht erreicht. Gibt es gar kein Bild, steht ein dunkles Feld mit den Anfangsbuchstaben.

## Auf der Website einbauen

Die Ordner `src` und `assets` auf den Server legen, zum Beispiel unter `/berta/`. Dann eine Zeile vor dem schliessenden `</body>`:

```html
<script src="/berta/src/berta.js" defer></script>
```

Berta lädt den Rest selbst nach. Sie läuft abgekapselt (Shadow DOM), das CSS der Website und das von Berta kommen sich nicht in die Quere. Es gibt keine Abhängigkeiten und keinen Build-Schritt.

Ein eigener Knopf auf der Seite kann Berta öffnen:

```html
<button data-berta-oeffnen>Match starten</button>
```

Oder per Skript: `Berta.oeffnen()`, `Berta.schliessen()`, `Berta.neuStarten()`, `Berta.setzeSprache('fr')`.

Auf einzelnen Seiten ausblenden: `document.querySelector('berta-bot').hidden = true`.

## Farben und Schriften anpassen

Über CSS-Variablen auf der Website, ohne den Code anzufassen:

```css
berta-bot {
  --berta-gruen: #6cff00;
  --berta-limette: #caff00;
  --berta-tinte: #131411;
  --berta-papier: #f5f5ee;
  --berta-schrift-titel: Archivo, sans-serif;
  --berta-abstand: 20px;
}
```

Die Schriften Archivo und Plex verwendet Berta automatisch, wenn die Website sie lädt.

## Auswertung

Berta meldet jeden Schritt als Ereignis. Damit lässt sich zählen, welche Kombinationen gewählt werden:

```js
document.addEventListener('berta:match', function (ereignis) {
  console.log(ereignis.detail);
  // { profil: 'kmu', profilLabel: 'KMU & Handwerk', antwort: 'Mehr Anfragen',
  //   projekt: 'novoglace', projektName: 'Novoglace' }
});
```

Jede Meldung enthält auch die Sprache (`sprache: 'fr'`).

Ereignisse: `berta:einladung`, `berta:offen`, `berta:profil`, `berta:antwort`, `berta:match`, `berta:weitere`, `berta:projekt`, `berta:kontakt`, `berta:kontaktseite`, `berta:neu`, `berta:zu`, `berta:sprache`.

Berta selbst speichert nichts über Besucherinnen und Besucher. Sie merkt sich nur für die laufende Sitzung, ob die Sprechblase weggeklickt wurde.

## Verhalten

- Die Sprechblase kommt nach zwei Sekunden (`einladungNachMs` in `inhalte.js`). Wer sie schliesst, sieht sie in dieser Sitzung nicht mehr.
- Alles ist mit der Tastatur bedienbar. `Esc` schliesst das Fenster.
- Wer im Betriebssystem «Bewegung reduzieren» eingestellt hat, sieht keine Animationen.
- Auf dem Handy nimmt das Fenster die ganze Breite ein. Berta ist dort etwas kleiner und die Sprechblase kommt nicht von selbst, weil sie auf dem kleinen Bildschirm zu viel verdeckt. Umstellen lässt sich das mit `mobil` in `src/inhalte.js` (`'ohneEinladung'`, `'voll'` oder `'aus'`).

## Mitmachen

Ideen kommen in `IDEEN.md` oder als Issue auf GitHub. Kleine Textänderungen in `src/inhalte.js` gehen direkt auf `main`. Für grössere Umbauten lohnt sich ein eigener Branch mit Pull Request, damit jemand gegenlesen kann.

## Offen

- [ ] Französische und englische Texte in `src/sprachen/` von jemandem gegenlesen lassen, der die Sprache als Muttersprache spricht.
- [ ] Texte in `src/inhalte.js` gegenlesen. Die Zuordnung der Projekte stammt aus Michis Demo, Titel und Antworttexte sind neu geschrieben und ein Vorschlag.
- [ ] Stichwörter (`branche`, `suche`) in `src/inhalte.js` schärfen: In `uebersicht.html` nachsehen, ob die gefundenen Projekte passen.
- [ ] «Aletsch Arena» kommt in keiner Kombination vor. «Verband & Verein», «Gemeinde & Institution» und «Hotel & Tourismus» zeigen bei allen vier Antworten dasselbe Projekt.
