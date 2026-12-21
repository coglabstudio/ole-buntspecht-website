# Ole Buntspecht – Website

Website für die Malbücher von Ole Buntspecht: liebevolle Ausmalbücher für Kinder von 4 bis 8 Jahren.
Reines HTML und CSS, ohne Baukasten und ohne Skripte. Die Seiten passen sich der Bildschirmbreite an und funktionieren auch auf dem Handy.

## Seiten

| Datei | Inhalt |
| --- | --- |
| `index.html` | Startseite: beide Bücher, Blick ins Buch, Gratis-Ausmalbild, Anlässe, Fragen von Eltern |
| `kleine-waldbewohner.html` | Buchseite „Kleine Waldbewohner zum Ausmalen“ in Waldfarben |
| `dino-freunde.html` | Buchseite „Dino-Freunde zum Ausmalen“ in Dino-Farben (neue Fassung vom 21.12.2026) |
| `impressum.html` | Platzhalter, muss vor dem Online-Gang ausgefüllt werden |
| `datenschutz.html` | Platzhalter, muss vor dem Online-Gang ausgefüllt werden |

## Ordner

- `assets/css/tokens.css` – Farben, Abstände und Schriften aus dem Markenhandbuch
- `assets/css/bausteine.css` – Titel, Banderole, Sternliste und Vorschaukarte
- `assets/css/seite.css` – Seitenaufbau, Knöpfe, Menü, Fußzeile
- `assets/fonts/` – Grandstander, Fredoka und Nunito, selbst gehostet (keine Anfragen an Google Fonts)
- `assets/bilder/` – Logo, Buchcover und Ausmalseiten
- `downloads/ausmalbild-schneemann.pdf` – Gratis-Ausmalbild (A4) aus dem Waldbuch
- `lizenzen/` – Lizenztexte der Schriften (SIL Open Font License)

## Ansehen

`index.html` im Browser öffnen. Alle Links und Bilder sind relativ, die Seite läuft also auch direkt von der Festplatte.

## Vor dem Online-Gang

1. **Impressum** in `impressum.html` ausfüllen (`[NAME]`, `[ANSCHRIFT]`). Vorher prüfen, ob eine c/o-Anschrift für das Website-Impressum genügt.
2. **Datenschutzerklärung** in `datenschutz.html` einsetzen. Darin das Hosting bei GitHub Pages nennen. Die Seite selbst lädt keine Schriften, Skripte oder Bilder von fremden Servern.
3. **Amazon-Links:** Die Knöpfe „Bei Amazon ansehen“ führen vorerst auf eine Amazon-Suche nach dem Buch. Sobald die Bücher live sind, durch die Produktseiten ersetzen: in `index.html` (zweimal), `kleine-waldbewohner.html` und `dino-freunde.html`, jeweils nach `amazon.de/s?k=` suchen.
4. **ISBN Dino-Freunde** in `dino-freunde.html` eintragen (Platzhalter `[ISBN AUS KDP]`).

## Online stellen mit GitHub Pages

Erst wenn die Punkte oben erledigt sind:

1. Im Repo auf **Settings** und dann links auf **Pages** gehen.
2. Unter **Build and deployment** bei **Source** „Deploy from a branch“ wählen, dann Branch `main` und Ordner `/ (root)`, und **Save** klicken.
3. Nach etwa einer Minute ist die Seite unter `https://coglabstudio.github.io/ole-buntspecht-website/` erreichbar.

Das Repo ist öffentlich: Alles, was hier liegt, kann jeder sehen. Private Daten gehören nicht hierher.

## Hinweise

- Die Ausmalmotive und Titelbilder sind mit KI gestaltet und nachbearbeitet.
- Schriften: Grandstander, Fredoka und Nunito unter der SIL Open Font License, Lizenztexte in `lizenzen/`.
- Der Entwurf stammt von der Design-Fläche „Ole Buntspecht – Website-Entwurf“ und folgt dem Markenhandbuch „Ole Buntspecht“.
