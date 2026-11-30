# 🎀 Adventskalender

Ein kleiner, rosa Adventskalender mit 24 Türchen, Dackeln, Lilien und Schleifchen.
Der 12. (Jahrestag) und der 24. (Heiligabend) sind besonders hervorgehoben.

## ✏️ Texte eintragen

Du musst nur **eine Datei** bearbeiten: `js/inhalt.js`

- Oben bei `EINSTELLUNGEN` trägst du ihren Kosenamen, deinen Namen und das Jahr ein.
- Darunter bei `TUERCHEN` steht für jeden Tag ein `titel` und ein `text`.
- Für mehrere Zeilen schreibst du den Text in \`Backticks\` statt in "Anführungszeichen".
- Fotos (optional): Leg das Bild in den Ordner `bilder/` und schreib beim Tag z. B.
  `bild: "bilder/tag12.jpg"` dazu.

## 👀 Testen

- Den Link mit **`?vorschau`** am Ende öffnen, z. B. `https://deinname.github.io/adventskalender/?vorschau`.
  Dann sind alle Türchen offen und nichts wird gespeichert.
- Mit **`?datum=2026-12-12`** simulierst du einen bestimmten Tag.
- **Ihr schickst du den normalen Link ohne diese Zusätze.**

## 🚀 Mit GitHub Pages veröffentlichen

1. Auf [github.com](https://github.com) einloggen und oben rechts **+ → New repository** wählen.
2. Namen eingeben (z. B. `adventskalender`), **Public** auswählen und auf **Create repository** klicken.
3. Auf der leeren Repo-Seite auf **„uploading an existing file“** klicken und den *Inhalt* dieses Ordners
   (index.html, css/, js/, bilder/, …) per Drag & Drop hineinziehen. Danach **Commit changes**.
4. Im Repo auf **Settings → Pages** gehen. Dort bei *Source* **Deploy from a branch** wählen, dann
   Branch **main** und Ordner **/ (root)** einstellen und auf **Save** klicken.
5. Nach 1–2 Minuten ist die Seite unter `https://DEIN-GITHUB-NAME.github.io/adventskalender/` erreichbar.

Änderungen an Texten später einfach direkt auf GitHub machen: `js/inhalt.js` öffnen, auf den Stift ✏️ klicken
und speichern. Nach ungefähr einer Minute ist die Änderung online.

## ℹ️ Gut zu wissen

- Die Türchen gehen nach dem Datum auf ihrem Gerät auf (ab 0:00 Uhr am jeweiligen Tag).
- Welche Türchen sie schon geöffnet hat, merkt sich ihr Browser.
- Die Texte stehen im Quelltext der Seite. Wer technisch neugierig ist, könnte also vorab spicken. 😉
