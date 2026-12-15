/*
 * Platzhalter-Schaf als 2D-Zeichnung (SVG).
 *
 * Das richtige Schaf ist das Bild assets/berta.webp. Diese Zeichnung erscheint
 * nur, wenn das Bild fehlt oder nicht geladen werden kann. berta.js lädt diese
 * Datei erst dann nach.
 *
 * Hier wird nur gezeichnet. Fragen, Antworten und Projekte stehen in inhalte.js,
 * das Verhalten des Fensters in berta.js.
 *
 * Das Schaf besteht aus einfachen Formen. Die Brillengläser sind kleine
 * Pixel-Bildschirme (5 x 4 Pixel). Was sie zeigen, steht unten in MUSTER.
 */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- Formen: hier lässt sich das Schaf umbauen ---------- */

  // Wollkugeln des Körpers: [x, y, Radius]
  var KOERPER = [
    [64, 98, 22], [84, 84, 24], [106, 88, 21], [114, 104, 18],
    [98, 112, 20], [76, 114, 19], [88, 100, 24]
  ];

  // Wollschopf auf dem Kopf
  var SCHOPF = [[52, 51, 10], [64, 46, 12.5], [76, 51, 10]];

  // Kleine Locken in der Wolle (SVG-Pfade)
  var LOCKEN = [
    'M92 84 a5 5 0 1 1 -6 5',
    'M112 98 a4.5 4.5 0 1 1 -5.5 4.5',
    'M82 108 a4.5 4.5 0 1 1 -5.5 4.5',
    'M102 114 a4 4 0 1 1 -5 4',
    'M66 44 a3.5 3.5 0 1 1 -4.5 3.5'
  ];

  // Beine: x-Position, alle gleich lang
  var BEINE = [58, 72, 94, 108];

  /* ---------- Pixel-Brille: 5 Spalten x 4 Zeilen, X = Pixel leuchtet ---------- */

  var MUSTER = {
    herz: [
      '.X.X.',
      'XXXXX',
      '.XXX.',
      '..X..'
    ],
    blinzeln: [
      '.....',
      '.....',
      '.XXX.',
      '.....'
    ],
    zwinkern: [
      '.....',
      '.X.X.',
      '..X..',
      '.....'
    ]
  };

  var PIXEL = 3;
  var SPALTEN = 5;
  var ZEILEN = 4;
  var GLAS_LINKS = { x: 44.5, y: 60 };
  var GLAS_RECHTS = { x: 68.5, y: 60 };

  /* ---------- Hilfen ---------- */

  function el(name, attribute, eltern) {
    var knoten = document.createElementNS(NS, name);
    for (var schluessel in attribute) {
      if (Object.prototype.hasOwnProperty.call(attribute, schluessel)) {
        knoten.setAttribute(schluessel, attribute[schluessel]);
      }
    }
    if (eltern) eltern.appendChild(knoten);
    return knoten;
  }

  // Zeichnet Wollkugeln mit gemeinsamer Aussenlinie: zuerst alle etwas grösser
  // in Schwarz, dann alle in Weiss darüber.
  function wolle(kugeln, eltern) {
    var gruppe = el('g', {}, eltern);
    kugeln.forEach(function (k) {
      el('circle', { cx: k[0], cy: k[1], r: k[2] + 2.6, class: 'linie' }, gruppe);
    });
    kugeln.forEach(function (k) {
      el('circle', { cx: k[0], cy: k[1], r: k[2], class: 'wolle' }, gruppe);
    });
    return gruppe;
  }

  function horn(pfad, eltern) {
    el('path', { d: pfad, class: 'horn-linie' }, eltern);
    el('path', { d: pfad, class: 'horn' }, eltern);
    el('path', { d: pfad, class: 'horn-rillen' }, eltern);
  }

  function glas(ursprung, eltern) {
    el('rect', {
      x: ursprung.x - 2, y: ursprung.y - 2,
      width: SPALTEN * PIXEL + 4, height: ZEILEN * PIXEL + 4,
      rx: 3, class: 'glas'
    }, eltern);
    var pixel = [];
    for (var zeile = 0; zeile < ZEILEN; zeile++) {
      for (var spalte = 0; spalte < SPALTEN; spalte++) {
        pixel.push(el('rect', {
          x: ursprung.x + spalte * PIXEL, y: ursprung.y + zeile * PIXEL,
          width: PIXEL, height: PIXEL, class: 'pixel'
        }, eltern));
      }
    }
    return pixel;
  }

  function leeresRaster() {
    var raster = [];
    for (var i = 0; i < SPALTEN * ZEILEN; i++) raster.push(false);
    return raster;
  }

  function rasterAusMuster(zeilen) {
    var raster = leeresRaster();
    zeilen.forEach(function (text, zeile) {
      for (var spalte = 0; spalte < SPALTEN; spalte++) {
        raster[zeile * SPALTEN + spalte] = text.charAt(spalte) === 'X';
      }
    });
    return raster;
  }

  // Pupille: 2 x 2 Pixel, wandert je nach Blickrichtung
  function rasterAuge(startSpalte, startZeile) {
    var raster = leeresRaster();
    for (var z = 0; z < 2; z++) {
      for (var s = 0; s < 2; s++) {
        raster[(startZeile + z) * SPALTEN + startSpalte + s] = true;
      }
    }
    return raster;
  }

  function zeige(pixel, raster) {
    for (var i = 0; i < pixel.length; i++) {
      pixel[i].classList.toggle('an', !!raster[i]);
    }
  }

  /* ---------- Schaf bauen ---------- */

  function erstelle() {
    var svg = el('svg', {
      viewBox: '0 0 160 150',
      class: 'schaf',
      'aria-hidden': 'true',
      focusable: 'false'
    });

    var koerper = el('g', { class: 'koerper' }, svg);

    var beine = el('g', { class: 'beine' }, koerper);
    BEINE.forEach(function (x) {
      el('rect', { x: x, y: 112, width: 11, height: 33, rx: 5, class: 'schwarz' }, beine);
    });

    var schwanz = el('g', { class: 'schwanz' }, koerper);
    wolle([[129, 92, 7.5]], schwanz);

    wolle(KOERPER, koerper);
    LOCKEN.slice(0, 4).forEach(function (d) {
      el('path', { d: d, class: 'locke' }, koerper);
    });

    // Äussere Gruppe wird animiert, innere macht den Kopf etwas grösser
    var kopfBewegung = el('g', { class: 'kopf' }, koerper);
    var kopf = el('g', { transform: 'translate(64 80) scale(1.2) translate(-64 -80)' }, kopfBewegung);

    horn('M50 53 C 37 40, 20 51, 27 63 C 31 70, 40 67, 39 61', kopf);
    horn('M78 53 C 91 40, 108 51, 101 63 C 97 70, 88 67, 89 61', kopf);

    var ohrLinks = el('g', { class: 'ohr ohr-links' }, kopf);
    el('ellipse', { cx: 37, cy: 76, rx: 11, ry: 5.5, transform: 'rotate(-26 37 76)', class: 'schwarz' }, ohrLinks);
    var ohrRechts = el('g', { class: 'ohr ohr-rechts' }, kopf);
    el('ellipse', { cx: 91, cy: 76, rx: 11, ry: 5.5, transform: 'rotate(26 91 76)', class: 'schwarz' }, ohrRechts);

    wolle(SCHOPF, kopf);
    el('path', { d: LOCKEN[4], class: 'locke' }, kopf);

    // Gesicht: oben breit, unten schmale Schnauze
    el('path', {
      d: 'M44 67 C44 52, 84 52, 84 67 C84 85, 76 99, 64 99 C52 99, 44 85, 44 67 Z',
      class: 'schwarz'
    }, kopf);

    // Schnauze
    el('path', { d: 'M60 84.5 q4 2.6 8 0', class: 'strich' }, kopf);
    el('path', { d: 'M64 86 v3.4', class: 'strich' }, kopf);
    el('path', { d: 'M58.5 89.6 q5.5 3.4 11 0', class: 'strich' }, kopf);
    el('path', { d: 'M61.4 91 q2.6 6.4 5.2 0 z', class: 'zunge' }, kopf);

    // Brille
    var brille = el('g', { class: 'brille' }, kopf);
    el('path', { d: 'M42.5 64 L36 62.5 M85.5 64 L92 62.5', class: 'buegel' }, brille);
    el('path', { d: 'M61.5 65 h5', class: 'buegel' }, brille);
    var pixelLinks = glas(GLAS_LINKS, brille);
    var pixelRechts = glas(GLAS_RECHTS, brille);

    /* ---------- Was die Brille zeigt ---------- */

    var stimmung = 'normal';
    var blick = { x: 0, y: 0 };
    var denkSchritt = 0;
    var denkTakt = null;
    var blinzelTakt = null;
    var blinzelt = false;

    function zeichne() {
      if (stimmung === 'herz') {
        var herz = rasterAusMuster(MUSTER.herz);
        zeige(pixelLinks, herz);
        zeige(pixelRechts, herz);
        return;
      }
      if (stimmung === 'denken') {
        var laufLinks = leeresRaster();
        var laufRechts = leeresRaster();
        var spalte = denkSchritt % SPALTEN;
        for (var z = 1; z < 3; z++) {
          laufLinks[z * SPALTEN + spalte] = true;
          laufRechts[z * SPALTEN + spalte] = true;
        }
        zeige(pixelLinks, laufLinks);
        zeige(pixelRechts, laufRechts);
        return;
      }
      if (stimmung === 'zwinkern') {
        zeige(pixelLinks, rasterAuge(1 + blick.x, 1 + blick.y));
        zeige(pixelRechts, rasterAusMuster(MUSTER.zwinkern));
        return;
      }
      if (blinzelt) {
        var zu = rasterAusMuster(MUSTER.blinzeln);
        zeige(pixelLinks, zu);
        zeige(pixelRechts, zu);
        return;
      }
      // Pupillen leicht nach innen gestellt, das wirkt freundlicher
      zeige(pixelLinks, rasterAuge(2 + blick.x, 1 + blick.y));
      zeige(pixelRechts, rasterAuge(1 + blick.x, 1 + blick.y));
    }

    function setze(neu) {
      stimmung = neu;
      svg.setAttribute('data-stimmung', neu);
      if (denkTakt) {
        clearInterval(denkTakt);
        denkTakt = null;
      }
      if (neu === 'denken') {
        denkSchritt = 0;
        denkTakt = setInterval(function () {
          denkSchritt++;
          zeichne();
        }, 110);
      }
      zeichne();
    }

    // dx und dy zwischen -1 und 1: wohin Berta schaut
    function schau(dx, dy) {
      var x = dx > 0.33 ? 1 : dx < -0.33 ? -1 : 0;
      var y = dy > 0.33 ? 1 : dy < -0.33 ? -1 : 0;
      if (x === blick.x && y === blick.y) return;
      blick.x = x;
      blick.y = y;
      if (stimmung === 'normal') zeichne();
    }

    function blinzle() {
      if (stimmung !== 'normal') return;
      blinzelt = true;
      zeichne();
      setTimeout(function () {
        blinzelt = false;
        zeichne();
      }, 140);
    }

    function starteBlinzeln() {
      stoppeBlinzeln();
      (function naechstes() {
        blinzelTakt = setTimeout(function () {
          blinzle();
          naechstes();
        }, 2600 + Math.random() * 3200);
      })();
    }

    function stoppeBlinzeln() {
      if (blinzelTakt) clearTimeout(blinzelTakt);
      blinzelTakt = null;
    }

    // Spielt eine Bewegung einmal ab: 'huepfen', 'jubeln', 'nicken', 'wackeln'
    function bewege(art) {
      svg.removeAttribute('data-bewegung');
      // Neustart der Animation erzwingen
      void svg.getBoundingClientRect();
      svg.setAttribute('data-bewegung', art);
    }

    svg.addEventListener('animationend', function (ereignis) {
      if (ereignis.target === koerper || ereignis.target === kopfBewegung) {
        svg.removeAttribute('data-bewegung');
      }
    });

    setze('normal');

    return {
      el: svg,
      setze: setze,
      schau: schau,
      blinzle: blinzle,
      bewege: bewege,
      starteBlinzeln: starteBlinzeln,
      stoppeBlinzeln: stoppeBlinzeln
    };
  }

  /* ---------- Aussehen und Bewegungen des Schafs ---------- */

  var STIL = [
    '.schaf { display: block; width: 100%; height: auto; overflow: visible; }',
    '.schaf .linie, .schaf .schwarz { fill: var(--berta-tinte); }',
    '.schaf .wolle { fill: var(--berta-wolle); }',
    '.schaf .locke { fill: none; stroke: var(--berta-wolle-schatten); stroke-width: 2; stroke-linecap: round; }',
    '.schaf .horn-linie { fill: none; stroke: var(--berta-tinte); stroke-width: 11.5; stroke-linecap: round; }',
    '.schaf .horn { fill: none; stroke: var(--berta-horn); stroke-width: 6.5; stroke-linecap: round; }',
    '.schaf .horn-rillen { fill: none; stroke: var(--berta-horn-schatten); stroke-width: 6.5; stroke-dasharray: 1.4 5.2; }',
    '.schaf .strich { fill: none; stroke: var(--berta-gesicht-linie); stroke-width: 1.5; stroke-linecap: round; }',
    '.schaf .zunge { fill: var(--berta-zunge); }',
    '.schaf .buegel { fill: none; stroke: var(--berta-papier); stroke-width: 1.7; stroke-linecap: round; }',
    '.schaf .glas { fill: var(--berta-glas); stroke: var(--berta-papier); stroke-width: 1.7; }',
    '.schaf .pixel { fill: var(--berta-gruen); opacity: 0; shape-rendering: crispEdges; }',
    '.schaf .pixel.an { opacity: 1; }',
    '.schaf .koerper { transform-origin: 84px 141px; transform-box: view-box; }',
    '.schaf .kopf { transform-origin: 66px 92px; transform-box: view-box; }',
    '.schaf .ohr-links { transform-origin: 46px 73px; transform-box: view-box; }',
    '.schaf .ohr-rechts { transform-origin: 82px 73px; transform-box: view-box; }',
    '.schaf .schwanz { transform-origin: 122px 94px; transform-box: view-box; }',

    '@media (prefers-reduced-motion: no-preference) {',
    '  .schaf .koerper { animation: berta-atmen 3.6s ease-in-out infinite; }',
    '  .schaf .ohr-links { animation: berta-ohr-links 5.2s ease-in-out infinite; }',
    '  .schaf .ohr-rechts { animation: berta-ohr-rechts 6.4s ease-in-out infinite; }',
    '  .schaf .schwanz { animation: berta-schwanz 2.8s ease-in-out infinite; }',
    '  .schaf[data-bewegung="huepfen"] .koerper { animation: berta-huepfen 0.46s cubic-bezier(0.3, 0.7, 0.4, 1) 1; }',
    '  .schaf[data-bewegung="jubeln"] .koerper { animation: berta-jubeln 0.9s cubic-bezier(0.3, 0.7, 0.4, 1) 1; }',
    '  .schaf[data-bewegung="nicken"] .kopf { animation: berta-nicken 0.5s ease-in-out 1; }',
    '  .schaf[data-bewegung="wackeln"] .kopf { animation: berta-wackeln 0.7s ease-in-out 1; }',
    '  .schaf[data-stimmung="denken"] .kopf { animation: berta-denken 1.2s ease-in-out infinite; }',
    '}',

    '@keyframes berta-atmen { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.012, 0.985); } }',
    '@keyframes berta-ohr-links { 0%, 86%, 100% { transform: rotate(0deg); } 90% { transform: rotate(-14deg); } 94% { transform: rotate(6deg); } }',
    '@keyframes berta-ohr-rechts { 0%, 80%, 100% { transform: rotate(0deg); } 84% { transform: rotate(14deg); } 88% { transform: rotate(-6deg); } }',
    '@keyframes berta-schwanz { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(10deg); } }',
    '@keyframes berta-huepfen { 0% { transform: translateY(0) scale(1, 1); } 18% { transform: translateY(0) scale(1.06, 0.9); } 50% { transform: translateY(-13px) scale(0.97, 1.05); } 82% { transform: translateY(0) scale(1.04, 0.94); } 100% { transform: translateY(0) scale(1, 1); } }',
    '@keyframes berta-jubeln { 0% { transform: translateY(0) scale(1, 1); } 12% { transform: translateY(0) scale(1.08, 0.88); } 32% { transform: translateY(-20px) scale(0.96, 1.06) rotate(-5deg); } 50% { transform: translateY(0) scale(1.06, 0.92); } 68% { transform: translateY(-11px) scale(0.98, 1.04) rotate(4deg); } 86% { transform: translateY(0) scale(1.03, 0.96); } 100% { transform: translateY(0) scale(1, 1); } }',
    '@keyframes berta-nicken { 0%, 100% { transform: rotate(0deg); } 40% { transform: rotate(-7deg) translateY(2px); } 70% { transform: rotate(2deg); } }',
    '@keyframes berta-wackeln { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-9deg); } 55% { transform: rotate(8deg); } 80% { transform: rotate(-3deg); } }',
    '@keyframes berta-denken { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(4deg); } }'
  ].join('\n');

  window.BertaSchaf = { erstelle: erstelle, STIL: STIL };
})();
