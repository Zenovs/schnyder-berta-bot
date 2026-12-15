/*
 * Berta – der Schwarznasenagent von Schnydär.
 *
 * Ein kleines Fenster unten rechts: zwei Fragen zum Anklicken, danach zeigt
 * Berta ein passendes Projekt. Es gibt nichts einzutippen.
 *
 * Einbau:  <script src="…/src/berta.js" defer></script>
 *
 * Diese Datei steuert das Verhalten und das Aussehen des Fensters.
 *   - Inhalte (Fragen, Antworten, Projekte):  inhalte.js
 *   - Bertas Bild:                            ../assets/berta.webp
 *   - Platzhalter-Schaf, falls das Bild fehlt: schaf.js
 */
(function () {
  'use strict';

  if (window.Berta) return;

  var skript = document.currentScript;
  var basis = skript && skript.src ? skript.src.replace(/[^/]*$/, '') : '';

  /* ------------------------------------------------------------------ */
  /* Hilfen                                                             */
  /* ------------------------------------------------------------------ */

  function adresse(pfad) {
    try {
      return new URL(pfad, basis || document.baseURI).href;
    } catch (fehler) {
      return pfad;
    }
  }

  function ladeSkript(datei) {
    return new Promise(function (fertig, fehler) {
      var s = document.createElement('script');
      s.src = adresse(datei);
      s.onload = fertig;
      s.onerror = function () {
        fehler(new Error('Berta: ' + datei + ' konnte nicht geladen werden.'));
      };
      document.head.appendChild(s);
    });
  }

  function pruefeBild(src) {
    return new Promise(function (fertig) {
      var bild = new Image();
      bild.onload = function () { fertig(bild.naturalWidth > 0); };
      bild.onerror = function () { fertig(false); };
      bild.src = src;
    });
  }

  // Baut ein HTML-Element: h('button', { class: 'x', onclick: fn }, ['Text', kind])
  function h(tag, attribute, kinder) {
    var knoten = document.createElement(tag);
    Object.keys(attribute || {}).forEach(function (name) {
      var wert = attribute[name];
      if (wert === null || wert === undefined || wert === false) return;
      if (name.slice(0, 2) === 'on') {
        knoten.addEventListener(name.slice(2), wert);
      } else {
        knoten.setAttribute(name, wert === true ? '' : wert);
      }
    });
    (kinder || []).forEach(function (kind) {
      if (kind === null || kind === undefined || kind === false) return;
      knoten.appendChild(typeof kind === 'string' ? document.createTextNode(kind) : kind);
    });
    return knoten;
  }

  function ruhig() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function merke(schluessel, wert) {
    try { window.sessionStorage.setItem(schluessel, wert); } catch (fehler) { /* egal */ }
  }

  function gemerkt(schluessel) {
    try { return window.sessionStorage.getItem(schluessel); } catch (fehler) { return null; }
  }

  function zufall(liste) {
    return liste[Math.floor(Math.random() * liste.length)];
  }

  /* ------------------------------------------------------------------ */
  /* Die Figur: Bild oder gezeichneter Platzhalter                      */
  /* ------------------------------------------------------------------ */

  function mitBewegung(el) {
    el.addEventListener('animationend', function (ereignis) {
      if (ereignis.target === el || ereignis.target.parentNode === el) {
        el.removeAttribute('data-bewegung');
      }
    });
    return function bewege(art) {
      el.removeAttribute('data-bewegung');
      void el.offsetWidth; // Animation neu starten
      el.setAttribute('data-bewegung', art);
    };
  }

  function bildFigur(src) {
    var el = h('span', { class: 'figur figur-bild', 'data-stimmung': 'normal' }, [
      h('img', { src: src, alt: '', draggable: 'false' })
    ]);
    return {
      el: el,
      setze: function (stimmung) { el.setAttribute('data-stimmung', stimmung); },
      bewege: mitBewegung(el),
      schau: function () {},
      starte: function () {},
      stoppe: function () {}
    };
  }

  function zeichenFigur() {
    var schaf = window.BertaSchaf.erstelle();
    var el = h('span', { class: 'figur figur-zeichnung' });
    el.appendChild(schaf.el);
    return {
      el: el,
      setze: schaf.setze,
      bewege: schaf.bewege,
      schau: schaf.schau,
      starte: schaf.starteBlinzeln,
      stoppe: schaf.stoppeBlinzeln
    };
  }

  /* ------------------------------------------------------------------ */
  /* Aussehen                                                           */
  /* ------------------------------------------------------------------ */

  var STIL = [
    ':host {',
    '  all: initial;',
    '  --berta-tinte: #131411;',
    '  --berta-papier: #f5f5ee;',
    '  --berta-flaeche: #fffffa;',
    '  --berta-linie: #cdd1c4;',
    '  --berta-grau: #62645b;',
    '  --berta-gruen: #6cff00;',
    '  --berta-limette: #caff00;',
    '  --berta-rand-hell: rgba(245, 245, 238, 0.3);',
    '  --berta-wolle: #fffdf6;',
    '  --berta-wolle-schatten: #d9d7c9;',
    '  --berta-horn: #e6d3a3;',
    '  --berta-horn-schatten: #c9b47f;',
    '  --berta-gesicht-linie: #55574f;',
    '  --berta-zunge: #ff6f91;',
    '  --berta-glas: #0a0b09;',
    '  --berta-schrift: "Helvetica Neue", Helvetica, Arial, sans-serif;',
    '  --berta-schrift-titel: Archivo, "Helvetica Neue", Helvetica, Arial, sans-serif;',
    '  --berta-schrift-mono: Plex, "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;',
    '  --berta-abstand: 20px;',
    '  --berta-breite: 384px;',
    '  position: fixed;',
    '  right: var(--berta-abstand);',
    '  bottom: var(--berta-abstand);',
    '  z-index: 2147483000;',
    '  display: block;',
    '  max-width: calc(100vw - 2 * var(--berta-abstand));',
    '  font-family: var(--berta-schrift);',
    '  font-size: 16px;',
    '  line-height: 1.4;',
    '  color: var(--berta-tinte);',
    '  pointer-events: none;',
    '  -webkit-font-smoothing: antialiased;',
    '}',
    '*, *::before, *::after { box-sizing: border-box; }',
    '[hidden] { display: none !important; }',
    'button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: inherit; }',
    'a { color: inherit; }',
    ':focus { outline: none; }',
    ':focus-visible { outline: 3px solid var(--berta-gruen); outline-offset: 2px; box-shadow: 0 0 0 2px var(--berta-tinte); }',

    '.berta { display: flex; flex-direction: column; align-items: flex-end; }',
    '.berta > * { pointer-events: auto; }',
    '.reihe { display: flex; align-items: flex-end; justify-content: flex-end; gap: 6px; position: relative; z-index: 2; }',

    /* ---- Schaf-Knopf ---- */
    '.knopf { position: relative; display: block; width: 108px; height: 116px; flex: none; -webkit-tap-highlight-color: transparent; }',
    '.scheibe { position: absolute; left: 50%; bottom: 0; width: 88px; height: 88px; margin-left: -44px; border-radius: 50%; background: var(--berta-limette); border: 2px solid var(--berta-tinte); box-shadow: 3px 3px 0 var(--berta-tinte); outline: 1px solid var(--berta-rand-hell); transition: transform 0.25s ease; }',
    '.knopf:hover .scheibe { transform: scale(1.05); }',
    '.figur { position: absolute; left: 0; right: 0; bottom: 4px; display: flex; justify-content: center; align-items: flex-end; pointer-events: none; transform-origin: 50% 100%; }',
    '.figur-bild img { display: block; height: 112px; width: auto; max-width: none; transform-origin: 50% 100%; filter: drop-shadow(0 2px 0 rgba(19, 20, 17, 0.12)); }',
    '.figur-zeichnung { left: -6px; right: -6px; bottom: 2px; }',
    '.berta[data-offen] .reihe { margin-bottom: 10px; padding-right: 6px; }',

    /* ---- Sprechblase ---- */
    '.einladung { position: relative; width: 268px; max-width: calc(100vw - 2 * var(--berta-abstand) - 116px); margin-bottom: 26px; padding: 12px 14px 14px; background: var(--berta-papier); border: 2px solid var(--berta-tinte); box-shadow: 4px 4px 0 var(--berta-tinte); outline: 1px solid var(--berta-rand-hell); }',
    '.einladung::after { content: ""; position: absolute; right: -9px; bottom: 18px; width: 14px; height: 14px; background: var(--berta-papier); border-right: 2px solid var(--berta-tinte); border-top: 2px solid var(--berta-tinte); transform: rotate(45deg); }',
    '.einladung .wer { margin: 0 22px 4px 0; font-family: var(--berta-schrift-mono); font-size: 10px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--berta-grau); }',
    '.einladung .was { margin: 0 0 10px; font-family: var(--berta-schrift-titel); font-weight: 800; font-size: 17px; line-height: 1.18; }',
    '.einladung .weg { position: absolute; top: 4px; right: 4px; width: 28px; height: 28px; display: grid; place-items: center; font-size: 18px; line-height: 1; }',

    /* ---- Knöpfe ---- */
    '.haupt { display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; background: var(--berta-tinte); color: var(--berta-papier); font-weight: 700; font-size: 14.5px; text-decoration: none; transition: background 0.15s ease, color 0.15s ease; }',
    '.haupt:hover { background: var(--berta-gruen); color: var(--berta-tinte); }',
    '.leise { font-size: 13.5px; text-decoration: underline; text-underline-offset: 3px; padding: 6px 2px; }',
    '.leise:hover { text-decoration-thickness: 2px; }',

    /* ---- Mäh ---- */
    '.maeh { position: absolute; right: 14px; bottom: 122px; padding: 4px 9px; background: var(--berta-tinte); color: var(--berta-gruen); font-family: var(--berta-schrift-mono); font-size: 12px; white-space: nowrap; pointer-events: none; animation: berta-maeh 1.5s ease forwards; }',

    /* ---- Herzen ---- */
    '.herz { position: absolute; bottom: 70px; width: 18px; height: 16px; pointer-events: none; animation: berta-herz 1.3s ease-out forwards; }',
    '.herz path { fill: var(--berta-gruen); stroke: var(--berta-tinte); stroke-width: 1; }',

    /* ---- Fenster ---- */
    '.fenster { width: var(--berta-breite); max-width: 100%; display: flex; flex-direction: column; max-height: calc(100vh - 172px); max-height: calc(100dvh - 172px); background: var(--berta-papier); border: 2px solid var(--berta-tinte); box-shadow: 6px 6px 0 var(--berta-tinte); outline: 1px solid var(--berta-rand-hell); }',
    '.kopf { position: relative; padding: 16px 48px 16px 18px; background: var(--berta-tinte); color: var(--berta-papier); min-height: 84px; }',
    '.schritt { margin: 0 0 6px; font-family: var(--berta-schrift-mono); font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--berta-gruen); }',
    '.titel { margin: 0; font-family: var(--berta-schrift-titel); font-weight: 800; font-size: 24px; line-height: 1.1; letter-spacing: -0.01em; text-wrap: balance; }',
    '.zu { position: absolute; top: 14px; right: 8px; width: 32px; height: 32px; display: grid; place-items: center; color: var(--berta-papier); font-size: 20px; line-height: 1; }',
    '.zu:hover, .weg:hover { color: var(--berta-gruen); }',
    '.einladung .weg:hover { color: var(--berta-tinte); background: var(--berta-limette); }',
    '.inhalt { padding: 16px 18px 18px; overflow-y: auto; overscroll-behavior: contain; }',
    '.inhalt > :first-child { margin-top: 0; }',
    '.einleitung { margin: 0 0 14px; font-size: 15px; }',

    /* ---- Antworten ---- */
    '.antworten { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }',
    '.antwort { display: flex; align-items: center; width: 100%; min-height: 50px; padding: 9px 12px; background: var(--berta-flaeche); border: 1.5px solid var(--berta-tinte); font-weight: 700; font-size: 14.5px; line-height: 1.2; transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease; }',
    '.antwort:hover, .antwort:focus-visible { background: var(--berta-limette); transform: translate(-2px, -2px); box-shadow: 3px 3px 0 var(--berta-tinte); }',
    '.antwort:active { transform: translate(0, 0); box-shadow: none; }',

    /* ---- Nachdenken ---- */
    '.denken { display: flex; align-items: center; gap: 12px; min-height: 108px; margin: 0; font-size: 15px; }',
    '.punkte { display: inline-flex; gap: 4px; flex: none; }',
    '.punkte i { width: 8px; height: 8px; background: var(--berta-tinte); animation: berta-punkt 0.9s steps(1) infinite; }',
    '.punkte i:nth-child(2) { animation-delay: 0.3s; }',
    '.punkte i:nth-child(3) { animation-delay: 0.6s; }',

    /* ---- Match ---- */
    '.antworttext { margin: 0 0 14px; font-size: 15px; }',
    '.projekt { display: grid; grid-template-columns: 92px 1fr; gap: 4px 14px; align-items: start; padding: 14px 0; border-top: 1.5px solid var(--berta-tinte); border-bottom: 1.5px solid var(--berta-tinte); }',
    '.projektbild { grid-row: span 2; width: 92px; height: 76px; background: var(--berta-tinte); color: var(--berta-gruen); display: grid; place-items: center; font-family: var(--berta-schrift-mono); font-size: 22px; overflow: hidden; }',
    '.projektbild img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.marke { margin: 0 0 3px; font-family: var(--berta-schrift-mono); font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--berta-grau); }',
    '.projektname { margin: 0; font-family: var(--berta-schrift-titel); font-weight: 800; font-size: 18px; line-height: 1.15; }',
    '.kategorie { margin: 2px 0 0; font-size: 13px; color: var(--berta-grau); }',
    '.geschichte { grid-column: 1 / -1; margin: 8px 0 0; font-size: 14px; }',
    '.projektlink { grid-column: 1 / -1; justify-self: start; margin-top: 2px; font-size: 14px; font-weight: 700; text-underline-offset: 3px; }',
    '.projektlink:hover { background: var(--berta-limette); }',
    '.aktionen { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin-top: 16px; }',

    /* ---- Fuss ---- */
    '.fuss { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 6px 16px; border-top: 1px solid var(--berta-linie); min-height: 44px; }',
    '.fortschritt { display: inline-flex; gap: 4px; }',
    '.fortschritt i { width: 18px; height: 4px; background: var(--berta-linie); }',
    '.fortschritt i.erledigt { background: var(--berta-tinte); }',
    '.fuss .platz { min-width: 78px; }',
    '.fuss .platz:last-child { text-align: right; }',

    /* ---- Schmale Bildschirme ---- */
    '@media (max-width: 480px) {',
    '  :host { --berta-abstand: 10px; left: var(--berta-abstand); }',
    '  .fenster { width: 100%; max-height: calc(100vh - 128px); max-height: calc(100dvh - 128px); }',
    '  .knopf { width: 86px; height: 92px; }',
    '  .scheibe { width: 70px; height: 70px; margin-left: -35px; }',
    '  .figur-bild img { height: 88px; }',
    '  .einladung { max-width: calc(100vw - 2 * var(--berta-abstand) - 94px); margin-bottom: 18px; }',
    '  .maeh { bottom: 98px; }',
    '  .titel { font-size: 21px; }',
    '}',
    '@media (max-width: 340px) { .antworten { grid-template-columns: 1fr; } }',

    /* ---- Bewegung ---- */
    '@media (prefers-reduced-motion: no-preference) {',
    '  .fenster { animation: berta-auf 0.24s cubic-bezier(0.2, 0.8, 0.3, 1); transform-origin: 100% 0; }',
    '  .einladung { animation: berta-blase 0.32s cubic-bezier(0.2, 0.9, 0.3, 1.2); transform-origin: 100% 100%; }',
    '  .inhalt > * { animation: berta-rein 0.26s ease both; }',
    '  .figur-bild img { animation: berta-bild-atmen 3.6s ease-in-out infinite; }',
    '  .knopf:hover .figur-bild:not([data-bewegung]) { transform: translateY(-3px); transition: transform 0.2s ease; }',
    '  .figur-bild[data-bewegung="huepfen"] { animation: berta-bild-huepfen 0.46s cubic-bezier(0.3, 0.7, 0.4, 1) 1; }',
    '  .figur-bild[data-bewegung="jubeln"] { animation: berta-bild-jubeln 0.9s cubic-bezier(0.3, 0.7, 0.4, 1) 1; }',
    '  .figur-bild[data-bewegung="nicken"] { animation: berta-bild-nicken 0.5s ease-in-out 1; }',
    '  .figur-bild[data-bewegung="wackeln"] { animation: berta-bild-wackeln 0.7s ease-in-out 1; }',
    '  .figur-bild[data-stimmung="denken"]:not([data-bewegung]) { animation: berta-bild-denken 1.1s ease-in-out infinite; }',
    '}',
    '@media (prefers-reduced-motion: reduce) { .maeh, .herz { animation-duration: 0.01s; } }',

    '@keyframes berta-auf { from { opacity: 0; transform: translateY(10px) scale(0.97); } to { opacity: 1; transform: none; } }',
    '@keyframes berta-blase { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: none; } }',
    '@keyframes berta-rein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }',
    '@keyframes berta-punkt { 0%, 100% { opacity: 0.2; } 33% { opacity: 1; } }',
    '@keyframes berta-maeh { 0% { opacity: 0; transform: translateY(6px); } 15%, 75% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-8px); } }',
    '@keyframes berta-herz { 0% { opacity: 0; transform: translate(0, 0) scale(0.4); } 15% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--drift, 0px), -92px) scale(1.15); } }',
    '@keyframes berta-bild-atmen { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.012, 0.985); } }',
    '@keyframes berta-bild-huepfen { 0% { transform: translateY(0) scale(1, 1); } 18% { transform: translateY(0) scale(1.06, 0.9); } 50% { transform: translateY(-12px) scale(0.97, 1.05); } 82% { transform: translateY(0) scale(1.04, 0.94); } 100% { transform: translateY(0) scale(1, 1); } }',
    '@keyframes berta-bild-jubeln { 0% { transform: translateY(0) scale(1, 1); } 12% { transform: translateY(0) scale(1.08, 0.88); } 32% { transform: translateY(-20px) scale(0.96, 1.06) rotate(-6deg); } 50% { transform: translateY(0) scale(1.06, 0.92); } 68% { transform: translateY(-11px) scale(0.98, 1.04) rotate(5deg); } 86% { transform: translateY(0) scale(1.03, 0.96); } 100% { transform: translateY(0) scale(1, 1); } }',
    '@keyframes berta-bild-nicken { 0%, 100% { transform: rotate(0deg); } 40% { transform: rotate(-5deg) translateY(2px); } 70% { transform: rotate(2deg); } }',
    '@keyframes berta-bild-wackeln { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-7deg); } 55% { transform: rotate(6deg); } 80% { transform: rotate(-3deg); } }',
    '@keyframes berta-bild-denken { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }'
  ].join('\n');

  var HERZ_PFAD = 'M3 0h3v3h3V0h3v3h3v6h-3v3H9v3H6v-3H3V9H0V3h3z';

  /* ------------------------------------------------------------------ */
  /* Das Widget                                                         */
  /* ------------------------------------------------------------------ */

  function baue(inhalte, figur, zusatzStil) {
    var ein = inhalte.einstellungen;
    var txt = inhalte.texte;

    var zustand = {
      offen: false,
      schritt: 'profil', // profil → antwort → denken → match
      profil: null,
      antwort: null
    };
    var denkUhr = null;
    var beruehrt = false;

    var wirt = document.createElement('berta-bot');
    var wurzel = wirt.attachShadow({ mode: 'open' });
    wurzel.appendChild(h('style', {}, [STIL + '\n' + (zusatzStil || '')]));

    /* ---- Gerüst ---- */

    var einladung = h('aside', { class: 'einladung', 'aria-label': 'Einladung von ' + ein.name, hidden: true }, [
      h('button', { class: 'weg', type: 'button', 'aria-label': 'Einladung schliessen', onclick: einladungWeg }, ['×']),
      h('p', { class: 'wer' }, [ein.name + ' · ' + ein.rolle]),
      h('p', { class: 'was' }, [ein.begruessung]),
      h('button', { class: 'haupt', type: 'button', onclick: function () { oeffne(); } }, [ein.begruessungKnopf])
    ]);

    var knopf = h('button', {
      class: 'knopf', type: 'button',
      'aria-label': txt.oeffnen, 'aria-expanded': 'false',
      onclick: schafGeklickt
    }, [h('span', { class: 'scheibe' })]);
    knopf.appendChild(figur.el);

    var reihe = h('div', { class: 'reihe' }, [einladung, knopf]);

    var schrittZeile = h('p', { class: 'schritt' });
    var titel = h('h2', { class: 'titel', id: 'berta-titel', tabindex: '-1' });
    var inhalt = h('div', { class: 'inhalt', 'aria-live': 'polite' });
    var zurueckKnopf = h('button', { class: 'leise', type: 'button', onclick: zurueck });
    var neuKnopf = h('button', { class: 'leise', type: 'button', onclick: neuStarten }, [txt.neuStarten]);
    var strich1 = h('i');
    var strich2 = h('i');

    var fenster = h('section', {
      class: 'fenster', role: 'dialog', 'aria-labelledby': 'berta-titel', hidden: true
    }, [
      h('header', { class: 'kopf' }, [
        schrittZeile,
        titel,
        h('button', { class: 'zu', type: 'button', 'aria-label': txt.schliessen, onclick: function () { schliesse(true); } }, ['×'])
      ]),
      inhalt,
      h('footer', { class: 'fuss' }, [
        h('span', { class: 'platz' }, [zurueckKnopf]),
        h('span', { class: 'fortschritt', 'aria-hidden': 'true' }, [strich1, strich2]),
        h('span', { class: 'platz' }, [neuKnopf])
      ])
    ]);

    var huelle = h('div', { class: 'berta' }, [reihe, fenster]);
    wurzel.appendChild(huelle);

    /* ---- Meldungen nach aussen (für Auswertung) ---- */

    function melde(name, daten) {
      wirt.dispatchEvent(new CustomEvent('berta:' + name, {
        detail: daten || {}, bubbles: true, composed: true
      }));
    }

    function auswahl() {
      var projektId = zustand.antwort ? zustand.antwort.projekt : null;
      return {
        profil: zustand.profil ? zustand.profil.id : null,
        profilLabel: zustand.profil ? zustand.profil.label : null,
        antwort: zustand.antwort ? zustand.antwort.label : null,
        projekt: projektId,
        projektName: projektId && inhalte.projekte[projektId] ? inhalte.projekte[projektId].name : null
      };
    }

    /* ---- Öffnen, schliessen ---- */

    // Lässt das Schaf vom alten an den neuen Platz gleiten statt zu springen
    function gleite(aendern) {
      if (ruhig() || !knopf.animate) {
        aendern();
        return;
      }
      var vorher = knopf.getBoundingClientRect();
      aendern();
      var nachher = knopf.getBoundingClientRect();
      var dx = vorher.left - nachher.left;
      var dy = vorher.top - nachher.top;
      if (!dx && !dy) return;
      knopf.animate(
        [{ transform: 'translate(' + dx + 'px, ' + dy + 'px)' }, { transform: 'none' }],
        { duration: 360, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' }
      );
    }

    function oeffne() {
      if (zustand.offen) return;
      beruehrt = true;
      gleite(function () {
        zustand.offen = true;
        einladung.hidden = true;
        fenster.hidden = false;
        huelle.setAttribute('data-offen', '');
        knopf.setAttribute('aria-expanded', 'true');
        knopf.setAttribute('aria-label', ein.name);
        zeige();
      });
      figur.bewege('huepfen');
      titel.focus({ preventScroll: true });
      melde('offen');
    }

    function schliesse(fokusZurueck) {
      if (!zustand.offen) return;
      if (denkUhr) {
        // Mitten im Nachdenken geschlossen: beim nächsten Öffnen direkt das Ergebnis
        clearTimeout(denkUhr);
        denkUhr = null;
        zustand.schritt = 'match';
      }
      gleite(function () {
        zustand.offen = false;
        fenster.hidden = true;
        huelle.removeAttribute('data-offen');
        knopf.setAttribute('aria-expanded', 'false');
        knopf.setAttribute('aria-label', txt.oeffnen);
      });
      figur.setze('normal');
      if (fokusZurueck) knopf.focus({ preventScroll: true });
      melde('zu');
    }

    function einladungWeg() {
      einladung.hidden = true;
      beruehrt = true;
      merke('berta-einladung-weg', '1');
      knopf.focus({ preventScroll: true });
    }

    function schafGeklickt() {
      if (!zustand.offen) {
        oeffne();
        return;
      }
      figur.bewege('huepfen');
      sage(zufall(txt.maeh));
    }

    function sage(text) {
      var alt = reihe.querySelector('.maeh');
      if (alt) alt.remove();
      var blase = h('span', { class: 'maeh', 'aria-hidden': 'true' }, [text]);
      blase.addEventListener('animationend', function () { blase.remove(); });
      reihe.appendChild(blase);
    }

    function herzen() {
      if (ruhig()) return;
      for (var i = 0; i < 6; i++) {
        (function (nummer) {
          var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('viewBox', '-1 -1 17 17');
          svg.setAttribute('class', 'herz');
          svg.setAttribute('aria-hidden', 'true');
          var pfad = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          pfad.setAttribute('d', HERZ_PFAD);
          svg.appendChild(pfad);
          svg.style.right = (30 + Math.random() * 70) + 'px';
          svg.style.setProperty('--drift', (Math.random() * 44 - 22) + 'px');
          svg.style.animationDelay = (nummer * 90) + 'ms';
          svg.addEventListener('animationend', function () { svg.remove(); });
          reihe.appendChild(svg);
        })(i);
      }
    }

    /* ---- Schritte ---- */

    function waehleProfil(profil) {
      zustand.profil = profil;
      zustand.antwort = null;
      zustand.schritt = 'antwort';
      figur.bewege('nicken');
      zeige(true);
      melde('profil', auswahl());
    }

    function waehleAntwort(antwort) {
      zustand.antwort = antwort;
      melde('antwort', auswahl());
      if (ruhig()) {
        zeigeMatch();
        return;
      }
      zustand.schritt = 'denken';
      figur.setze('denken');
      zeige(true);
      denkUhr = setTimeout(function () {
        denkUhr = null;
        zeigeMatch();
      }, 750);
    }

    function zeigeMatch() {
      zustand.schritt = 'match';
      figur.setze('herz');
      figur.bewege('jubeln');
      herzen();
      zeige(true);
      melde('match', auswahl());
    }

    function zurueck() {
      if (zustand.schritt === 'profil') {
        schliesse(true);
        return;
      }
      if (denkUhr) {
        clearTimeout(denkUhr);
        denkUhr = null;
      }
      zustand.schritt = zustand.schritt === 'match' || zustand.schritt === 'denken' ? 'antwort' : 'profil';
      figur.setze('normal');
      zeige(true);
    }

    function neuStarten() {
      if (denkUhr) {
        clearTimeout(denkUhr);
        denkUhr = null;
      }
      zustand.schritt = 'profil';
      zustand.profil = null;
      zustand.antwort = null;
      figur.setze('normal');
      figur.bewege('wackeln');
      zeige(true);
      melde('neu');
    }

    /* ---- Anzeige ---- */

    function antwortListe(eintraege, beiKlick) {
      return h('ul', { class: 'antworten' }, eintraege.map(function (eintrag) {
        return h('li', {}, [
          h('button', {
            class: 'antwort', type: 'button',
            onclick: function () { beiKlick(eintrag); }
          }, [eintrag.label])
        ]);
      }));
    }

    function projektKarte(id) {
      var projekt = inhalte.projekte[id];
      if (!projekt) return null;

      var kuerzel = projekt.name.replace(/[^A-Za-zÄÖÜäöü ]/g, '').split(' ').filter(Boolean)
        .slice(0, 2).map(function (wort) { return wort.charAt(0).toUpperCase(); }).join('');
      var bildFeld = h('div', { class: 'projektbild', 'aria-hidden': 'true' }, [kuerzel]);
      if (ein.bilderOrdner) {
        var bild = h('img', { alt: '', loading: 'lazy' });
        bild.addEventListener('load', function () {
          bildFeld.textContent = '';
          bildFeld.appendChild(bild);
        });
        bild.src = adresse(ein.bilderOrdner + id + (ein.bilderEndung || '.webp'));
      }

      return h('article', { class: 'projekt' }, [
        bildFeld,
        h('div', {}, [
          h('p', { class: 'marke' }, [txt.ausDerWerkstatt]),
          h('h3', { class: 'projektname' }, [projekt.name]),
          h('p', { class: 'kategorie' }, [projekt.kategorie])
        ]),
        h('p', { class: 'geschichte' }, [projekt.geschichte]),
        projekt.pfad ? h('a', {
          class: 'projektlink',
          href: ein.projekteAdresse + projekt.pfad,
          target: '_blank', rel: 'noopener',
          onclick: function () { melde('projekt', auswahl()); }
        }, [txt.projektAnsehen + ' →']) : null
      ]);
    }

    function mailAdresse() {
      var wahl = auswahl();
      var text = (ein.kontaktText || '')
        .replace('{profil}', wahl.profilLabel || '')
        .replace('{antwort}', wahl.antwort || '')
        .replace('{projekt}', wahl.projektName || '');
      return 'mailto:' + ein.kontaktMail +
        '?subject=' + encodeURIComponent(ein.kontaktBetreff || '') +
        '&body=' + encodeURIComponent(text);
    }

    function zeige(fokus) {
      var teile = [];

      if (zustand.schritt === 'profil') {
        schrittZeile.textContent = txt.schritt1;
        titel.textContent = txt.frage1;
        teile.push(h('p', { class: 'einleitung' }, [txt.frage1Text]));
        teile.push(antwortListe(inhalte.profile, waehleProfil));
      } else if (zustand.schritt === 'antwort') {
        schrittZeile.textContent = txt.schritt2;
        titel.textContent = txt.frage2;
        teile.push(h('p', { class: 'einleitung' }, [zustand.profil.frage]));
        teile.push(antwortListe(zustand.profil.antworten, waehleAntwort));
      } else if (zustand.schritt === 'denken') {
        schrittZeile.textContent = txt.schrittMatch;
        titel.textContent = zustand.antwort.label;
        teile.push(h('p', { class: 'denken' }, [
          h('span', { class: 'punkte', 'aria-hidden': 'true' }, [h('i'), h('i'), h('i')]),
          txt.denken
        ]));
      } else {
        schrittZeile.textContent = txt.schrittMatch;
        titel.textContent = zustand.antwort.titel;
        teile.push(h('p', { class: 'antworttext' }, [zustand.antwort.text]));
        teile.push(projektKarte(zustand.antwort.projekt));
        teile.push(h('div', { class: 'aktionen' }, [
          h('a', {
            class: 'haupt', href: mailAdresse(),
            onclick: function () { melde('kontakt', auswahl()); }
          }, [txt.kontaktKnopf]),
          ein.kontaktSeite ? h('a', {
            class: 'leise', href: ein.kontaktSeite, target: '_blank', rel: 'noopener',
            onclick: function () { melde('kontaktseite', auswahl()); }
          }, [txt.kontaktLink]) : null
        ]));
      }

      inhalt.textContent = '';
      teile.forEach(function (teil) { if (teil) inhalt.appendChild(teil); });
      inhalt.scrollTop = 0;

      zurueckKnopf.textContent = zustand.schritt === 'profil' ? txt.spaeter : txt.zurueck;
      neuKnopf.hidden = zustand.schritt === 'profil';
      strich1.className = zustand.schritt !== 'profil' ? 'erledigt' : '';
      strich2.className = zustand.schritt === 'match' ? 'erledigt' : '';

      if (fokus) titel.focus({ preventScroll: true });
    }

    /* ---- Tastatur, Blick, Einladung ---- */

    wirt.addEventListener('keydown', function (ereignis) {
      if (ereignis.key === 'Escape' && zustand.offen) {
        ereignis.stopPropagation();
        schliesse(true);
      }
    });

    // Das gezeichnete Schaf schaut dem Mauszeiger nach
    var blickGeplant = false;
    window.addEventListener('pointermove', function (ereignis) {
      if (blickGeplant) return;
      blickGeplant = true;
      window.requestAnimationFrame(function () {
        blickGeplant = false;
        var feld = knopf.getBoundingClientRect();
        var dx = (ereignis.clientX - (feld.left + feld.width / 2)) / 260;
        var dy = (ereignis.clientY - (feld.top + feld.height / 3)) / 220;
        figur.schau(Math.max(-1, Math.min(1, dx)), Math.max(-1, Math.min(1, dy)));
      });
    }, { passive: true });

    // Beliebige Elemente der Seite können Berta öffnen: <a data-berta-oeffnen>
    document.addEventListener('click', function (ereignis) {
      var ziel = ereignis.target && ereignis.target.closest ? ereignis.target.closest('[data-berta-oeffnen]') : null;
      if (!ziel) return;
      ereignis.preventDefault();
      oeffne();
    });

    document.body.appendChild(wirt);
    figur.starte();
    zeige();

    if (!gemerkt('berta-einladung-weg') && ein.einladungNachMs >= 0) {
      setTimeout(function () {
        if (beruehrt || zustand.offen) return;
        einladung.hidden = false;
        figur.bewege('wackeln');
        melde('einladung');
      }, ein.einladungNachMs);
    }

    return {
      oeffnen: oeffne,
      schliessen: function () { schliesse(false); },
      neuStarten: neuStarten,
      element: wirt
    };
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                              */
  /* ------------------------------------------------------------------ */

  var warteschlange = [];
  window.Berta = {
    oeffnen: function () { warteschlange.push('oeffnen'); },
    schliessen: function () {},
    neuStarten: function () {}
  };

  function wennBereit(los) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', los);
    } else {
      los();
    }
  }

  function starte() {
    var inhalteDa = window.BERTA_INHALTE ? Promise.resolve() : ladeSkript('inhalte.js');
    inhalteDa.then(function () {
      var inhalte = window.BERTA_INHALTE;
      var bildAdresse = inhalte.einstellungen.schafBild ? adresse(inhalte.einstellungen.schafBild) : '';
      return (bildAdresse ? pruefeBild(bildAdresse) : Promise.resolve(false)).then(function (bildDa) {
        if (bildDa) return { figur: bildFigur(bildAdresse), stil: '' };
        var schafDa = window.BertaSchaf ? Promise.resolve() : ladeSkript('schaf.js');
        return schafDa.then(function () {
          return { figur: zeichenFigur(), stil: window.BertaSchaf.STIL };
        });
      }).then(function (teile) {
        var berta = baue(inhalte, teile.figur, teile.stil);
        window.Berta = berta;
        if (warteschlange.length) berta.oeffnen();
      });
    }).catch(function (fehler) {
      if (window.console) console.error(fehler);
    });
  }

  wennBereit(starte);
})();
