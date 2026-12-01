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
  empfaengerin: "Mausi",

  // Dein Name für den Gruß unten
  absender: "Macker",

  // Das Jahr des Kalenders (Türchen öffnen sich ab dem 1.12. dieses Jahres)
  jahr: 2026,

  // Kleiner Text unter der Überschrift
  untertitel: "24 kleine Türchen voller Liebe für meine Prinzessin - eine kleine Notiz für jeden Tag.",
};

const TUERCHEN = {
  1:  { titel: "Tag 1", text: "Heute startest du mit etwas das den Christmasspirit einbringt." }, //Christbaumkugel
  2:  { titel: "Tag 2", text: "Heute eine kleine Lektüre xoxo." }, //buch softcover
  3:  { titel: "Tag 3", text: "Für schlechte Zeiten." }, // Was süßes - Haribo
  4:  { titel: "Tag 4", text: "Ein kleiner Energizer für deinen nächsten Lauf" }, //Ein kleiner Energizer für deinen nächsten Lauf
  5:  { titel: "Tag 5", text: "Heute etwas, was genau so wie Döner - 'Schöner' macht." }, //DOONails
  6:  { titel: "Nikolaus 🎅", text: "Ein kleines Schleifchen, dass dich und deinen SCHMUCK begleitet." }, //Schmuckteller
  7:  { titel: "Tag 7", text: "Heute etwas für dein schönes Haar." }, //Knekki
  8:  { titel: "Tag 8", text: "Bisschen Entspannung und Pflege schadet nie." }, //Gesichtsmaske 1
  9:  { titel: "Tag 9", text: "nom nom." }, //Snack Haferdings
  10: { titel: "Tag 10", text: "Mein Bambi." }, //SEIFE
  11: { titel: "Tag 11", text: "Ein Glück konnte ich den anderen nicht finden." }, //Koro Riegel

  // 💍 JAHRESTAG – dieses Türchen ist besonders hervorgehoben //maybe SUDOKU + DATE!!!!
  12: {
    titel: "Happy 2 Jahre Prinzessin 💕",
    text: `Ich würde wahrscheinlich zuerst die Verpackung öffnen und dann hier lesen. :D

    Natürlich symbolisch für unsere gemeinsame Zeit und unseren Spielspaß findest du was entsprechendes :3
    Leni, die Zeit ist irgendwie so schnell vergangen und ich habe "kein Problem" damit - dann verbringen wir noch mehr miteinander :3
    Ich bin dankbar für das was wir hatten, haben und haben werden. 
    Ich freue mich auf unseren weiteren gemeinsamen Weg und auch sehr auf die Zeit in der du in Wien bist - Näher beieinander, öfter beieinander. 
    Das nächste Jahr wir wieder besonders, so wie all unsere Zeit zusammen und ich kanns kaum erwarten.
    Es wird sicher viele Herausforderungen geben, aber nicht was wir gemeinsam nicht meistern können.
    Miteinander schaffen wir alles!! <3 

    Leider können wir diesen Tag nicht gemeinsam verbringen, aber dafür erwartet dich im Frühjahr, wenn du in Wien bist, ein "Date weekend",
    wo wir den ganzen Spaß nachholen. Ich lade dich hiermit zu einem schönen Dinner (Datum tbd.) im romantischen Wien ein.
    Weitere Infos folgen wenn die Zeit näher rückt 💕.
    
    Ich liebe dich mein Schatz und freu mich auf dich xoxoxoxooxoxoxoxoxo 💕`,
    // bild: "bilder/jahrestag.jpg",
  },

  13: { titel: "Tag 13", text: "Etwas womit du deine schönen Erinnerungen festhalten kannst." }, //Etwas womit du deine schönen Erinnerungen festhalten kannst //Aufsteller
  14: { titel: "Tag 14", text: "Weil eins nicht genug ist." }, //Buch Hardcover
  15: { titel: "Tag 15", text: "💅🏻💅🏻💅🏻." }, //anderen beiden Gesichtsmasken
  16: { titel: "Tag 16", text: "Die Sekte." }, //Zerup
  17: { titel: "Tag 17", text: "Heute etwas, was du eigentlich täglich benutzt nur in einer anderen Ausführung." }, //ZINK SPRAY
  18: { titel: "Tag 18", text: "Spielspaß (Damit du mal Roter König checkst)." }, //CABO
  19: { titel: "Tag 19", text: "Heute etwas, was für mein organisiertes Mädchen A&O ist." }, //Kalender
  20: { titel: "Tag 20", text: "Damit du für das gestrige auch was eintragen kannst. (Ich hoffe du hast es noch nicht)" }, //Stift
  21: { titel: "Tag 21", text: "nom nom nom." }, //Schoki Himberren
  22: { titel: "Tag 22", text: "Ich hoffe er schmeckt." }, //CHAI
  23: { titel: "Tag 23", text: "Zum Stressabbau." }, //Dumplings - ka xD

  // 🎄 WEIHNACHTEN – dieses Türchen ist besonders hervorgehoben
  24: {
    titel: "Merry Christmas Mausi 🎄",
    text: `Unser zweites Weihnachten ^zusammen^!!!
    Ich hoffe dir gefällt was Santa gebracht hat :) (Emmi ist Santa, also nachfragen xD)
    Happy to do Christmas & New Years again with you xoxo

Frohe Weihnachten, meine Mausi!

(ich glaube ich hab die Nummerierung verkackt :o)`,
    // bild: "bilder/weihnachten.jpg",
  },
};
