/* =========================================================
   Adventskalender – Logik
   (Hier musst du normalerweise nichts ändern.)
   ========================================================= */
(function () {
  "use strict";

  const BESONDERE_TAGE = {
    12: "Jahrestag",
    24: "Heiligabend",
  };

  // Durcheinandergewürfelte Reihenfolge – wie bei einem echten Adventskalender
  const REIHENFOLGE = [7, 15, 24, 3, 19, 10, 22, 1, 12, 17, 5, 13, 9, 20, 2, 16, 8, 23, 11, 4, 18, 6, 21, 14];

  const DEKO = ["dackel", "lilie", "stern", "herz", "kugel", "zuckerstange", "lilie", "dackel", "schleife"];

  // ---- Vorschau-Modus: Link mit ?vorschau am Ende öffnet alle Türchen zum Testen ----
  const params = new URLSearchParams(location.search);
  const VORSCHAU = params.has("vorschau");
  // ?datum=2026-12-12 simuliert ein Datum (praktisch zum Testen)
  const simDatum = params.get("datum");

  const SPEICHER_SCHLUESSEL = "adventskalender-" + EINSTELLUNGEN.jahr + "-offen";

  function heute() {
    if (simDatum) {
      const [j, m, t] = simDatum.split("-").map(Number);
      if (j && m && t) return new Date(j, m - 1, t, 12);
    }
    return new Date();
  }

  function istFreigeschaltet(tag) {
    if (VORSCHAU) return true;
    const freigabe = new Date(EINSTELLUNGEN.jahr, 11, tag, 0, 0, 0);
    return heute() >= freigabe;
  }

  function istHeute(tag) {
    const h = heute();
    return h.getFullYear() === EINSTELLUNGEN.jahr && h.getMonth() === 11 && h.getDate() === tag;
  }

  // ---- Speicher (welche Türchen schon geöffnet wurden) ----
  function ladeOffene() {
    if (VORSCHAU) return new Set();
    try {
      return new Set(JSON.parse(localStorage.getItem(SPEICHER_SCHLUESSEL) || "[]"));
    } catch (e) {
      return new Set();
    }
  }
  function speichereOffene(set) {
    if (VORSCHAU) return;
    try {
      localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify([...set]));
    } catch (e) { /* egal */ }
  }
  const offene = ladeOffene();

  // ---- Texte oben/unten ----
  document.getElementById("empfaengerin").textContent = EINSTELLUNGEN.empfaengerin;
  document.getElementById("absender").textContent = EINSTELLUNGEN.absender;
  document.getElementById("untertitel").textContent = EINSTELLUNGEN.untertitel;
  document.title = "Adventskalender für " + EINSTELLUNGEN.empfaengerin + " 🎀";

  function zeigeCountdown() {
    const el = document.getElementById("countdown");
    const h = heute();
    const start = new Date(EINSTELLUNGEN.jahr, 11, 1);
    const heiligabend = new Date(EINSTELLUNGEN.jahr, 11, 24);
    const tageBis = (ziel) => Math.ceil((ziel - new Date(h.getFullYear(), h.getMonth(), h.getDate())) / 86400000);

    if (VORSCHAU) { el.textContent = "👀 Vorschau – alle Türchen offen"; return; }
    if (h < start) {
      const n = tageBis(start);
      el.textContent = n === 1 ? "Morgen geht's los! 🎀" : "Noch " + n + " Tage, dann geht's los 🎀";
    } else if (h < heiligabend) {
      const n = tageBis(heiligabend);
      el.textContent = n === 1 ? "Morgen ist Heiligabend! 🎄" : "Noch " + n + " Mal schlafen bis Heiligabend 🎄";
    } else if (h.getFullYear() === EINSTELLUNGEN.jahr && h.getMonth() === 11 && h.getDate() <= 26) {
      el.textContent = "Frohe Weihnachten! 🎄💕";
    } else {
      el.textContent = "";
    }
  }
  zeigeCountdown();

  if (VORSCHAU) {
    const b = document.createElement("div");
    b.className = "vorschau-banner";
    b.textContent = "Vorschau-Modus: Alle Türchen sind offen, nichts wird gespeichert. Für sie den Link ohne ?vorschau schicken!";
    document.body.appendChild(b);
  }

  // ---- Schnee & Herzchen ----
  (function schnee() {
    const box = document.querySelector(".schnee");
    const anzahl = window.innerWidth < 600 ? 22 : 40;
    for (let i = 0; i < anzahl; i++) {
      const f = document.createElement("span");
      const herz = Math.random() < 0.22;
      f.className = "flocke" + (herz ? " herz" : "");
      f.textContent = herz ? "♥" : (Math.random() < 0.5 ? "❄" : "•");
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = (herz ? 10 + Math.random() * 10 : 8 + Math.random() * 14) + "px";
      f.style.animationDuration = 9 + Math.random() * 12 + "s";
      f.style.animationDelay = -Math.random() * 20 + "s";
      box.appendChild(f);
    }
  })();

  // ---- Türchen bauen ----
  const kalender = document.getElementById("kalender");

  function svg(id, klasse) {
    return '<svg class="' + (klasse || "") + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }

  REIHENFOLGE.forEach(function (tag, index) {
    const besonders = BESONDERE_TAGE[tag];
    const deko = DEKO[(tag * 5) % DEKO.length];

    const tuer = document.createElement("div");
    tuer.className = "tuer tag-" + tag + (besonders ? " gross besonders" : "");
    tuer.dataset.tag = tag;

    let klappeInhalt;
    if (besonders) {
      klappeInhalt =
        '<span class="band"></span>' +
        '<span class="tuer-nummer">' + tag + "<small>" + besonders + "</small></span>" +
        (tag === 24
          ? svg("dackel", "tuer-deko dackel") + svg("stern", "tuer-deko lilie-links")
          : svg("lilie", "tuer-deko") + svg("herz", "tuer-deko lilie-links"));
    } else {
      klappeInhalt =
        '<span class="tuer-nummer">' + tag + "</span>" +
        svg(deko, "tuer-deko " + deko);
    }

    const innenIcon = besonders ? (tag === 24 ? "dackel" : "herz") : (deko === "dackel" ? "dackel" : deko);

    tuer.innerHTML =
      '<div class="tuer-innen">' +
        svg(innenIcon) +
        (besonders ? '<span class="funkeln">✨</span>' : "") +
        '<span class="lesen">Tag ' + tag + " ♥</span>" +
      "</div>" +
      '<button class="tuer-klappe muster-' + (index % 6) + '" aria-label="Türchen ' + tag + (besonders ? " – " + besonders : "") + '">' +
        klappeInhalt +
      "</button>" +
      (besonders ? svg("schleife", "besonders-schleife") : "");

    aktualisiereZustand(tuer, tag);

    tuer.querySelector(".tuer-klappe").addEventListener("click", function () { klickTuer(tuer, tag); });
    tuer.querySelector(".tuer-innen").addEventListener("click", function () { zeigeInhalt(tag); });

    kalender.appendChild(tuer);
  });

  function aktualisiereZustand(tuer, tag) {
    tuer.classList.toggle("gesperrt", !istFreigeschaltet(tag));
    tuer.classList.toggle("heute", istHeute(tag) && !VORSCHAU);
    tuer.classList.toggle("offen", offene.has(tag));
  }

  // ---- Klick auf ein Türchen ----
  function klickTuer(tuer, tag) {
    if (!istFreigeschaltet(tag)) {
      tuer.classList.remove("wackeln");
      void tuer.offsetWidth;
      tuer.classList.add("wackeln");
      const freigabe = new Date(EINSTELLUNGEN.jahr, 11, tag);
      const h = heute();
      const n = Math.ceil((freigabe - new Date(h.getFullYear(), h.getMonth(), h.getDate())) / 86400000);
      hinweis(
        n === 1
          ? "Nur noch einmal schlafen! 💕"
          : "Psst… Türchen " + tag + " darfst du erst in " + n + " Tagen öffnen 🐾"
      );
      return;
    }
    offene.add(tag);
    speichereOffene(offene);
    tuer.classList.add("offen");
    const r = tuer.getBoundingClientRect();
    konfetti(r.left + r.width / 2, r.top + r.height / 2, BESONDERE_TAGE[tag] ? 34 : 16);
    setTimeout(function () { zeigeInhalt(tag); }, 650);
  }

  // ---- Popup ----
  const popup = document.getElementById("popup");
  let letzterFokus = null;

  function zeigeInhalt(tag) {
    const daten = TUERCHEN[tag] || { titel: "Tag " + tag, text: "" };
    letzterFokus = document.activeElement;

    document.getElementById("popup-tag").textContent =
      tag + ". Dezember" + (BESONDERE_TAGE[tag] ? " · " + BESONDERE_TAGE[tag] : "");
    document.getElementById("popup-titel").textContent = daten.titel || "";
    document.getElementById("popup-text").textContent = daten.text || "";

    const bild = document.getElementById("popup-bild");
    if (daten.bild) {
      bild.src = daten.bild;
      bild.alt = daten.titel || "Bild zu Tag " + tag;
      bild.hidden = false;
    } else {
      bild.hidden = true;
      bild.removeAttribute("src");
    }

    popup.classList.toggle("besonders", !!BESONDERE_TAGE[tag]);
    popup.hidden = false;
    document.body.style.overflow = "hidden";
    popup.querySelector(".popup-karte").scrollTop = 0;
    popup.querySelector(".popup-x").focus();

    if (BESONDERE_TAGE[tag]) {
      setTimeout(function () { konfetti(window.innerWidth / 2, window.innerHeight / 3, 40); }, 200);
    }
  }

  function schliessePopup() {
    popup.hidden = true;
    document.body.style.overflow = "";
    if (letzterFokus) letzterFokus.focus();
  }
  popup.querySelectorAll("[data-schliessen]").forEach(function (el) {
    el.addEventListener("click", schliessePopup);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !popup.hidden) schliessePopup();
  });

  // ---- Konfetti ----
  function konfetti(x, y, anzahl) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const zeichen = ["💕", "💖", "✨", "❄️", "🎀", "🌸", "⭐"];
    for (let i = 0; i < anzahl; i++) {
      const k = document.createElement("span");
      k.className = "konfetti";
      k.textContent = zeichen[Math.floor(Math.random() * zeichen.length)];
      k.style.left = x + "px";
      k.style.top = y + "px";
      const winkel = Math.random() * Math.PI * 2;
      const weite = 80 + Math.random() * 160;
      k.style.setProperty("--dx", Math.cos(winkel) * weite + "px");
      k.style.setProperty("--dy", Math.sin(winkel) * weite - 60 + "px");
      k.style.setProperty("--rot", (Math.random() * 360 - 180) + "deg");
      k.style.animationDelay = Math.random() * 0.15 + "s";
      document.body.appendChild(k);
      setTimeout(function () { k.remove(); }, 1900);
    }
  }

  // ---- Hinweis-Bläschen ----
  let hinweisTimer;
  function hinweis(text) {
    const el = document.getElementById("hinweis");
    el.textContent = text;
    el.classList.add("sichtbar");
    clearTimeout(hinweisTimer);
    hinweisTimer = setTimeout(function () { el.classList.remove("sichtbar"); }, 2600);
  }

  // Um Mitternacht automatisch neue Türchen freischalten, falls die Seite offen bleibt
  setInterval(function () {
    document.querySelectorAll(".tuer").forEach(function (t) {
      aktualisiereZustand(t, Number(t.dataset.tag));
    });
    zeigeCountdown();
  }, 60000);
})();
