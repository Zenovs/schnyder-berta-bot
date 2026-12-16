/*
 * Berta – alle Inhalte an einem Ort.
 *
 * Diese Datei ist zum Bearbeiten gedacht. Hier stehen:
 *   1. einstellungen – Name, Kontakt, Adressen
 *   2. texte         – Beschriftungen von Knöpfen und Schritten
 *   3. projekte      – die Projekte, die Berta zeigen kann
 *   4. profile       – Frage 1 (wer?) mit je vier Antworten für Frage 2 (was?)
 *
 * Regeln:
 *   - Text steht immer zwischen 'einfachen Anführungszeichen'.
 *   - Ein Apostroph im Text braucht einen Rückstrich davor: 'Worauf kommt\'s an?'
 *     Oder das typografische Zeichen ’ verwenden, dann braucht es keinen.
 *   - Nach jedem Eintrag steht ein Komma.
 *   - Bei «projekt» steht der Kurzname eines Projekts aus der Liste «projekte».
 *
 * Sprachen: Hier stehen die deutschen Texte. Französisch und Englisch liegen
 * in sprachen/fr.js und sprachen/en.js. Wer hier einen Text ändert oder eine
 * Antwort hinzufügt, passt dort die Übersetzung an. Jede Antwort hat dafür eine
 * «id». Fehlt eine Übersetzung, zeigt Berta den deutschen Text.
 *
 * Kontrolle: uebersicht.html im Browser öffnen. Dort stehen alle Kombinationen
 * und Hinweise, falls etwas fehlt oder ein Kurzname nicht stimmt.
 */
window.BERTA_INHALTE = {

  /* ------------------------------------------------------------------ */
  /* 1. Einstellungen                                                   */
  /* ------------------------------------------------------------------ */
  einstellungen: {
    name: 'Berta',

    // Sprachen. «pfad» ist der Teil der Adresse, den die Website vor die Seiten
    // dieser Sprache setzt (schnyder-werbung.ch/fr/projekte). Berta erkennt die
    // Sprache der Seite selbst. Die Texte liegen in sprachen/fr.js und en.js.
    standardSprache: 'de',
    sprachen: {
      de: { pfad: '' },
      fr: { pfad: '/fr' },
      en: { pfad: '/en' }
    },

    // Sprechblase, die nach ein paar Sekunden erscheint
    begruessung: 'Na, ähnlich gestrickt?',
    begruessungKnopf: 'Finden wir’s heraus',
    einladungNachMs: 2000,

    // Berta auf dem Handy (Bildschirme bis 480 Pixel Breite):
    //   'ohneEinladung' – Berta ist da, etwas kleiner, die Sprechblase kommt nicht von selbst
    //   'voll'          – wie am Computer, mit Sprechblase
    //   'aus'           – Berta erscheint auf dem Handy gar nicht
    mobil: 'ohneEinladung',

    // Knopf «Michi schreiben» öffnet ein Mail mit den gewählten Antworten
    kontaktName: 'Michi',
    kontaktMail: 'michael@schnyder-werbung.ch',
    kontaktBetreff: 'Kennenlernen mit Schnydär',
    // Vorlage fürs Mail. {profil}, {antwort} und {projekt} werden ersetzt.
    kontaktText: 'Ciao Michi,\n\nBerta meint, wir könnten zusammenpassen.\n\nWir sind: {profil}\nWichtig ist uns: {antwort}\nGezeigt hat sie uns: {projekt}\n\nMeldest du dich bei mir?\n\n',

    // Link «Kontaktseite»
    kontaktSeite: 'https://schnyder-werbung.ch/projekt-starten',

    // Adresse der Projektseiten: dahinter kommt der «pfad» des Projekts
    projekteAdresse: 'https://schnyder-werbung.ch/projekte/',

    // Bertas Bild (Original aus Michis Vorlage), vom Ordner «src» aus gesehen.
    schafBild: '../assets/berta.webp',

    // Ordner mit den Projektbildern (Teaserbilder der Website), vom Ordner
    // «src» aus gesehen. Dateiname = «pfad» des Projekts, z. B. kauwerk.webp.
    // Auf der Website selbst nimmt Berta das aktuelle Bild der Übersicht.
    bilderOrdner: '../assets/projekte/',
    bilderEndung: '.webp',

    // Berta durchsucht zusätzlich die Projektübersicht der Website und zeigt
    // unter dem Match weitere passende Projekte. So kennt sie neue Projekte,
    // sobald sie auf der Website stehen. Gesucht wird mit «branche» (beim
    // Profil) und «suche» (bei der Antwort), siehe weiter unten.
    websiteProjekte: {
      aktiv: true,
      // Ohne Domain: Berta fragt die Übersicht der Seite ab, auf der sie läuft.
      // Das klappt auf der Website, auf Staging und lokal gleichermassen.
      seite: '/projekte',
      anzahlDurchsuchen: 0, // 0 = alle Projekte. 12 = nur die zwölf obersten.
      anzahlZeigen: 2
    }
  },

  /* ------------------------------------------------------------------ */
  /* 2. Texte der Oberfläche                                            */
  /* ------------------------------------------------------------------ */
  texte: {
    schritt1: 'Frage 1 von 2',
    frage1: 'Passen wir zusammen?',
    frage1Text: 'Verrätst du mir, für wen du eine Agentur suchst?',

    schritt2: 'Frage 2 von 2',
    frage2: 'Worauf kommt’s dir an?',

    denken: 'Moment, ich blättere kurz durch unsere Projekte.',

    schrittMatch: 'Dein Match',
    ausDerWerkstatt: 'Aus unserer Werkstatt',
    projektAnsehen: 'Projekt ansehen',
    weitereProjekte: 'Passt auch dazu',
    kontaktKnopf: 'Michi schreiben',
    kontaktLink: 'Kontaktseite',

    zurueck: 'Zurück',
    spaeter: 'Später',
    neuStarten: 'Neu starten',
    schliessen: 'Schliessen',
    einladungVon: 'Einladung von {name}',
    einladungSchliessen: 'Einladung schliessen',
    oeffnen: 'Berta fragen, ob wir zusammenpassen',

    // Das sagt Berta, wenn man sie anklickt, während das Fenster offen ist
    maeh: ['Mäh!', 'Määäh.', 'Mäh?', 'Klick ruhig weiter.', 'Ich bin ganz Ohr.']
  },

  /* ------------------------------------------------------------------ */
  /* 3. Projekte                                                        */
  /*    Kurzname: { name, kategorie, pfad, geschichte }                 */
  /*                                                                    */
  /*    Ein Eintrag kann statt auf eine Projektseite auch woanders hin  */
  /*    zeigen, wie die Academy unten:                                  */
  /*    «adresse» – Ziel des Links statt projekteAdresse + pfad         */
  /*    «marke»   – Zeile über dem Namen statt «Aus unserer Werkstatt»  */
  /*    «knopf»   – Linktext statt «Projekt ansehen»                    */
  /*    Das Bild heisst trotzdem nach «pfad», z. B. academy.webp.       */
  /* ------------------------------------------------------------------ */
  projekte: {
    gianni: {
      name: 'Gianni Gelateria',
      kategorie: 'Marke & Packaging',
      pfad: 'gianni-gelateria-rebranding-packaging-website-markenwelt',
      geschichte: 'Für Gianni haben wir Gelatobecher, Glacewagen und Website neu gestaltet. Alles spricht jetzt dieselbe Sprache.'
    },
    hotels: {
      name: 'Aufdenblatten Collection',
      kategorie: 'Hotellerie & Markenführung',
      pfad: 'aufdenblatten-collection',
      geschichte: 'Mehrere Hotels und Gastrobetriebe in Zermatt und Täsch treten unter einer gemeinsamen Marke auf.'
    },
    bauberufe: {
      name: 'bauberufe.ch × SwissSkills',
      kategorie: 'Verbände & Live-Erlebnis',
      pfad: 'bauberufe-ch',
      geschichte: 'Zusammen mit dem Baumeisterverband ist ein gemeinsamer Skillpark entstanden, in dem man die Bauberufe erleben kann.'
    },
    kauwerk: {
      name: 'Kauwerk',
      kategorie: 'Naming & Branding',
      pfad: 'kauwerk',
      geschichte: 'Ein Zürcher Dentallabor brauchte einen neuen Namen. Wir haben ihn gefunden und das Erscheinungsbild dazu gestaltet.'
    },
    praxis: {
      name: 'Arztpraxis 1800',
      kategorie: 'Gründung & Web',
      pfad: 'arztpraxis-1800',
      geschichte: 'Zum Start der Praxis in Saas-Fee haben wir Erscheinungsbild und Website entwickelt.'
    },
    holzbau: {
      name: 'Holzbau AG',
      kategorie: 'Handwerk & Arbeitgebermarke',
      pfad: 'holzbau',
      geschichte: 'Auf den Plakaten der Holzbau AG stehen keine Models, sondern die eigenen Mitarbeitenden.'
    },
    imboden: {
      name: 'Ulrich Imboden AG',
      kategorie: 'Arbeitgebermarke & Content',
      pfad: 'ulrich-imboden-ag',
      geschichte: 'Ein eigenes Social-Media-Format zeigt, wie die Arbeit auf der Baustelle wirklich aussieht.'
    },
    secusuisse: {
      name: 'SecuSuisse',
      kategorie: 'Technik & Kommunikation',
      pfad: 'secusuisse',
      geschichte: 'Sicherheitstechnik, erklärt aus Sicht der Kundschaft. Dazu ein neuer Auftritt.'
    },
    lalden: {
      name: 'Gemeinde Lalden',
      kategorie: 'Gemeindeauftritt & Web',
      pfad: 'gemeinde-lalden',
      geschichte: 'Ein Erscheinungsbild, das vom Gemeindeportal bis zu den Dorfprodukten funktioniert.'
    },
    aletsch: {
      name: 'Aletsch Arena',
      kategorie: 'Tourismus & Web',
      pfad: 'aletsch-arena',
      geschichte: 'Ein digitaler Auftritt, mit dem Gäste ihre Reise interaktiv planen können.'
    },
    novoglace: {
      name: 'Novoglace',
      kategorie: 'Gebäudetechnik & Recruiting',
      pfad: 'novoglace',
      geschichte: 'Novoglace suchte Fachkräfte für Kälte- und Klimatechnik. Zusammen haben wir eine Kampagne für Handwerker entwickelt und auf der neuen Website die Kundschaft zu Wort kommen lassen.'
    },
    academy: {
      name: 'Schnyder Academy',
      kategorie: 'Praxistage im Future Hub',
      pfad: 'academy',
      adresse: 'https://schnyder-werbung.ch/academy',
      marke: 'Selber machen',
      knopf: 'Zur Academy',
      geschichte: 'Ein Tag mit euren Aufgaben und unseren Coaches: zu KI im Marketing, Social Media, Website oder euren Abläufen. Danach macht euer Team es selbst.'
    }
  },

  /* ------------------------------------------------------------------ */
  /* 4. Profile                                                         */
  /*    Jedes Profil ist eine Antwort auf Frage 1.                      */
  /*    «frage» ist Bertas Einleitung zu Frage 2.                       */
  /*    «antworten» sind die vier Knöpfe von Frage 2. Jede Antwort hat  */
  /*    einen Titel, einen Text und ein Projekt. Die «id» verbindet sie */
  /*    mit den Übersetzungen in sprachen/fr.js und sprachen/en.js.     */
  /*                                                                    */
  /*    Für die Suche auf der Website:                                  */
  /*    «branche» (beim Profil): Wörter, die im Projekttitel vorkommen. */
  /*    «suche» (bei der Antwort): Stichwörter aus Titel und Tags der   */
  /*    Projekte. Kleinschreibung genügt, Wortteile zählen auch:        */
  /*    'web' findet Website, Webauftritt und Webdesign.                */
  /* ------------------------------------------------------------------ */
  profile: [
    {
      id: 'klein',
      label: 'Kleiner Betrieb',
      branche: ['gelateria', 'restaurant', 'praxis', 'alp'],
      frage: 'Gut so. Bei uns muss niemand gross sein, um ernst genommen zu werden. Was steht bei dir an?',
      antworten: [
        {
          id: 'website',
          label: 'Neue Website',
          titel: 'Eine Website, die für dich arbeitet.',
          text: 'Wir bauen dir einen Auftritt, der zeigt, was du anbietest und wie man dich erreicht. Klar, schnell und ohne Schnickschnack.',
          projekt: 'gianni',
          suche: ['website', 'web']
        },
        {
          id: 'logo',
          label: 'Nur ein Logo',
          titel: 'Ein Logo ist ein guter Anfang.',
          text: 'Wir fragen zuerst, wofür dein Betrieb steht. Daraus entsteht ein Zeichen, das gross und klein funktioniert.',
          projekt: 'kauwerk',
          suche: ['naming', 'marke', 'corporate design']
        },
        {
          id: 'ki',
          label: 'Hilfe bei KI',
          titel: 'KI, aber mit Verstand.',
          text: 'In unserer Academy lernst du an einem Praxistag, wo KI dir bei Texten, Bildern und Abläufen Arbeit abnimmt. Ohne Hokuspokus, mit deinen eigenen Aufgaben.',
          projekt: 'academy',
          suche: []
        },
        {
          id: 'social',
          label: 'Social Media',
          titel: 'Posten, ohne dass es dich auffrisst.',
          text: 'Wir planen mit dir, was du zeigst und wie oft. Bilder und Texte bereiten wir so vor, dass du nur noch freigeben musst.',
          projekt: 'gianni',
          suche: ['social media', 'content']
        }
      ]
    },
    {
      id: 'startup',
      label: 'Startup',
      branche: ['praxis', 'nordlys'],
      frage: 'Am Anfang ist vieles offen. Was brauchst du für den Start?',
      antworten: [
        {
          id: 'positionierung',
          label: 'Richtige Positionierung',
          titel: 'Wofür stehst du?',
          text: 'Bevor wir gestalten, klären wir mit dir, wen du ansprichst und was dich von anderen unterscheidet. Daraus wird ein Plan, den du verstehst.',
          projekt: 'praxis',
          suche: ['positionierung', 'strategie']
        },
        {
          id: 'naming',
          label: 'Naming & Branding',
          titel: 'Ein Name, der bleibt.',
          text: 'Wir suchen mit dir einen Namen und geben ihm ein Gesicht. So trittst du vom ersten Tag an wie ein fertiges Unternehmen auf.',
          projekt: 'kauwerk',
          suche: ['naming', 'branding', 'markenauftritt']
        },
        {
          id: 'aufmerksamkeit',
          label: 'Aufmerksamkeit holen',
          titel: 'Damit man dich bemerkt.',
          text: 'Wir suchen mit dir den Auftritt, der auffällt und hängen bleibt. Lieber eine gute Idee als zehn laute.',
          projekt: 'kauwerk',
          suche: ['kampagne', 'social media']
        },
        {
          id: 'kunden',
          label: 'Neue Kunden gewinnen',
          titel: 'Von der ersten Anfrage an.',
          text: 'Wir schauen, wo deine künftige Kundschaft unterwegs ist, und holen sie dort mit einer klaren Botschaft ab.',
          projekt: 'praxis',
          suche: ['digital marketing', 'kampagne', 'web']
        }
      ]
    },
    {
      id: 'kmu',
      label: 'KMU',
      branche: ['holzbau', 'gebäudetechnik', 'baumaschinen', 'architekten', 'wohngefühl'],
      frage: 'Du kennst deinen Betrieb. Wo würdest du dir eine zweite Hand wünschen?',
      antworten: [
        {
          id: 'fachkraefte',
          label: 'Fachkräfte gewinnen',
          titel: 'Zeig, wer bei dir arbeitet.',
          text: 'Gute Leute wollen wissen, zu wem sie kommen. Wir zeigen deinen Betrieb so, wie er ist, mit den Menschen, die dort arbeiten.',
          projekt: 'holzbau',
          suche: ['employer branding', 'recruiting']
        },
        {
          id: 'schulen',
          label: 'Mitarbeiter schulen',
          titel: 'Damit alle dasselbe erzählen.',
          text: 'Wir bringen deinem Team die eigene Marke näher: was ihr versprecht, wie ihr auftretet und worauf es im Kontakt mit der Kundschaft ankommt.',
          projekt: 'holzbau',
          suche: ['organisationsentwicklung', 'kommunikation']
        },
        {
          id: 'social',
          label: 'Social Media boosten',
          titel: 'Mehr als ein Post im Monat.',
          text: 'Wir entwickeln mit dir Formate, die zeigen, was in deinem Betrieb passiert, und sorgen dafür, dass sie regelmässig erscheinen.',
          projekt: 'imboden',
          suche: ['social media', 'video', 'content']
        },
        {
          id: 'image',
          label: 'Image stärken',
          titel: 'Zeig, was in dir steckt.',
          text: 'Wir schauen, wie man dich heute wahrnimmt und wie du gesehen werden willst. Dann bringen wir Auftritt, Website und Kommunikation auf eine Linie.',
          projekt: 'novoglace',
          suche: ['branding', 'rebranding', 'website']
        }
      ]
    },
    {
      id: 'hotel',
      label: 'Hotel & Tourismus',
      branche: ['hotel', 'restaurant', 'brasserie', 'arena', 'bergbahnen', 'collection', 'alp'],
      frage: 'Geht es um deine Gäste oder um dein Team? Sag mir, wo der Schuh drückt.',
      antworten: [
        {
          id: 'abheben',
          label: 'Sich im Markt abheben',
          titel: 'Dein Haus hat eine Geschichte.',
          text: 'Wir finden heraus, was dein Haus besonders macht, und geben dem ein Gesicht: vom Logo über die Bildwelt bis zur Menükarte.',
          projekt: 'hotels',
          suche: ['markenauftritt', 'markenarchitektur', 'branding']
        },
        {
          id: 'buchungen',
          label: 'Mehr Direktbuchungen',
          titel: 'Gäste sollen bei dir buchen.',
          text: 'Wir zeigen dein Haus so, dass Gäste direkt bei dir landen. Website, Bilder und Texte arbeiten dafür zusammen.',
          projekt: 'hotels',
          suche: ['web', 'digital marketing', 'content']
        },
        {
          id: 'auftritt',
          label: 'Auftritt ist veraltet',
          titel: 'Zeit für einen frischen Auftritt.',
          text: 'Wir behalten, was deine Gäste an dir mögen, und erneuern den Rest: vom Logo über die Bildwelt bis zur Website.',
          projekt: 'aletsch',
          suche: ['rebranding', 'markenauftritt', 'web']
        },
        {
          id: 'entlastung',
          label: 'Entlastung im Marketing',
          titel: 'In der Saison hast du anderes zu tun.',
          text: 'Wir planen mit dir voraus und setzen um, während du Gastgeber bist. Du gibst nur noch frei.',
          projekt: 'hotels',
          suche: ['kommunikation', 'social media', 'content']
        }
      ]
    },
    {
      id: 'verband',
      label: 'Verband & Verein',
      branche: ['verband', 'vereinigung', 'suissetec', 'bauberufe'],
      frage: 'Mitglieder, Vorstand, Partner: Bei euch reden viele mit. Was ist gerade das Thema?',
      antworten: [
        {
          id: 'bekanntheit',
          label: 'Bekanntheit steigern',
          titel: 'Damit man euch kennt.',
          text: 'Wir entwickeln Kampagnen, die zeigen, wofür ihr steht, und die dort laufen, wo eure Zielgruppen unterwegs sind.',
          projekt: 'bauberufe',
          suche: ['kampagne', 'kommunikation', 'digital marketing']
        },
        {
          id: 'messen',
          label: 'Messen erlebbarer machen',
          titel: 'Ein Stand, an dem man stehen bleibt.',
          text: 'Wir denken euren Auftritt als Erlebnis: Besucherinnen und Besucher sollen anpacken, ausprobieren und etwas mitnehmen.',
          projekt: 'bauberufe',
          suche: ['event']
        },
        {
          id: 'vereinen',
          label: 'Menschen vereinen',
          titel: 'Viele Stimmen, eine Richtung.',
          text: 'Wir holen die Beteiligten früh ab und moderieren, bis ein gemeinsames Bild steht. Dann ziehen beim Umsetzen alle am selben Strick.',
          projekt: 'bauberufe',
          suche: ['strategie', 'kommunikation', 'organisationsentwicklung']
        },
        {
          id: 'berufe',
          label: 'Berufe bekannter machen',
          titel: 'Berufe zum Anfassen.',
          text: 'Wir zeigen Jugendlichen und Eltern, wie ein Beruf wirklich aussieht: mit echten Leuten und echten Aufgaben statt Broschürensprache.',
          projekt: 'bauberufe',
          suche: ['recruiting', 'event', 'kampagne']
        }
      ]
    },
    {
      id: 'industrie',
      label: 'Industrie & Grossfirma',
      branche: ['holding', 'group', 'bergbahnen', 'baumaschinen'],
      frage: 'Grosse Strukturen kennen wir. Wo braucht euer Team Verstärkung?',
      antworten: [
        {
          id: 'fachkraefte',
          label: 'Fachkräfte gewinnen',
          titel: 'Zeigt, wie es bei euch wirklich ist.',
          text: 'Fachleute schauen genau hin. Wir machen sichtbar, wie bei euch gearbeitet wird, mit echten Leuten aus dem Betrieb.',
          projekt: 'imboden',
          suche: ['employer branding', 'recruiting']
        },
        {
          id: 'befaehigen',
          label: 'Mitarbeiter befähigen',
          titel: 'Damit alle wissen, wofür ihr steht.',
          text: 'Wir machen eure Marke für die Mitarbeitenden greifbar, damit sie sie im Alltag selbst vertreten können.',
          projekt: 'secusuisse',
          suche: ['organisationsentwicklung', 'kommunikation']
        },
        {
          id: 'kultur',
          label: 'Kultur und Werte verankern',
          titel: 'Werte, die man im Alltag spürt.',
          text: 'Wir erarbeiten mit euch, was euch ausmacht, und bringen es dorthin, wo es zählt: in Abläufe, Räume und Gespräche, nicht nur ins Leitbild.',
          projekt: 'hotels',
          suche: ['organisationsentwicklung', 'strategie']
        },
        {
          id: 'image',
          label: 'Image steigern',
          titel: 'Wie man euch sieht.',
          text: 'Wir schauen, wie ihr heute wahrgenommen werdet, und bringen Marke, Website und Kommunikation auf eine Linie.',
          projekt: 'secusuisse',
          suche: ['rebranding', 'branding', 'kommunikation']
        }
      ]
    },
    {
      id: 'gemeinde',
      label: 'Gemeinden',
      branche: ['gemeinde', 'kantons', 'polizei'],
      frage: 'Was soll für eure Bevölkerung einfacher werden?',
      antworten: [
        {
          id: 'auftritt',
          label: 'Auftritt erneuern',
          titel: 'Ein Gesicht für eure Gemeinde.',
          text: 'Wir entwickeln ein Erscheinungsbild, das vom Gemeindeportal bis zu den Dorfprodukten funktioniert.',
          projekt: 'lalden',
          suche: ['branding', 'markenauftritt']
        },
        {
          id: 'website',
          label: 'Website klarer machen',
          titel: 'Finden statt suchen.',
          text: 'Wir bauen die Website von den Fragen der Leute her. So finden sie, was sie suchen, ohne das Organigramm zu kennen.',
          projekt: 'lalden',
          suche: ['web', 'ux/ui']
        },
        {
          id: 'sensibilisieren',
          label: 'Bevölkerung sensibilisieren',
          titel: 'Damit es ankommt.',
          text: 'Wir schreiben und gestalten so, dass es alle verstehen: klare Sprache, klare Bilder, auf Papier und digital.',
          projekt: 'lalden',
          suche: ['kampagne', 'prävention', 'kommunikation']
        },
        {
          id: 'social',
          label: 'Social Media aufbauen',
          titel: 'Nah an der Bevölkerung.',
          text: 'Wir bauen mit euch Kanäle auf, die informieren und zeigen, was im Dorf läuft. Mit einem Plan, der neben dem Verwaltungsalltag Platz hat.',
          projekt: 'lalden',
          suche: ['social media', 'video']
        }
      ]
    },
    {
      id: 'anderes',
      label: 'Etwas anderes',
      branche: [],
      frage: 'Dann frage ich andersrum: Was ist dir an einer Agentur am wichtigsten?',
      antworten: [
        {
          id: 'mitdenken',
          label: 'Proaktives Mitdenken',
          titel: 'Wir melden uns, bevor du fragst.',
          text: 'Wir wollen verstehen, was du erreichen willst, und bringen Ideen ein, auch wenn niemand danach gefragt hat.',
          projekt: 'kauwerk',
          suche: ['strategie', 'positionierung']
        },
        {
          id: 'entlastung',
          label: 'Entlastung im Alltag schaffen',
          titel: 'Gib es ab, wir bleiben dran.',
          text: 'Wir übernehmen, was bei dir liegen bleibt: planen, gestalten, umsetzen. Du gibst frei und hast den Kopf frei fürs Tagesgeschäft.',
          projekt: 'novoglace',
          suche: ['kommunikation', 'social media', 'digital marketing']
        },
        {
          id: 'ganzheitlich',
          label: 'Ganzheitliche Kommunikation',
          titel: 'Alles aus einem Guss.',
          text: 'Strategie, Gestaltung, Website, Kampagnen: Bei uns liegt alles an einem Ort. So passt am Ende eins zum anderen.',
          projekt: 'secusuisse',
          suche: ['kommunikation', 'strategie', 'branding']
        },
        {
          id: 'wissen',
          label: 'Euer Wissen aneignen',
          titel: 'Wissen, das bei euch bleibt.',
          text: 'In unserer Academy arbeitet euer Team einen Tag lang mit unseren Coaches an euren eigenen Aufgaben. Was ihr dort lernt, macht ihr danach selbst.',
          projekt: 'academy',
          suche: []
        }
      ]
    }
  ]
};
