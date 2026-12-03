# Havis auf der Haar – Webseite

Eine Jekyll-Seite für GitHub Pages. GitHub baut sie automatisch, sobald Dateien hochgeladen werden. Programmierkenntnisse braucht man dafür nicht: Alle Inhalte stehen in einfachen Textdateien (Markdown).

## 1. Online stellen

Die Seite liegt im Repository `joriskahle007/havi` und wird von GitHub Pages aus dem Branch `main` gebaut. Jede Änderung, die dort landet, ist nach etwa einer Minute online.

Erreichbar unter: https://havis-aufderhaar.de

### Domain havis-aufderhaar.de verknüpfen

1. Beim Domain-Anbieter die DNS-Einträge setzen:
   - `havis-aufderhaar.de`: vier **A-Einträge** auf `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (bestehende A/AAAA-Einträge entfernen)
   - `www.havis-aufderhaar.de`: **CNAME** auf `joriskahle007.github.io`
2. Im Repository unter **Settings → Pages → Custom domain** `havis-aufderhaar.de` eintragen und, sobald verfügbar, **Enforce HTTPS** anhaken.
3. In `_config.yml` setzen: `url: "https://havis-aufderhaar.de"` und `baseurl: ""`.

## Verwaltungsbereich (ohne IT-Kenntnisse)

Inhalte lassen sich bequem im Browser pflegen, auch am Handy: **https://havis-aufderhaar.de/admin** (leitet weiter zu Pages CMS).

Dort gibt es diese Bereiche:

| Bereich | Wofür |
|---|---|
| **Tagebuch** | Das Wichtigste: Überschrift, Datum, Text und Fotos. „Für den ganzen Wurf?“ → Wurftagebuch und bei allen Welpen des Wurfs. „Oder für einzelne Welpen?“ → nur bei diesen Welpen. Beides leer → Hummel. |
| **Welpen** | Jeden Welpen einmal anlegen: Name, Wurf, Geschlecht, Foto … |
| **Würfe** | Einmal pro Wurf: Buchstabe, Status, Vater, Geburtstag |
| **Hummel** | Foto, Text, Fotoalbum |
| **Unsere Zucht** | Verein, Untersuchungen, Abgabealter, was der Welpe mitbekommt, Aufzucht |

Nach dem Speichern ist die Änderung nach etwa einer Minute auf der Seite.

**Einmalige Einrichtung (Repository-Besitzer):**
1. https://app.pagescms.org öffnen und **mit GitHub anmelden**.
2. Die Pages-CMS-App für das Repository `havi` installieren, wenn danach gefragt wird.
3. Das Projekt `havi` öffnen. Unter **Collaborators → Invite collaborator** weitere Personen per E-Mail einladen. Sie brauchen **kein** GitHub-Konto und melden sich über einen Link in der E-Mail an.

Die Oberfläche von Pages CMS ist englisch, alle Felder sind aber deutsch beschriftet.

**Fotos:** Große Handyfotos werden nach dem Hochladen automatisch auf 1800 Pixel verkleinert. Dabei werden auch die Metadaten entfernt, also auch der GPS-Standort, an dem das Foto aufgenommen wurde. Das erledigt die GitHub Action `.github/workflows/fotos-verkleinern.yml`.

## Welpen

Jeder Welpe ist eine eigene Datei in `_welpen/` (z. B. `_welpen/A-Amy.md`) und hat eine eigene Seite. Darauf stehen Foto, Steckbrief, ein Text über den Welpen und alle **Neuigkeiten**, in denen er ausgewählt wurde (Feld `welpen:` im Tagebucheintrag). Das Alter wird automatisch aus dem Geburtstag des Wurfs berechnet: „12. Lebenstag, 2. Lebenswoche“ und später „5 Monate alt“.

Optional, nur direkt in der Datei: eine Gewichtsliste

```yaml
gewichte:
  - { datum: 2027-04-01, gramm: 180 }
  - { datum: 2027-04-08, gramm: 360 }
```

## 2. Erst einmal anpassen

| Datei | Was |
|---|---|
| `_config.yml` | Name der Seite, Ort, E-Mail, Telefon, Verein |
| `hummel.md` | Hummels Geschichte, Steckbrief, Gesundheit, Chronik, Fotoalbum |
| `_wuerfe/a.md` | Der A-Wurf |
| `impressum.md`, `datenschutz.md` | **Pflicht in Deutschland.** Adresse eintragen, Texte prüfen |
| `kontakt.md` | Text für Welpenanfragen |

Alle Stellen mit `TODO` oder `……` sind Platzhalter.

## 3. Tagebucheintrag schreiben

1. Die Vorlage `_drafts/vorlage-tagebuch.md` nach `_posts/` kopieren.
2. Umbenennen nach dem Muster **`JJJJ-MM-TT-titel.md`**, z. B. `2027-04-07-zweite-lebenswoche.md`. Das Datum im Dateinamen ist das Datum des Eintrags.
3. Titel, Text und Fotos eintragen. Mit `wurf: A` erscheint der Eintrag zusätzlich auf der Seite des A-Wurfs, und ab dem Geburtstag wird automatisch der Lebenstag bzw. die Lebenswoche angezeigt („12. Lebenstag, 2. Lebenswoche“).

Fotos aus den Einträgen landen automatisch auch auf der Seite **Fotos**.

## 4. Fotos

- Fotos in `assets/bilder/` ablegen, am besten mit einem Ordner pro Eintrag oder Wurf, z. B. `assets/bilder/tagebuch/2027-04-07/01.jpg`.
- **Vorher verkleinern!** Etwa 1600 Pixel an der langen Seite und 200 bis 400 KB pro Foto reichen völlig. Handyfotos mit 5 MB machen die Seite langsam. GitHub erlaubt insgesamt etwa 1 GB.
- Dateinamen ohne Leerzeichen und Umlaute: `hummel-garten.jpg` statt `Hummel im Garten.JPG`.
- Solange `datei: ""` leer ist, zeigt die Seite einen Platzhalter „Foto folgt“.

## 5. Neuer Wurf

`_wuerfe/a.md` kopieren, z. B. nach `_wuerfe/b.md`, und `buchstabe: B` setzen. Der Wurf erscheint dann automatisch im Alphabet, in der Übersicht und auf der Startseite (immer der neueste).

Status des Wurfs (`status:`):

| Wert | Anzeige |
|---|---|
| `geplant` | In Planung |
| `erwartet` | Welpen erwartet |
| `geboren` | Die Welpen sind da |
| `abgeschlossen` | Alle ausgezogen |

Status der Welpen (in der Welpen-Datei): `verfuegbar`, `reserviert`, `vergeben`, `bleibt`.
Halsbandfarben: rot, blau, hellblau, grün, hellgrün, gelb, orange, lila, rosa, türkis, braun, schwarz, weiß, grau.

## 6. Lokale Vorschau (optional)

Man braucht Ruby. Dann:

```
bundle install
bundle exec jekyll serve
```

und `http://localhost:4000` öffnen.

## Aufbau

```
_config.yml        Einstellungen
_data/             Menü
_layouts/          Seitenvorlagen (grund, seite, hund, wurf, eintrag)
_includes/         Bausteine (Kopf, Fuß, Galerie, Alphabet …)
_wuerfe/           eine Datei pro Wurf
_welpen/           eine Datei pro Welpe
.pages.yml         Einstellungen für den Verwaltungsbereich
admin/             Weiterleitung zur Verwaltung
_posts/            Tagebucheinträge
_drafts/           Vorlagen, werden nicht veröffentlicht
assets/            CSS, JavaScript, Schriften, Bilder
```

Die Schriften (Instrument Serif, Newsreader, IBM Plex Mono, alle unter der SIL Open Font License) liegen direkt auf der Seite. Es werden keine externen Dienste, Cookies oder Tracker eingebunden.
