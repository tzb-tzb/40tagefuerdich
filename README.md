# 40 Tage für dich ♥ – Testversion

> Diese Testversion entsperrt absichtlich alle 40 Türchen. Sie ist nur zur Vorabkontrolle gedacht und sollte nicht als endgültiger Geschenk-Link verwendet werden.

Für einen Handyetest kannst du sie genauso wie unten beschrieben auf GitHub Pages laden. Verwende dafür am besten ein separates Repository namens `40-tage-fuer-dich-test`. Die Testadresse lautet dann:

`https://DEIN-GITHUB-NAME.github.io/40-tage-fuer-dich-test/`

Nach dem Test kannst du dieses Test-Repository wieder löschen oder privat stellen. Die endgültige Version liegt im separaten Paket `40-tage-fuer-dich.zip`.

Eine mobile Geburtstagsseite mit 40 täglich freigeschalteten Überraschungen: vom **23.08.2026** bis **01.10.2026**. Tag 1 enthält zusätzlich die Konzertüberraschung für Bryan Adams am **06.10.2026 in Nürnberg**.

## Vor dem Hochladen: drei Dinge ersetzen

1. Im Ordner `assets` die Platzhalter `tag01.jpg` bis `tag40.jpg` durch eure 40 Fotos ersetzen. Die Dateinamen müssen genau gleich bleiben. Am besten funktionieren Bilder im Querformat; große Fotos werden automatisch passend zugeschnitten.
2. `assets/ticket-qr.png` durch den echten Ticket-QR-Code ersetzen. Dateiname beibehalten. Achtung: Zeige diesen QR-Code nur, wenn das Ticket gefahrlos kopiert/weitergegeben werden kann – sonst lieber ein neutrales Ticketbild einsetzen.
3. Optional Texte in `app.js` persönlich anpassen. Die 40 Einträge stehen oben in der Datei in Tagesreihenfolge.

## Auf GitHub Pages veröffentlichen

1. Auf [github.com](https://github.com) anmelden und oben rechts **+ → New repository** wählen.
2. Einen Namen vergeben, zum Beispiel `40-tage-fuer-dich`, **Public** auswählen und **Create repository** anklicken.
3. Auf der Repository-Seite **Add file → Upload files** wählen.
4. **Den Inhalt dieses Ordners** hochladen – also `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `README.md` und den Ordner `assets`. Nicht den übergeordneten Ordner als zusätzliche Ebene hochladen.
5. Unten **Commit changes** anklicken.
6. **Settings → Pages** öffnen. Bei **Build and deployment**: Source **Deploy from a branch**, Branch **main**, Ordner **/(root)** wählen und **Save** anklicken.
7. Nach wenigen Minuten ist die feste Geschenk-Adresse erreichbar:

   `https://DEIN-GITHUB-NAME.github.io/40-tage-fuer-dich/`

Diese Adresse bleibt jeden Tag gleich. Die Seite entscheidet anhand des Datums auf dem Handy, welches Türchen geöffnet ist.

## Geschenk übergeben

1. Die fertige GitHub-Pages-Adresse testen – idealerweise auf dem eigenen Handy und in einem privaten Browserfenster.
2. Aus genau dieser Adresse einen QR-Code erstellen und auf eine kleine Karte drucken.
3. Vorschlag für die Karte:

   **Vorne:** „40 Jahre sind eigentlich viel zu wenig für nur ein Geschenk. ♥“

   **Innen:** „Deshalb bekommst du heute eins – und danach noch 39 kleine Erinnerungen. Einmal scannen. Danach jeden Tag wiederkommen.“
4. Sie scannt den QR-Code am 23.08.2026 einmal. Danach:
   - **iPhone:** in Safari **Teilen → Zum Home-Bildschirm → Hinzufügen**
   - **Android:** in Chrome Menü **⋮ → Zum Startbildschirm hinzufügen / App installieren**

Dann erscheint das eigene Icon **„40 ♥“** wie eine kleine App auf dem Handy.

## Kurz testen

- Vor dem 23.08.2026 sind alle Tage geschlossen.
- Am 23.08.2026 öffnet sich Tag 1.
- Jeden Kalendertag kommt genau ein weiteres Türchen dazu.
- Tag 40 öffnet sich am 01.10.2026.
- Geöffnete Tage bleiben anschließend erreichbar.
- Die Freischaltung nutzt das Datum des Geräts; eine falsch eingestellte Handyuhr beeinflusst sie.

## Dateien

- `index.html` – Aufbau der Seite
- `styles.css` – Gestaltung und mobile Ansicht
- `app.js` – alle 40 Texte und Datumslogik
- `manifest.webmanifest` – Home-Screen-/PWA-Einstellungen
- `assets/icon-192.png`, `icon-512.png`, `apple-touch-icon.png` – App-Icons
- `assets/tag01.jpg` bis `tag40.jpg` – Fotos
- `assets/ticket-qr.png` – Platzhalter für das Konzertticket
