# langer-photo.de

Portfolio-Seite von Robin Langer, Fotograf in Leipzig. Eine einzige Seite aus reinem HTML, CSS und JavaScript, ohne Build-Schritt, ohne Cookies, ohne Tracking.

**Es gibt nur diese eine Version.** Alles, was Besucher sehen, kommt aus diesem Repository (Branch `main`) und wird über GitHub Pages unter https://www.langer-photo.de ausgeliefert. Ein Push auf `main` ist nach ein bis drei Minuten live. Der frühere Link auf claude.ai zeigt nur noch einen Hinweis mit Knopf zu dieser Seite (eine automatische Weiterleitung blockiert Claude dort) und wird nicht mehr gepflegt. Links in Instagram, TikTok und anderswo besser direkt auf https://www.langer-photo.de setzen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | die ganze Seite: Texte, Gestaltung, Skripte, Fotoliste, Impressum und Datenschutz |
| `img/` | Fotos als WebP: `pNN.webp` (1800 px) und `pNN-t.webp` (900 px Vorschau) |
| `og.jpg` | Bild für Link-Vorschauen (WhatsApp, Instagram, Google) |
| `sitemap.xml`, `robots.txt` | für Suchmaschinen |
| `CNAME` | Domain für GitHub Pages (`www.langer-photo.de`) |
| `googlefbd1f1a1989dd713.html` | Bestätigung für die Google Search Console. Nicht löschen, sonst verliert die Property die Bestätigung |
| `galerie/` | Kundengalerie (eigenes Projekt von Robin, hat mit dem Rest nichts zu tun) |
| `tools/add_photos.py` | neue Fotos hinzufügen |
| `tools/formular-empfang.gs` | Google-Skript, das Anfragen aus dem Formular in Robins Postfach legt |
| `fonts/` | Schriften „Syne“, „Manrope“ und „Cardo“ (Cardo nur für die Stile Blumen und Schnörkel im Instagram-Dialog), selbst gehostet (variable WOFF-Dateien, nur lateinische Zeichen) samt Lizenztexten (SIL Open Font License). Hauptseite, Kundengalerie und Admin laden sie von hier, nicht von Google Fonts |
| `404.html` | Eigene „Seite nicht gefunden“-Seite (GitHub Pages liefert sie automatisch) |
| `favicon.ico`, `favicon.svg`, `icon-192.png`, `apple-touch-icon.png` | Symbol für Browser-Tab, Google-Suchergebnis und iPhone-Homescreen (gold mit dunklem „R / L“ in Syne). Muss als echte Datei eingebunden sein, Google liest keine Icons, die direkt im HTML stehen (`data:`). Neu erzeugen: aus `fonts/Syne-VF.woff`, Weight 800 |
| `manifest.webmanifest`, `sw.js`, `offline.html`, `icon-512.png`, `icon-maskable-*.png` | App-Version (PWA), siehe Abschnitt „App-Version“ |

## App-Version (PWA)

Die Seite lässt sich als App auf dem Handy installieren (eigenes Symbol, Vollbild, ohne Browserleiste). Es ist keine Store-App: Die App lädt immer die aktuelle Seite von GitHub Pages. Wer etwas an der Seite ändert und pusht, sieht es auch in der installierten App beim nächsten Öffnen, Neuinstallieren ist nie nötig.

- **Installieren:** Android/Chrome: Menü > „App installieren“ (erscheint nur, wenn der Browser es anbietet) oder Browser-Menü > „App installieren“. iPhone/iPad: Menü > „App installieren“ zeigt die Anleitung (Safari > Teilen > „Zum Home-Bildschirm“). In der installierten App ist der Menüpunkt ausgeblendet.
- **`manifest.webmanifest`:** Name, Farben, Symbole, Kurzbefehle (Anfrage, Kundengalerie).
- **`sw.js` (Service Worker):** Online kommt alles frisch aus dem Netz, Seiten werden beim Server nachgefragt. Nur ohne Netz wird die zuletzt gesehene Version gezeigt, sonst `offline.html`. `/galerie/` und fremde Adressen (Google-Skript, Cloudflare) laufen am Service Worker vorbei und werden nie gespeichert. `VERSION` nur erhöhen, wenn sich `sw.js` selbst ändert.
- **Symbole:** `icon-512.png` (wie `icon-192.png`), `icon-maskable-192.png` und `-512.png` (Schriftzug kleiner, damit Android ihn rund oder als Tropfen zuschneiden kann). Erzeugt aus `favicon.svg` mit `rsvg-convert`.

## Instagram-Post aus der Kundengalerie

In jeder Kundengalerie gibt es den Knopf **Instagram-Post** (und in der Auswahlleiste **Insta-Post**). Daraus wird im Browser ein fertiges Carousel im Format 4:5 (1080 × 1350 px, höchstens 20 Slides): Cover, Einzelbilder, versetzte Paare, groß/klein, Panoramen über zwei Slides und gestapelte Querformate. Kein Bild wird beschnitten. Code: `galerie/insta.js`.

- Reihenfolge: ausgewählte Bilder in der Reihenfolge, in der sie angetippt wurden, ohne Auswahl alle (höchstens 36). Das erste ist das Cover, es lässt sich im Dialog wechseln.
- Stile (seit 21.11.): Im Dialog wählt man **Gold**, **Blumen**, **Blumen s/w**, **Schnörkel**, **Schnörkel s/w** oder **Nacht**, dazu Hell oder Dunkel. Welcher Stil vorgewählt ist, hängt von der Art der Galerie ab (Admin): Clubabend → Nacht, Event und Abiball → Schnörkel, Geburtstag, Shooting und ältere Galerien → Blumen. Alle Stile zeichnen im Browser auf ein Canvas, nichts wird hochgeladen.
  - **Gold:** goldener Rahmen, versetzt hinter jedem Foto, Ecken-Winkel wie im Sucher, Lichtschein, Filmkorn, Fußzeile mit Haarlinie und Rauten, Cover-Text in Syne mit Glanzsternen.
  - **Blumen:** weißer Papierrand mit Schatten um jedes Foto, gezeichnete Ranken, Blüten und Blätter (Sträuße in den Ecken, Ranken an den Rändern, Sträuße in freien Flächen), kursive Schrift Cardo, Zweige links und rechts vom Cover-Text.
  - **Schnörkel:** Doppelrahmen mit Eck-Schnörkeln um jedes Foto, Rahmenlinie mit eingekerbten Ecken um die ganze Slide, Zierstücke (Fleurons) in freien Flächen und in der Fußzeile, Cover-Text in Cardo-Versalien.
  - **Blumen s/w** und **Schnörkel s/w:** dieselben Zeichnungen, aber einfarbig und ohne Lichtschein: Schwarz auf hellem Grund, Weiß auf dunklem (Hell/Dunkel wechselt die Farbe). Ruhiger und aufgeräumter als die farbigen Stile. Sie werden nie automatisch vorgewählt.
  - **Nacht:** Lichtflecken, Lichtstreifen, Staub, Neon-Rahmen in Pink und Cyan, Glanzsterne an den Foto-Ecken, Sternbild und Sternschnuppe in freien Flächen, Cover-Text mit Neon-Schein.
  - Panoramen laufen nahtlos über die Kante (Rahmen, Ranken, Linien, Lichtschein), Ecken-Verzierungen sitzen nur außen. Der Credit „FOTOS · LANGER-PHOTO.DE“ steht in jedem Stil und lässt sich nicht abschalten. Eine Seitenzahl („01 / 05“) gibt es seit dem 21.11. nicht mehr; unten rechts bleibt nur der Pfeil zum Weiterwischen (auf der letzten Slide ein kleines Zeichen).
  - Code: `galerie/insta-stile.js` (ein Block pro Stil mit `behind`, `mat`, `front`), Anordnung und Dialog in `galerie/insta.js`. `blumenStyle` und `schnoerkelStyle` sind Fabriken mit Farbpalette, daher ist eine neue Farbvariante nur eine Palette (so entstehen die s/w-Fassungen). Neuen Stil ergänzen: Block in `styles` anlegen und in `order` eintragen, bei Bedarf Schriften in `fonts` des Stils nennen. Verzierungen liegen hinter den Fotos oder in freien Flächen (`spot()`), nie auf einem Foto. Die Zufallswerte hängen an Seed und Slide-Nummer, daher sehen Vorschau und gespeicherte Datei gleich aus.
- Geometrie: Fotos samt Rahmen bleiben im Sicherheitsrand (`MX`, `TOP`, `BOT`, beim Cover mit Text zusätzlich `CT` für den Titel), damit nichts mit Verzierungen oder Fußzeile kollidiert. Wer ein Layout, eine Konstante oder einen Stil ändert, prüft das mit zufälligen Bildlisten über `GalerieInsta._plan` (kein Foto außerhalb, keine Überlappung) und mit `GalerieInsta._render` und einfarbigen Test-Fotos (im Foto-Rechteck darf kein fremder Pixel liegen).
- Einstellbar: Text auf dem Cover, Stil, dunkler (Standard) oder heller Hintergrund, „Neu anordnen“ für eine andere Aufteilung und andere Zufallsverzierungen.
- Speichern: am Handy über das Teilen-Menü (iPhone: „Bilder sichern“ legt sie in Fotos), am Computer als ZIP mit durchnummerierten Slides.
- Im Admin-Bereich öffnet **Instagram-Post** die Galerie direkt mit dem Dialog (Link mit `#k=…&ig=1`).
- Es wird nichts hochgeladen oder an fremde Server geschickt, der Datenschutztext bleibt gleich.

## Nachricht an den Kunden (Admin)

Beim Anlegen einer Galerie wählt Robin im Admin-Formular die **Art der Galerie**. Sie bestimmt den ersten Satz der kopierten Nachricht („Hallo! Die Bilder von deinem letzten Clubabend sind da 📸 …“). Zur Wahl stehen Shooting, Clubabend, Event, Geburtstag, Abiball und „Eigener Satz …“ (freier Text). Die zuletzt gewählte Art merkt sich der Browser (`galerie-kind` in localStorage).

- Neue Art ergänzen: eine Zeile im Array `KINDS` in `galerie/admin/index.html` (Schlüssel, Name in der Auswahl, erster Satz).
- Die Art steht verschlüsselt in den Galerie-Metadaten (`m.kind`, `m.intro`) und in der lokalen Liste. Der Titel steht nicht mehr im ersten Satz, er steht ohnehin auf der Galerieseite.
- Galerien ohne gespeicherte Art (vor dieser Änderung angelegt) behalten den alten Satz „Deine Fotos von „Titel“ sind fertig 📸“. Wer solchen Galerien über „Bilder hinzufügen“ Bilder ergänzt, speichert die Art mit (die Auswahl steht dort zunächst auf Shooting, bei Bedarf umstellen).
- Die Kundenseite (`galerie/index.html`) zeigt die Art nicht an und braucht keine Änderung.

## Neue Fotos hinzufügen

Am einfachsten: Fotos an Claude schicken, mit Kategorie und einem Satz Beschreibung pro Bild. Von Hand:

```
pip install pillow
python3 tools/add_photos.py --cat club  foto1.jpg="DJ am Pult im blauen Licht"  foto2.jpg="Gäste tanzen"
python3 tools/add_photos.py --new-cat "Hochzeiten" --first  hochzeit1.jpg="Brautpaar im Gegenlicht"
```

Das Werkzeug macht aus jedem Foto die große Fassung und die Vorschau, trägt es in die Fotoliste in `index.html` ein und setzt das Datum in `sitemap.xml`. Danach die Seite lokal ansehen (`python3 -m http.server`), committen, pushen.

Kategorien sind `geburtstag`, `club` und `c1792272530021` (Portraits). Pro Kategorie zeigt die Seite zuerst fünf Fotos, die übrigen öffnen sich über „Alle … Bilder ansehen“. Neue Fotos stehen am Ende ihrer Kategorie, mit `--first` am Anfang. Der Alt-Text (die Beschreibung in Anführungszeichen) ist wichtig für Google und Screenreader: ein Satz, der sagt, was zu sehen ist.

Die Startbilder oben auf der Seite stehen in `pdata` unter `hero` (Liste der Dateien, in dieser Reihenfolge). Umsortieren im Portfolio ändert sie nicht. Ohne `hero` nimmt die Seite die ersten acht Querformate der Fotoliste.

## Texte ändern

- Sprüche, Beschriftungen, Fehlermeldungen: im Skript `i18n-js` in `index.html`, Wörterbuch `UI`. Pro Eintrag Deutsch und Englisch.
- Untertitel und „Über mich“: im Block `pdata` (`texts`).
- Impressum und Datenschutz: als HTML im Dialog `dlg-impressum` / `dlg-datenschutz`. Die englische Fassung steht in den Listen `IMP` und `DSG` im selben Skript und **muss genauso viele Absätze haben wie die deutsche**, sonst bleibt die englische Ansicht deutsch.
- **Datenschutztext mitpflegen:** Sobald die Seite etwas Neues speichert (Local Storage, Cookies) oder einen fremden Server anspricht (Schrift, Karte, Video, Statistik, Einbettung), muss der Datenschutztext in beiden Sprachen angepasst werden. Neue oder geänderte Stellen stehen in `DSG` für Spanisch und Französisch zunächst auf Englisch.
- **E-Mail-Adresse ändern:** Die Adresse steht in `index.html` (Kontakt, Impressum, Datenschutz, Notlösung des Formulars, `mailNow`, Fotoliste `pdata`) und im Google-Skript `tools/formular-empfang.gs` bei `EMPFAENGER`. Zuerst überall ersetzen (Suchen und Ersetzen über die ganze Datei), dann das Skript neu bereitstellen, sonst landen Formular-Anfragen noch im alten Postfach. Aktuell: langer.photo.leipzig@gmail.com.
- **Schriften:** Die Schriften liegen in `fonts/` und werden in `index.html`, `galerie/index.html` und `galerie/admin/index.html` über `@font-face` (am Anfang des ersten `<style>`) und je ein `preload` im `<head>` eingebunden. Es gibt keine Anfrage an Google, deshalb steht im Datenschutztext nichts mehr zu Google Fonts. Eine andere Schrift braucht neue Dateien in `fonts/` (am besten WOFF2, nur Latin), angepasste `@font-face`-Zeilen in allen drei Dateien und einen Blick in den Datenschutzpunkt 4. Nie wieder einen `<link>` auf fonts.googleapis.com einbauen, sonst gehen Besucher-IPs an Google und der Datenschutztext stimmt nicht mehr. `404.html` nutzt nur Systemschriften. Ausnahme: „Cardo“ (Regular und Kursiv, `fonts/Cardo-*.woff`, Lizenz `fonts/OFL-Cardo.txt`) steht nur in `galerie/index.html`, ohne `preload`, und wird erst geladen, wenn ein Stil sie braucht.
- Sprachen: nur Deutsch und Englisch sind im Angebot (`OFFER`). Spanisch und Französisch sind im Code vorbereitet, aber nicht freigeschaltet.

## Anfrage-Formular

Der Besucher wählt Tag, Art, Dauer und so weiter, die Seite baut daraus eine fertige Nachricht. Wie sie bei Robin ankommt, steuert die Zeile `var ENDPOINT='';` am Anfang des Formular-Skripts in `index.html`:

- **`ENDPOINT` gesetzt (Normalfall):** Der Knopf „Anfrage abschicken“ sendet die Anfrage an ein kleines Google-Skript (`tools/formular-empfang.gs`), das sie als E-Mail in Robins Gmail-Postfach legt. Die Mail ist auf Deutsch, auch wenn der Besucher die Seite auf Englisch nutzt, und hat bei einer E-Mail-Adresse als Kontakt automatisch „Antworten“ an den Besucher. Klappt das Senden nicht (offline, Google-Fehler), zeigt die Seite die Ausweichwege E-Mail-Programm, Gmail, Kopieren und Instagram. Ein verstecktes Feld (`website`) fängt einfache Spam-Bots, das Skript begrenzt auf 20 Anfragen pro Stunde. Kontakt ist dann Pflichtfeld, sonst könnte Robin nicht antworten. Gibt der Besucher eine E-Mail-Adresse an, schickt das Skript ihm zusätzlich eine kurze Bestätigung (fester Text, zweisprachig, nichts aus der Anfrage; pro Adresse höchstens alle 6 Stunden, abschaltbar mit `BESTAETIGUNG = false` im Skript). Das steht auch in der Datenschutzerklärung.
- **`ENDPOINT` leer:** Die Seite verschickt nichts selbst. Der Besucher wählt E-Mail-Programm, Gmail, Kopieren oder Instagram (`ig.me/m/antifazkee`). Dann passt aber der Datenschutztext nicht mehr (Abschnitt 5 und 2 sagen, dass über einen Google-Dienst gesendet wird).

### Einmal einrichten

1. Im Google-Konto von Robin (robin.langer2007@gmail.com) https://script.google.com öffnen, „Neues Projekt“.
2. Den Inhalt von `tools/formular-empfang.gs` einfügen (vorhandenen Beispielcode vorher löschen), speichern, Projekt „langer-photo Anfragen“ nennen.
3. „Bereitstellen“ > „Neue Bereitstellung“ > Zahnrad > „Web-App“. Einstellungen: **Ausführen als: Ich**, **Zugriff: Jeder**. „Bereitstellen“.
4. Google fragt nach Zugriff: „Zugriff autorisieren“, Konto wählen, bei der Warnung „Google hat diese App nicht überprüft“ auf „Erweitert“ und „Zu … (unsicher)“ gehen, „Zulassen“. Die App darf nur E-Mails senden.
5. Die „Web-App-URL“ kopieren (`https://script.google.com/macros/s/…/exec`) und als `ENDPOINT` eintragen. Zum Prüfen die Adresse im Browser öffnen: Es muss `{"result":"ok", …}` erscheinen.
6. Ein Testformular auf der Live-Seite abschicken. Die Mail muss im Postfach ankommen (auch im Spam-Ordner nachsehen).

Nach einer Änderung am Skript: „Bereitstellen“ > „Bereitstellungen verwalten“ > Stift > Version „Neue Version“ > „Bereitstellen“. Eine **neue Bereitstellung** erzeugt eine neue Adresse, die dann wieder als `ENDPOINT` eingetragen werden muss.

## Prüfen vor dem Veröffentlichen

Seite lokal öffnen und durchklicken: Deutsch und Englisch umschalten, Galerie und Lightbox, Favoriten, Formular bis zur fertigen Nachricht, Impressum und Datenschutz in beiden Sprachen. Die Browser-Konsole darf keine Fehler zeigen.
