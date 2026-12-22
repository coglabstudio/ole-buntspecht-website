# Ole Buntspecht – Website

Website für die Malbücher von Ole Buntspecht: liebevolle Ausmalbücher für Kinder von 4 bis 8 Jahren.
Reines HTML und CSS, ohne Baukasten; nur die Großansicht der Beispielseiten braucht ein kleines eigenes Skript. Die Seiten passen sich der Bildschirmbreite an und funktionieren auch auf dem Handy.

## Seiten

| Datei | Inhalt |
| --- | --- |
| `index.html` | Startseite: alle drei Bücher, Blick ins Buch, Gratis-Ausmalbilder (eins pro Buch), Anlässe, Fragen von Eltern |
| `capybara-freunde.html` | Buchseite „Capybara-Freunde zum Ausmalen“ in Mandarine und Dunkelgrün (seit 22.12.2026) |
| `kleine-waldbewohner.html` | Buchseite „Kleine Waldbewohner zum Ausmalen“ in Waldfarben |
| `dino-freunde.html` | Buchseite „Dino-Freunde zum Ausmalen“ in Dino-Farben (neue Fassung vom 21.12.2026) |
| `impressum.html` | Impressum mit Anschrift und E-Mail |
| `datenschutz.html` | Datenschutzerklärung (Entwurf, Stand Dezember 2026) |

## Ordner

- `assets/css/tokens.css` – Farben, Abstände und Schriften aus dem Markenhandbuch
- `assets/css/bausteine.css` – Titel, Banderole, Sternliste und Vorschaukarte
- `assets/css/seite.css` – Seitenaufbau, Knöpfe, Menü, Fußzeile
- `assets/fonts/` – Grandstander, Fredoka und Nunito, selbst gehostet (keine Anfragen an Google Fonts)
- `assets/bilder/` – Logo, Buchcover und Ausmalseiten
- `assets/bilder/seiten/` – Beispielseiten; die Dateien mit `-bunt` sind digital ausgemalte Beispiele
- `assets/bilder/vorschau/` – Vorschaubilder für geteilte Links (WhatsApp, Facebook, Pinterest), 1200 × 630
- `assets/js/galerie.js` – Großansicht der Beispielseiten (eigenes kleines Skript, lädt nichts von fremden Servern)
- `sitemap.xml`, `robots.txt` – Angaben für Suchmaschinen; neue Seiten in der Sitemap ergänzen
- `downloads/ausmalbild-enten-taxi.pdf` – Gratis-Ausmalbild (A4) aus dem Capybara-Buch, auf der Startseite und der Capybara-Seite
- `downloads/ausmalbild-schneemann.pdf` – Gratis-Ausmalbild (A4) aus dem Waldbuch, auf der Startseite und der Waldbuch-Seite
- `downloads/ausmalbild-t-rex-teddy.pdf` – Gratis-Ausmalbild (A4) aus dem Dino-Buch, auf der Startseite und der Dino-Seite
- `lizenzen/` – Lizenztexte der Schriften (SIL Open Font License)

## Stile geändert?

Die Seiten laden die Stile mit einer Versionsnummer (`seite.css?v=20261222`). Nach jeder Änderung in `assets/css/` die Nummer in allen HTML-Dateien erhöhen, sonst zeigen Browser noch eine Weile die alten Stile.

## Neues Buch aufnehmen

Umschlag (`cover/`, 900 × 1165), Beispielseiten (`seiten/`, 760 × 984), Vorschaubild (`vorschau/`, 1200 × 630) und Gratis-PDF anlegen, eine Buchseite nach dem Muster der anderen bauen und das Buch hier eintragen: Startseite (Regal, Buchkarte, Blick ins Buch, Gratis-Bilder), „Auch von Ole Buntspecht“ auf den anderen Buchseiten, Fußzeile aller Seiten, `sitemap.xml`.

## Ansehen

`index.html` im Browser öffnen. Alle Links und Bilder sind relativ, die Seite läuft also auch direkt von der Festplatte.

## Vor dem Online-Gang

**Datenschutzerklärung** in `datenschutz.html` ist ein Entwurf: vor dem Online-Gang prüfen lassen, zum Beispiel mit einem Datenschutz-Generator oder einer Fachperson. Wer Inhalte ergänzt, die Daten verarbeiten (Statistik, eingebettete Videos, Kontaktformular), muss sie dort nachtragen.

## Online stellen unter ole-buntspecht.de

Die Reihenfolge ist wichtig: erst die Domain bei GitHub eintragen, dann die DNS-Einträge beim Domain-Anbieter setzen.

1. **Domain bei GitHub bestätigen (empfohlen):** Oben rechts aufs Profilbild, **Settings**, links **Pages**, dann **Add a domain** und `ole-buntspecht.de` eingeben. GitHub zeigt einen TXT-Eintrag an. Den beim Domain-Anbieter anlegen und danach bei GitHub auf **Verify** klicken.
2. **Pages einschalten:** Im Repo **Settings**, links **Pages**. Bei **Source** „Deploy from a branch“, Branch `main`, Ordner `/ (root)`, **Save**. Darunter bei **Custom domain** `ole-buntspecht.de` eintragen und **Save**. GitHub legt dafür die Datei `CNAME` im Repo an.
3. **DNS beim Domain-Anbieter** für `ole-buntspecht.de`. Vorhandene A- und AAAA-Einträge für `@` (z. B. eine Parkseite des Anbieters) vorher löschen.

   | Typ | Name | Wert |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |
   | CNAME | www | coglabstudio.github.io |

4. **HTTPS:** Sobald GitHub das Zertifikat ausgestellt hat, in **Settings › Pages** „Enforce HTTPS“ anhaken. DNS-Änderungen können bis zu 24 Stunden dauern.

Das Repo ist öffentlich: Alles, was hier liegt, kann jeder sehen. Private Daten gehören nicht hierher.

## Hinweise

- Die Ausmalmotive und Titelbilder sind mit KI gestaltet und nachbearbeitet.
- Schriften: Grandstander, Fredoka und Nunito unter der SIL Open Font License, Lizenztexte in `lizenzen/`.
- Der Entwurf stammt von der Design-Fläche „Ole Buntspecht – Website-Entwurf“ und folgt dem Markenhandbuch „Ole Buntspecht“.
