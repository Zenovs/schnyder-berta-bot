/*
 * Berta – Sprachen.
 *
 * Die deutschen Texte stehen in inhalte.js. Für jede weitere Sprache gibt es
 * eine Datei im Ordner «sprachen» (fr.js, en.js). Dort stehen nur die Texte,
 * nicht die Zuordnung der Projekte. Fehlt eine Übersetzung, zeigt Berta den
 * deutschen Text.
 *
 * Welche Sprache gilt, liest Berta von der Seite ab:
 *   1. aus <html lang="fr-CH">
 *   2. sonst aus der Adresse (/fr/…, /en/…)
 *   3. sonst gilt die Standardsprache aus inhalte.js
 */
(function () {
  'use strict';

  // «fr-CH» → «fr»
  function kuerzel(text) {
    return String(text || '').toLowerCase().split(/[-_]/)[0];
  }

  function erkenne(einstellungen) {
    var sprachen = einstellungen.sprachen || { de: { pfad: '' } };
    var ausSeite = kuerzel(document.documentElement.getAttribute('lang'));
    if (sprachen[ausSeite]) return ausSeite;

    var pfad = window.location.pathname;
    var ausAdresse = Object.keys(sprachen).filter(function (code) {
      var vorsatz = sprachen[code].pfad;
      return vorsatz && (pfad === vorsatz || pfad.indexOf(vorsatz + '/') === 0);
    })[0];
    return ausAdresse || einstellungen.standardSprache || 'de';
  }

  // Teil der Adresse, den die Website vor die Seiten einer Sprache setzt: '' oder '/fr'
  function pfadVon(einstellungen, sprache) {
    var eintrag = (einstellungen.sprachen || {})[sprache];
    return (eintrag && eintrag.pfad) || '';
  }

  // https://…/projekte/ → https://…/fr/projekte/
  function mitPfad(adresse, einstellungen, sprache) {
    var vorsatz = pfadVon(einstellungen, sprache);
    if (!vorsatz || !adresse) return adresse;
    try {
      var ziel = new URL(adresse, window.location.href);
      ziel.pathname = vorsatz + ziel.pathname;
      return ziel.href;
    } catch (fehler) {
      return adresse;
    }
  }

  function gemischt(basis, zusatz) {
    var neu = {};
    Object.keys(basis || {}).forEach(function (name) { neu[name] = basis[name]; });
    Object.keys(zusatz || {}).forEach(function (name) { neu[name] = zusatz[name]; });
    return neu;
  }

  // Legt die Übersetzung über die deutschen Inhalte. Das Original bleibt unverändert.
  function uebersetze(inhalte, uebersetzung) {
    if (!uebersetzung) return inhalte;
    var u = uebersetzung;

    var projekte = {};
    Object.keys(inhalte.projekte).forEach(function (id) {
      projekte[id] = gemischt(inhalte.projekte[id], (u.projekte || {})[id]);
    });

    var profile = inhalte.profile.map(function (profil) {
      var uProfil = (u.profile || {})[profil.id] || {};
      var neu = gemischt(profil, { label: uProfil.label || profil.label, frage: uProfil.frage || profil.frage });
      neu.antworten = profil.antworten.map(function (antwort) {
        return gemischt(antwort, (uProfil.antworten || {})[antwort.id]);
      });
      return neu;
    });

    return {
      einstellungen: gemischt(inhalte.einstellungen, u.einstellungen),
      texte: gemischt(inhalte.texte, u.texte),
      projekte: projekte,
      profile: profile
    };
  }

  // Listet auf, was in einer Übersetzung noch fehlt (für uebersicht.html)
  function fehlende(inhalte, uebersetzung) {
    var u = uebersetzung || {};
    var liste = [];
    ['rolle', 'begruessung', 'begruessungKnopf', 'kontaktBetreff', 'kontaktText'].forEach(function (feld) {
      if (!(u.einstellungen || {})[feld]) liste.push('einstellungen.' + feld);
    });
    Object.keys(inhalte.texte).forEach(function (feld) {
      if (!(u.texte || {})[feld]) liste.push('texte.' + feld);
    });
    Object.keys(inhalte.projekte).forEach(function (id) {
      ['kategorie', 'geschichte'].forEach(function (feld) {
        if (!((u.projekte || {})[id] || {})[feld]) liste.push('projekte.' + id + '.' + feld);
      });
    });
    inhalte.profile.forEach(function (profil) {
      var uProfil = (u.profile || {})[profil.id] || {};
      ['label', 'frage'].forEach(function (feld) {
        if (!uProfil[feld]) liste.push('profile.' + profil.id + '.' + feld);
      });
      profil.antworten.forEach(function (antwort) {
        ['label', 'titel', 'text'].forEach(function (feld) {
          if (!((uProfil.antworten || {})[antwort.id] || {})[feld]) {
            liste.push('profile.' + profil.id + '.antworten.' + antwort.id + '.' + feld);
          }
        });
      });
    });
    return liste;
  }

  window.BertaSprache = {
    erkenne: erkenne,
    pfadVon: pfadVon,
    mitPfad: mitPfad,
    uebersetze: uebersetze,
    fehlende: fehlende
  };
})();
