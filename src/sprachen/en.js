/*
 * Berta – Englisch.
 *
 * Hier stehen nur die Texte. Welche Antwort zu welchem Projekt gehört, steht
 * in inhalte.js. Die Namen (klein, budget, gianni …) müssen mit den «id» und
 * Kurznamen dort übereinstimmen. Fehlt hier ein Text, zeigt Berta den deutschen.
 *
 * Für Apostrophe im Text das Zeichen ’ verwenden, nicht '.
 * Kontrolle: uebersicht.html öffnen und oben die Sprache wählen.
 */
window.BERTA_SPRACHEN = window.BERTA_SPRACHEN || {};
window.BERTA_SPRACHEN.en = {

  einstellungen: {
    rolle: 'The Blacknose agent',
    begruessung: 'So? Do you think we’re a match?',
    begruessungKnopf: 'Let’s find out',
    kontaktBetreff: 'Getting to know Schnydär',
    kontaktText: 'Ciao Michi,\n\nBerta thinks we could be a good match.\n\nWe are: {profil}\nWhat matters to us: {antwort}\nShe showed us: {projekt}\n\nWill you get in touch?\n\n'
  },

  texte: {
    schritt1: 'Question 1 of 2',
    frage1: 'Who’s behind it?',
    frage1Text: 'Tell me who you’re looking for an agency for.',
    schritt2: 'Question 2 of 2',
    frage2: 'What matters to you?',
    denken: 'One moment, I’m flicking through our projects.',
    schrittMatch: 'Your match',
    ausDerWerkstatt: 'From our workshop',
    projektAnsehen: 'View project',
    weitereProjekte: 'Also a good fit',
    kontaktKnopf: 'Write to Michi',
    kontaktLink: 'Contact page',
    zurueck: 'Back',
    spaeter: 'Later',
    neuStarten: 'Start over',
    schliessen: 'Close',
    einladungVon: 'Invitation from {name}',
    einladungSchliessen: 'Close invitation',
    oeffnen: 'Ask Berta whether we’re a match',
    maeh: ['Baa!', 'Baaa.', 'Baa?', 'Keep clicking.', 'I’m all ears.']
  },

  projekte: {
    gianni: {
      kategorie: 'Brand & packaging',
      geschichte: 'For Gianni we redesigned the gelato cups, the ice cream van and the website. Everything now speaks the same language.'
    },
    hotels: {
      kategorie: 'Hospitality & brand management',
      geschichte: 'Several hotels and restaurants in Zermatt and Täsch appear under one shared brand.'
    },
    bauberufe: {
      kategorie: 'Associations & live experience',
      geschichte: 'Together with the master builders’ association, a shared Skillpark was created where visitors can experience the building trades.'
    },
    kauwerk: {
      kategorie: 'Naming & branding',
      geschichte: 'A Zurich dental lab needed a new name. We found it and designed the visual identity to go with it.'
    },
    praxis: {
      kategorie: 'Start-up & web',
      geschichte: 'For the opening of the practice in Saas-Fee we developed the visual identity and the website.'
    },
    holzbau: {
      kategorie: 'Trades & employer brand',
      geschichte: 'The posters for Holzbau AG don’t show models. They show the company’s own staff.'
    },
    imboden: {
      kategorie: 'Employer brand & content',
      geschichte: 'A dedicated social media format shows what work on the building site really looks like.'
    },
    secusuisse: {
      kategorie: 'Technology & communication',
      geschichte: 'Security technology, explained from the customer’s point of view. Plus a new look.'
    },
    lalden: {
      name: 'Municipality of Lalden',
      kategorie: 'Municipal identity & web',
      geschichte: 'A visual identity that works from the municipal portal to the village’s own products.'
    },
    aletsch: {
      kategorie: 'Tourism & web',
      geschichte: 'A digital presence that lets guests plan their trip interactively.'
    },
    novoglace: {
      kategorie: 'Building services & recruiting',
      geschichte: 'Novoglace was looking for refrigeration and air-conditioning specialists. Together we developed a campaign aimed at tradespeople and let customers have their say on the new website.'
    }
  },

  profile: {
    klein: {
      label: 'Small business',
      frage: 'Good. With us, nobody has to be big to be taken seriously. What matters to you?',
      antworten: {
        budget: {
          label: 'A small budget',
          titel: 'Starting small works with us.',
          text: 'We first look at what your budget allows and start with what pays off most. The rest can grow later.'
        },
        logo: {
          label: 'Just a logo',
          titel: 'A logo is a good start.',
          text: 'We first ask what your business stands for. From that comes a mark that works large and small.'
        },
        schnell: {
          label: 'Get going fast',
          titel: 'Then let’s get started.',
          text: 'A short conversation, a first idea, a clear next step. We skip long concept phases if you don’t need them.'
        },
        kontakt: {
          label: 'Direct contact',
          titel: 'You talk to people.',
          text: 'You get one contact person who knows your project. You sort out questions directly with them.'
        }
      }
    },
    startup: {
      label: 'Start-up',
      frage: 'At the beginning a lot is still open. What do you need to get started?',
      antworten: {
        name: {
          label: 'Name & first look',
          titel: 'A name that sticks.',
          text: 'We look for a name with you and give it a face. From day one you come across as an established company.'
        },
        budget: {
          label: 'Budget under control',
          titel: 'First what’s needed, then what’s nice.',
          text: 'We work out with you what you really need to start and tell you beforehand what it costs. You can expand later.'
        },
        mitdenken: {
          label: 'Someone who thinks along',
          titel: 'We think along with you.',
          text: 'Before we design, we ask questions: who should find you, and why should they stay? That becomes a plan you understand.'
        },
        website: {
          label: 'A first website',
          titel: 'A website that’s enough to start with.',
          text: 'We build you a site that says who you are and how to reach you. It can grow with you.'
        }
      }
    },
    kmu: {
      label: 'SMEs & trades',
      frage: 'You know your business. Where would you like a second pair of hands?',
      antworten: {
        fachkraefte: {
          label: 'Attract skilled staff',
          titel: 'Show who works for you.',
          text: 'Good people want to know who they’d be joining. We show your business as it is, with the people who work there.'
        },
        anfragen: {
          label: 'More enquiries',
          titel: 'Where are the right people?',
          text: 'With you we look at who you want to reach and where those people come across you today. That’s where we start with a first idea.'
        },
        abgeben: {
          label: 'Hand over marketing',
          titel: 'Hand it over, we’ll stay on it.',
          text: 'We take on what’s been left lying: planning, designing, delivering. You approve and keep your head free for day-to-day business.'
        },
        naehe: {
          label: 'Close by',
          titel: 'We’re not far away.',
          text: 'We’re based in Valais and are happy to drop by. Many things get sorted faster at a table than by email.'
        }
      }
    },
    hotel: {
      label: 'Hotel & tourism',
      frage: 'Is it about your guests or your team? Tell me where the shoe pinches.',
      antworten: {
        buchungen: {
          label: 'More direct bookings',
          titel: 'Guests should book with you.',
          text: 'We present your house so that guests land directly with you. Website, images and copy work together for that.'
        },
        haus: {
          label: 'Show our house',
          titel: 'Your house has a story.',
          text: 'We find out what makes your house special and give it a face: from the logo to the imagery to the menu.'
        },
        entlastung: {
          label: 'Relief in daily business',
          titel: 'In season you have other things to do.',
          text: 'We plan ahead with you and deliver while you’re being a host. All you do is approve.'
        },
        kontakt: {
          label: 'One fixed contact',
          titel: 'One person who knows your house.',
          text: 'You explain your house once. After that your contact person with us knows how you tick and what’s next.'
        }
      }
    },
    verband: {
      label: 'Association & club',
      frage: 'Members, board, partners: with you, many people have a say. What’s the topic right now?',
      antworten: {
        tisch: {
          label: 'Everyone at one table',
          titel: 'Many voices, one direction.',
          text: 'We bring those involved on board early and moderate until there’s a shared picture. Then everyone pulls in the same direction when it comes to delivery.'
        },
        mitglieder: {
          label: 'Reach members',
          titel: 'So that it reaches your members.',
          text: 'We look at what your members actually read, and where. That leads to communication that doesn’t get lost in the inbox.'
        },
        anlass: {
          label: 'A strong event',
          titel: 'An event people talk about.',
          text: 'We think of your event as an experience: from the idea to the presence on site to what remains afterwards.'
        },
        sprachen: {
          label: 'Several languages',
          titel: 'One idea, several languages.',
          text: 'We plan campaigns in several languages from the start, so they feel right in each language and not just translated.'
        }
      }
    },
    industrie: {
      label: 'Industry & large company',
      frage: 'We know large structures. Where does your team need reinforcement?',
      antworten: {
        fachkraefte: {
          label: 'Attract skilled staff',
          titel: 'Show what it’s really like with you.',
          text: 'Specialists look closely. We make visible how work is done at your company, with real people from the business.'
        },
        technik: {
          label: 'Explain technology',
          titel: 'Complicated can sound simple.',
          text: 'We have your technology explained to us until we understand it. Then we tell it from the point of view of the people who should buy it.'
        },
        teams: {
          label: 'Coordinate teams',
          titel: 'We fit into your processes.',
          text: 'Marketing, sales, management: we work with fixed contacts and clear approvals so that everyone knows where they stand.'
        },
        wirkung: {
          label: 'Measure impact',
          titel: 'What did it achieve?',
          text: 'Before we start we define how we measure success, and afterwards we show you the numbers. Including the ones that aren’t there yet.'
        }
      }
    },
    gemeinde: {
      label: 'Municipality & institution',
      frage: 'What should become easier for your residents or your target group?',
      antworten: {
        menschen: {
          label: 'Reach people',
          titel: 'Understandable for everyone.',
          text: 'We write and design so that everyone understands: clear language, clear paths, on paper and digitally.'
        },
        digital: {
          label: 'Digital services',
          titel: 'Do online what can be done online.',
          text: 'We build digital services starting from people’s questions. That way they find what they’re looking for without knowing the org chart.'
        },
        beteiligte: {
          label: 'Involve stakeholders',
          titel: 'Everyone on board early.',
          text: 'Authorities, administration, residents: we involve stakeholders early so that the result is supported.'
        },
        sprachen: {
          label: 'Several languages',
          titel: 'One message, several languages.',
          text: 'We plan multilingual communication in from the start, so that no language becomes a footnote.'
        }
      }
    },
    anderes: {
      label: 'Something else',
      frage: 'Then let me ask the other way round: what matters most to you in an agency?',
      antworten: {
        mitdenken: {
          label: 'Someone who thinks along',
          titel: 'We ask questions.',
          text: 'We first want to understand what you want to achieve. Sometimes the solution then turns out different from the one you came with.'
        },
        preis: {
          label: 'A clear price',
          titel: 'You know beforehand what it costs.',
          text: 'You get a quote you understand before we start. If something changes, we talk about it first.'
        },
        kontakt: {
          label: 'Direct contact',
          titel: 'You talk to people.',
          text: 'You get one contact person who knows your project. You sort out questions directly with them.'
        },
        sichtbarkeit: {
          label: 'More visibility',
          titel: 'Be seen and recognised.',
          text: 'We look at where your customers are and make sure you’re recognised there.'
        }
      }
    }
  }
};
