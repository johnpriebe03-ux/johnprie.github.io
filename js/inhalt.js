/* =========================================================
   💌  HIER SCHREIBST DU DEINE TEXTE REIN  💌
   =========================================================
   Das ist die einzige Datei, die du bearbeiten musst.

   - "titel" ist die Überschrift im Türchen (darf leer sein: "")
   - "text"  ist dein Text. Zeilenumbrüche gehen mit \n
             oder du nutzt `Backticks` statt "Anführungszeichen",
             dann kannst du ganz normal Enter drücken.
   - "bild"  (optional) Pfad zu einem Foto im Ordner bilder/,
             z. B. "bilder/tag12.jpg". Sonst einfach weglassen.

   ACHTUNG bei Anführungszeichen im Text: Benutze im Text
   lieber „deutsche“ oder 'einfache' Anführungszeichen,
   oder nimm gleich `Backticks` für den ganzen Text.
   ========================================================= */

const EINSTELLUNGEN = {
  // Wie sie oben auf der Seite angesprochen wird
  empfaengerin: "Schatz",

  // Dein Name für den Gruß unten
  absender: "Dein Liebster",

  // Das Jahr des Kalenders (Türchen öffnen sich ab dem 1.12. dieses Jahres)
  jahr: 2026,

  // Kleiner Text unter der Überschrift
  untertitel: "24 kleine Türchen voller Liebe – eins für jeden Tag bis Weihnachten",
};

const TUERCHEN = {
  1:  { titel: "Tag 1", text: "Hier kommt dein Text für den 1. Dezember hin." },
  2:  { titel: "Tag 2", text: "Hier kommt dein Text für den 2. Dezember hin." },
  3:  { titel: "Tag 3", text: "Hier kommt dein Text für den 3. Dezember hin." },
  4:  { titel: "Tag 4", text: "Hier kommt dein Text für den 4. Dezember hin." },
  5:  { titel: "Tag 5", text: "Hier kommt dein Text für den 5. Dezember hin." },
  6:  { titel: "Nikolaus 🎅", text: "Hier kommt dein Text für den 6. Dezember hin." },
  7:  { titel: "Tag 7", text: "Hier kommt dein Text für den 7. Dezember hin." },
  8:  { titel: "Tag 8", text: "Hier kommt dein Text für den 8. Dezember hin." },
  9:  { titel: "Tag 9", text: "Hier kommt dein Text für den 9. Dezember hin." },
  10: { titel: "Tag 10", text: "Hier kommt dein Text für den 10. Dezember hin." },
  11: { titel: "Tag 11", text: "Hier kommt dein Text für den 11. Dezember hin." },

  // 💍 JAHRESTAG – dieses Türchen ist besonders hervorgehoben
  12: {
    titel: "Happy Jahrestag 💕",
    text: `Hier kommt dein Text zum Jahrestag hin.

Du kannst hier auch mehrere Absätze schreiben,
einfach mit Enter – weil der Text in Backticks steht.`,
    // bild: "bilder/jahrestag.jpg",
  },

  13: { titel: "Tag 13", text: "Hier kommt dein Text für den 13. Dezember hin." },
  14: { titel: "Tag 14", text: "Hier kommt dein Text für den 14. Dezember hin." },
  15: { titel: "Tag 15", text: "Hier kommt dein Text für den 15. Dezember hin." },
  16: { titel: "Tag 16", text: "Hier kommt dein Text für den 16. Dezember hin." },
  17: { titel: "Tag 17", text: "Hier kommt dein Text für den 17. Dezember hin." },
  18: { titel: "Tag 18", text: "Hier kommt dein Text für den 18. Dezember hin." },
  19: { titel: "Tag 19", text: "Hier kommt dein Text für den 19. Dezember hin." },
  20: { titel: "Tag 20", text: "Hier kommt dein Text für den 20. Dezember hin." },
  21: { titel: "Tag 21", text: "Hier kommt dein Text für den 21. Dezember hin." },
  22: { titel: "Tag 22", text: "Hier kommt dein Text für den 22. Dezember hin." },
  23: { titel: "Tag 23", text: "Hier kommt dein Text für den 23. Dezember hin." },

  // 🎄 WEIHNACHTEN – dieses Türchen ist besonders hervorgehoben
  24: {
    titel: "Frohe Weihnachten 🎄",
    text: `Hier kommt dein Text für Heiligabend hin.

Frohe Weihnachten, mein Schatz!`,
    // bild: "bilder/weihnachten.jpg",
  },
};
