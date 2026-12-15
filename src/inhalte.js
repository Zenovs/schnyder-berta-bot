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
    rolle: 'Der Schwarznasenagent',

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
    begruessung: 'Und? Denkst du, dass wir zusammenpassen?',
    begruessungKnopf: 'Finden wir’s raus',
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
    frage1: 'Wer steckt dahinter?',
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
      frage: 'Gut so. Bei uns muss niemand gross sein, um ernst genommen zu werden. Was ist dir wichtig?',
      antworten: [
        {
          id: 'budget',
          label: 'Ein kleines Budget',
          titel: 'Klein starten geht bei uns.',
          text: 'Wir schauen zuerst, was dein Budget hergibt, und beginnen mit dem, was am meisten bringt. Der Rest darf später wachsen.',
          projekt: 'gianni',
          suche: ['corporate design', 'branding', 'packaging']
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
          id: 'schnell',
          label: 'Schnell loslegen',
          titel: 'Dann legen wir los.',
          text: 'Ein kurzes Gespräch, eine erste Idee, ein klarer nächster Schritt. Lange Konzeptphasen sparen wir uns, wenn du sie nicht brauchst.',
          projekt: 'gianni',
          suche: ['kampagne', 'social media']
        },
        {
          id: 'kontakt',
          label: 'Direkter Kontakt',
          titel: 'Du redest mit Menschen.',
          text: 'Du bekommst eine Ansprechperson, die dein Projekt kennt. Fragen klärst du direkt mit ihr.',
          projekt: 'gianni',
          suche: []
        }
      ]
    },
    {
      id: 'startup',
      label: 'Start-up',
      branche: ['praxis', 'nordlys'],
      frage: 'Am Anfang ist vieles offen. Was brauchst du für den Start?',
      antworten: [
        {
          id: 'name',
          label: 'Name & erster Auftritt',
          titel: 'Ein Name, der bleibt.',
          text: 'Wir suchen mit dir einen Namen und geben ihm ein Gesicht. So trittst du vom ersten Tag an wie ein fertiges Unternehmen auf.',
          projekt: 'kauwerk',
          suche: ['naming', 'branding', 'markenauftritt']
        },
        {
          id: 'budget',
          label: 'Budget im Griff',
          titel: 'Erst das Nötige, dann das Schöne.',
          text: 'Wir legen mit dir fest, was es zum Start wirklich braucht, und sagen dir vorher, was es kostet. Ausbauen kannst du später.',
          projekt: 'praxis',
          suche: ['branding', 'web']
        },
        {
          id: 'mitdenken',
          label: 'Jemand denkt mit',
          titel: 'Wir denken mit.',
          text: 'Bevor wir gestalten, stellen wir Fragen: Wer soll dich finden, und warum soll er bleiben? Daraus wird ein Plan, den du verstehst.',
          projekt: 'kauwerk',
          suche: ['strategie', 'positionierung']
        },
        {
          id: 'website',
          label: 'Eine erste Website',
          titel: 'Eine Website, die zum Start reicht.',
          text: 'Wir bauen dir einen Auftritt, der sagt, wer du bist und wie man dich erreicht. Wachsen kann er mit dir.',
          projekt: 'praxis',
          suche: ['web', 'ux/ui']
        }
      ]
    },
    {
      id: 'kmu',
      label: 'KMU & Handwerk',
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
          id: 'anfragen',
          label: 'Mehr Anfragen',
          titel: 'Wo sind die richtigen Leute?',
          text: 'Mit dir schauen wir an, wen du erreichen willst und wo diese Menschen heute auf dich treffen. Dort setzen wir mit einer ersten Idee an.',
          projekt: 'novoglace',
          suche: ['kampagne', 'digital marketing', 'social media']
        },
        {
          id: 'abgeben',
          label: 'Marketing abgeben',
          titel: 'Gib es ab, wir bleiben dran.',
          text: 'Wir übernehmen, was bei dir liegen bleibt: planen, gestalten, umsetzen. Du gibst frei und hast den Kopf frei fürs Tagesgeschäft.',
          projekt: 'holzbau',
          suche: ['kommunikation', 'social media', 'digital marketing']
        },
        {
          id: 'naehe',
          label: 'Kurze Wege',
          titel: 'Wir sind nicht weit weg.',
          text: 'Wir sitzen im Wallis und kommen auch gern bei dir vorbei. Vieles klärt sich am Tisch schneller als per Mail.',
          projekt: 'holzbau',
          suche: []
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
          id: 'buchungen',
          label: 'Mehr Direktbuchungen',
          titel: 'Gäste sollen bei dir buchen.',
          text: 'Wir zeigen dein Haus so, dass Gäste direkt bei dir landen. Website, Bilder und Texte arbeiten dafür zusammen.',
          projekt: 'hotels',
          suche: ['web', 'digital marketing', 'content']
        },
        {
          id: 'haus',
          label: 'Unser Haus zeigen',
          titel: 'Dein Haus hat eine Geschichte.',
          text: 'Wir finden heraus, was dein Haus besonders macht, und geben dem ein Gesicht: vom Logo über die Bildwelt bis zur Menükarte.',
          projekt: 'hotels',
          suche: ['markenauftritt', 'markenarchitektur', 'branding']
        },
        {
          id: 'entlastung',
          label: 'Entlastung im Alltag',
          titel: 'In der Saison hast du anderes zu tun.',
          text: 'Wir planen mit dir voraus und setzen um, während du Gastgeber bist. Du gibst nur noch frei.',
          projekt: 'hotels',
          suche: ['kommunikation', 'social media', 'content']
        },
        {
          id: 'kontakt',
          label: 'Ein fester Kontakt',
          titel: 'Eine Person, die dein Haus kennt.',
          text: 'Du erklärst dein Haus einmal. Danach weiss deine Ansprechperson bei uns, wie ihr tickt und was als Nächstes ansteht.',
          projekt: 'hotels',
          suche: []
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
          id: 'tisch',
          label: 'Alle an einen Tisch',
          titel: 'Viele Stimmen, eine Richtung.',
          text: 'Wir holen die Beteiligten früh ab und moderieren, bis ein gemeinsames Bild steht. Dann ziehen beim Umsetzen alle am selben Strick.',
          projekt: 'bauberufe',
          suche: ['strategie', 'kommunikation', 'organisationsentwicklung']
        },
        {
          id: 'mitglieder',
          label: 'Mitglieder erreichen',
          titel: 'Damit es bei den Mitgliedern ankommt.',
          text: 'Wir schauen, was eure Mitglieder wirklich lesen und wo. Daraus entsteht Kommunikation, die nicht im Postfach untergeht.',
          projekt: 'bauberufe',
          suche: ['kommunikation', 'kampagne', 'digital marketing']
        },
        {
          id: 'anlass',
          label: 'Ein starker Anlass',
          titel: 'Ein Anlass, von dem man erzählt.',
          text: 'Wir denken euren Anlass als Erlebnis: von der Idee über den Auftritt vor Ort bis zu dem, was danach bleibt.',
          projekt: 'bauberufe',
          suche: ['event']
        },
        {
          id: 'sprachen',
          label: 'Mehrere Sprachen',
          titel: 'Eine Idee, mehrere Sprachen.',
          text: 'Wir planen Kampagnen von Anfang an mehrsprachig, damit sie in jeder Sprache stimmen und nicht nur übersetzt wirken.',
          projekt: 'bauberufe',
          suche: ['kommunikation', 'kampagne']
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
          id: 'technik',
          label: 'Technik erklären',
          titel: 'Kompliziert darf einfach klingen.',
          text: 'Wir lassen uns eure Technik erklären, bis wir sie verstehen. Dann erzählen wir sie aus Sicht derer, die sie kaufen sollen.',
          projekt: 'secusuisse',
          suche: ['kommunikation', 'storytelling', 'video']
        },
        {
          id: 'teams',
          label: 'Teams koordinieren',
          titel: 'Wir passen in eure Abläufe.',
          text: 'Marketing, Verkauf, Geschäftsleitung: Wir arbeiten mit festen Ansprechpersonen und klaren Freigaben, damit alle wissen, woran sie sind.',
          projekt: 'secusuisse',
          suche: ['strategie', 'markenarchitektur', 'subbrands', 'organisationsentwicklung']
        },
        {
          id: 'wirkung',
          label: 'Wirkung messen',
          titel: 'Was hat es gebracht?',
          text: 'Wir legen vor dem Start fest, woran wir Erfolg messen, und zeigen euch danach die Zahlen. Auch die, die noch nicht passen.',
          projekt: 'novoglace',
          suche: ['digital marketing', 'kampagne']
        }
      ]
    },
    {
      id: 'gemeinde',
      label: 'Gemeinde & Institution',
      branche: ['gemeinde', 'kantons', 'polizei'],
      frage: 'Was soll für eure Bevölkerung oder eure Zielgruppe einfacher werden?',
      antworten: [
        {
          id: 'menschen',
          label: 'Menschen erreichen',
          titel: 'Für alle verständlich.',
          text: 'Wir schreiben und gestalten so, dass es alle verstehen: klare Sprache, klare Wege, auf Papier und digital.',
          projekt: 'lalden',
          suche: ['kommunikation', 'kampagne', 'prävention']
        },
        {
          id: 'digital',
          label: 'Digitale Angebote',
          titel: 'Online erledigen, was online geht.',
          text: 'Wir bauen digitale Angebote von den Fragen der Leute her. So finden sie, was sie suchen, ohne das Organigramm zu kennen.',
          projekt: 'lalden',
          suche: ['web', 'ux/ui']
        },
        {
          id: 'beteiligte',
          label: 'Beteiligte einbinden',
          titel: 'Alle früh an Bord.',
          text: 'Behörde, Verwaltung, Bevölkerung: Wir binden die Beteiligten früh ein, damit das Ergebnis getragen wird.',
          projekt: 'lalden',
          suche: ['strategie', 'kommunikation']
        },
        {
          id: 'sprachen',
          label: 'Mehrere Sprachen',
          titel: 'Eine Botschaft, mehrere Sprachen.',
          text: 'Wir planen mehrsprachige Kommunikation von Anfang an mit, damit keine Sprache zur Fussnote wird.',
          projekt: 'lalden',
          suche: ['kommunikation', 'kampagne']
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
          label: 'Jemand denkt mit',
          titel: 'Wir fragen nach.',
          text: 'Wir wollen zuerst verstehen, was du erreichen willst. Manchmal ist die Lösung dann eine andere als die, mit der du gekommen bist.',
          projekt: 'kauwerk',
          suche: ['strategie', 'positionierung']
        },
        {
          id: 'preis',
          label: 'Ein klarer Preis',
          titel: 'Du weisst vorher, was es kostet.',
          text: 'Du bekommst ein Angebot, das du verstehst, bevor wir anfangen. Ändert sich etwas, reden wir zuerst darüber.',
          projekt: 'gianni',
          suche: ['branding', 'corporate design']
        },
        {
          id: 'kontakt',
          label: 'Direkter Kontakt',
          titel: 'Du redest mit Menschen.',
          text: 'Du bekommst eine Ansprechperson, die dein Projekt kennt. Fragen klärst du direkt mit ihr.',
          projekt: 'kauwerk',
          suche: []
        },
        {
          id: 'sichtbarkeit',
          label: 'Mehr Sichtbarkeit',
          titel: 'Gesehen und wiedererkannt werden.',
          text: 'Wir schauen, wo deine Kundschaft unterwegs ist, und sorgen dafür, dass du dort wiedererkannt wirst.',
          projekt: 'gianni',
          suche: ['kampagne', 'digital marketing', 'social media']
        }
      ]
    }
  ]
};
