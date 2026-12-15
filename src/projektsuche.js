/*
 * Berta – Projektsuche auf der Website.
 *
 * Berta liest die Projektübersicht der Website (schnyder-werbung.ch/projekte)
 * und sucht darin Projekte, die zur Auswahl passen. So kennt sie neue Projekte,
 * sobald sie auf der Website stehen. Niemand muss sie hier nachtragen.
 *
 * Wonach gesucht wird, steht in inhalte.js:
 *   - beim Profil unter «branche»  (Wörter im Projekttitel, z. B. 'gemeinde')
 *   - bei der Antwort unter «suche» (Stichwörter wie 'employer branding')
 *
 * Erreicht Berta die Website nicht (z. B. auf der Testseite), nimmt sie den
 * Schnappschuss aus website-projekte.js.
 */
(function () {
  'use strict';

  var SPEICHER = 'berta-website-projekte';
  var FRISCH_MS = 30 * 60 * 1000;
  var WARTEZEIT_MS = 6000;

  function schlicht(text) {
    return String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  // «Holzbau AG – Positionierung & Kampagnen» → Name und Untertitel
  function eintrag(pfad, titel, tags, adresse, bild, rang) {
    var ganz = String(titel || '').replace(/\s+/g, ' ').trim();
    var teile = ganz.split(/\s[–—-]\s/);
    return {
      pfad: pfad,
      titel: ganz,
      name: teile[0],
      untertitel: teile.slice(1).join(' – '),
      tags: tags || [],
      adresse: adresse,
      bild: bild || '',
      rang: rang
    };
  }

  // Die Website liefert jedes Bild in mehreren Grössen (srcset). Berta zeigt
  // es klein, also nimmt sie die kleinste Fassung ab 300 Pixeln Breite.
  function passendesBild(bild) {
    var kandidaten = (bild.getAttribute('srcset') || '').split(/,\s+/).map(function (teil) {
      var stuecke = teil.trim().split(/\s+/);
      return { adresse: stuecke[0], breite: parseInt(stuecke[1], 10) || 0 };
    }).filter(function (k) {
      return k.adresse && k.breite;
    }).sort(function (a, b) {
      return a.breite - b.breite;
    });
    var gross = kandidaten.filter(function (k) { return k.breite >= 300; });
    if (gross.length) return gross[0].adresse;
    if (kandidaten.length) return kandidaten[kandidaten.length - 1].adresse;
    return bild.getAttribute('src') || '';
  }

  // Liest die Projektkarten aus dem HTML der Übersichtsseite.
  // Eine Karte ist ein Link auf /projekte/… mit einer Überschrift darin.
  function lies(html, seitenAdresse) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var gesehen = {};
    var liste = [];
    Array.prototype.forEach.call(doc.querySelectorAll('a[href]'), function (link) {
      var treffer = (link.getAttribute('href') || '').match(/\/projekte\/([^\/?#]+)\/?$/);
      var kopf = link.querySelector('h1, h2, h3, h4');
      if (!treffer || !kopf || gesehen[treffer[1]]) return;
      gesehen[treffer[1]] = true;

      var tags = Array.prototype.map.call(link.querySelectorAll('li'), function (li) {
        return li.textContent.replace(/\s+/g, ' ').trim();
      }).filter(Boolean);

      var bild = link.querySelector('img[srcset], img[src]');
      var bildAdresse = '';
      var adresse = link.getAttribute('href');
      try {
        adresse = new URL(adresse, seitenAdresse).href;
        if (bild && passendesBild(bild)) bildAdresse = new URL(passendesBild(bild), seitenAdresse).href;
      } catch (fehler) { /* Adresse bleibt, wie sie ist */ }

      liste.push(eintrag(treffer[1], kopf.textContent, tags, adresse, bildAdresse, liste.length));
    });
    return liste;
  }

  function ausSchnappschuss(schnappschuss, projekteAdresse) {
    return ((schnappschuss && schnappschuss.projekte) || []).map(function (p, rang) {
      return eintrag(p.pfad, p.titel, p.tags, projekteAdresse + p.pfad, '', rang);
    });
  }

  // Sucht in der Liste die Projekte, die zu Profil und Antwort passen.
  // Punkte: 3, wenn die Branche im Titel steht. 3 für jedes Stichwort, das im
  // Titel steht (dort nennt die Website, worum es im Projekt ging), 1 für
  // jedes Stichwort, das nur in den Tags steht. Bei Gleichstand gewinnt das
  // Projekt mit mehr Stichwörtern im Titel, danach das, das auf der Website
  // weiter oben steht.
  function finde(liste, profil, antwort, optionen) {
    var opt = optionen || {};
    var branche = (profil && profil.branche) || [];
    var suche = (antwort && antwort.suche) || [];
    var kandidaten = opt.anzahlDurchsuchen > 0 ? liste.slice(0, opt.anzahlDurchsuchen) : liste;

    return kandidaten.map(function (projekt) {
      var titel = schlicht(projekt.titel);
      var tags = schlicht(projekt.tags.join(' | '));
      var brancheTreffer = branche.filter(function (wort) { return titel.indexOf(schlicht(wort)) !== -1; });
      var imTitel = suche.filter(function (wort) { return titel.indexOf(schlicht(wort)) !== -1; });
      var nurInTags = suche.filter(function (wort) {
        return imTitel.indexOf(wort) === -1 && tags.indexOf(schlicht(wort)) !== -1;
      });
      return {
        projekt: projekt,
        punkte: (brancheTreffer.length ? 3 : 0) + imTitel.length * 3 + nurInTags.length,
        thema: imTitel.length,
        treffer: brancheTreffer.concat(imTitel, nurInTags)
      };
    }).filter(function (k) {
      return k.punkte > 0 && k.projekt.pfad !== opt.ohne;
    }).sort(function (a, b) {
      return b.punkte - a.punkte || b.thema - a.thema || a.projekt.rang - b.projekt.rang;
    }).slice(0, opt.anzahlZeigen || 2);
  }

  function ausSpeicher() {
    try {
      var roh = JSON.parse(window.sessionStorage.getItem(SPEICHER) || 'null');
      if (roh && Date.now() - roh.zeit < FRISCH_MS && roh.liste && roh.liste.length) return roh.liste;
    } catch (fehler) { /* egal */ }
    return null;
  }

  function inSpeicher(liste) {
    try {
      window.sessionStorage.setItem(SPEICHER, JSON.stringify({ zeit: Date.now(), liste: liste }));
    } catch (fehler) { /* egal */ }
  }

  // Läuft Berta auf der Website selbst, fragt sie die Seite über die eigene
  // Adresse ab. Das vermeidet Ärger mit «www» und ohne «www».
  function abrufAdresse(seite) {
    try {
      var ziel = new URL(seite, window.location.href);
      var ohneWww = function (host) { return host.replace(/^www\./, ''); };
      if (ohneWww(ziel.hostname) === ohneWww(window.location.hostname)) {
        return window.location.origin + ziel.pathname;
      }
      return ziel.href;
    } catch (fehler) {
      return seite;
    }
  }

  // Holt die Projekte: zuerst von der Website, sonst aus dem Schnappschuss.
  // Antwort: { liste: [...], quelle: 'website' | 'schnappschuss' | 'keine' }
  function lade(konfig, projekteAdresse, holeSchnappschuss) {
    var gespeichert = ausSpeicher();
    if (gespeichert) return Promise.resolve({ liste: gespeichert, quelle: 'website' });

    var adresse = abrufAdresse(konfig.seite);
    var abbruch = window.AbortController ? new AbortController() : null;
    var uhr = abbruch ? setTimeout(function () { abbruch.abort(); }, WARTEZEIT_MS) : null;

    return window.fetch(adresse, { credentials: 'omit', signal: abbruch ? abbruch.signal : undefined })
      .then(function (antwort) {
        if (!antwort.ok) throw new Error('Status ' + antwort.status);
        return antwort.text();
      })
      .then(function (html) {
        var liste = lies(html, adresse);
        if (!liste.length) throw new Error('keine Projekte gefunden');
        inSpeicher(liste);
        return { liste: liste, quelle: 'website' };
      })
      .catch(function () {
        return Promise.resolve(holeSchnappschuss ? holeSchnappschuss() : null).then(function (schnappschuss) {
          var liste = ausSchnappschuss(schnappschuss, projekteAdresse);
          return { liste: liste, quelle: liste.length ? 'schnappschuss' : 'keine' };
        }).catch(function () {
          return { liste: [], quelle: 'keine' };
        });
      })
      .then(function (ergebnis) {
        if (uhr) clearTimeout(uhr);
        return ergebnis;
      });
  }

  window.BertaProjektsuche = {
    lies: lies,
    finde: finde,
    lade: lade,
    ausSchnappschuss: ausSchnappschuss
  };
})();
