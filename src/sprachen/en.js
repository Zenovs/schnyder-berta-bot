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
    begruessung: 'So, cut from the same cloth?',
    begruessungKnopf: 'Let’s find out',
    kontaktBetreff: 'Getting to know Schnydär',
    kontaktText: 'Ciao Michi,\n\nBerta thinks we could be a good match.\n\nWe are: {profil}\nWhat matters to us: {antwort}\nShe showed us: {projekt}\n\nWill you get in touch?\n\n'
  },

  texte: {
    schritt1: 'Question 1 of 2',
    frage1: 'Are we a match?',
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
    },
    academy: {
      kategorie: 'Hands-on days at the Future Hub',
      marke: 'Do it yourself',
      knopf: 'Go to the Academy',
      geschichte: 'A day with your tasks and our coaches: on AI in marketing, social media, your website or your processes. Afterwards, your team does it themselves.'
    }
  },

  profile: {
    klein: {
      label: 'Small business',
      frage: 'Good. With us, nobody has to be big to be taken seriously. What’s on your plate?',
      antworten: {
        website: {
          label: 'A new website',
          titel: 'A website that works for you.',
          text: 'We build you a site that shows what you offer and how to reach you. Clear, fast and without frills.'
        },
        logo: {
          label: 'Just a logo',
          titel: 'A logo is a good start.',
          text: 'First we ask what your business stands for. From that comes a mark that works large and small.'
        },
        ki: {
          label: 'Help with AI',
          titel: 'AI, but with common sense.',
          text: 'In our Academy, you spend a hands-on day finding out where AI can take work off your hands with texts, images and processes. No hocus-pocus, using your own tasks.'
        },
        social: {
          label: 'Social media',
          titel: 'Posting without it eating you up.',
          text: 'We plan with you what to show and how often. We prepare images and texts so all you have to do is approve them.'
        }
      }
    },
    startup: {
      label: 'Startup',
      frage: 'At the beginning a lot is still open. What do you need to get started?',
      antworten: {
        positionierung: {
          label: 'The right positioning',
          titel: 'What do you stand for?',
          text: 'Before we design anything, we work out with you who you’re talking to and what sets you apart. That becomes a plan you understand.'
        },
        naming: {
          label: 'Naming & branding',
          titel: 'A name that sticks.',
          text: 'We find a name with you and give it a face. From day one, you present yourself like an established company.'
        },
        aufmerksamkeit: {
          label: 'Get noticed',
          titel: 'So people notice you.',
          text: 'Together we find the look that stands out and stays in people’s heads. Better one good idea than ten loud ones.'
        },
        kunden: {
          label: 'Win new customers',
          titel: 'From the very first enquiry.',
          text: 'We look at where your future customers spend their time and reach them there with a clear message.'
        }
      }
    },
    kmu: {
      label: 'SMEs',
      frage: 'You know your business. Where would you like a second pair of hands?',
      antworten: {
        fachkraefte: {
          label: 'Attract skilled staff',
          titel: 'Show who works with you.',
          text: 'Good people want to know who they’re joining. We show your business as it is, with the people who work there.'
        },
        schulen: {
          label: 'Train your staff',
          titel: 'So everyone tells the same story.',
          text: 'We bring your own brand closer to your team: what you promise, how you come across and what matters when dealing with customers.'
        },
        social: {
          label: 'Boost social media',
          titel: 'More than one post a month.',
          text: 'We develop formats with you that show what goes on in your business, and make sure they come out regularly.'
        },
        image: {
          label: 'Strengthen your image',
          titel: 'Show what you’re made of.',
          text: 'We look at how people see you today and how you want to be seen. Then we bring your look, website and communication into line.'
        }
      }
    },
    hotel: {
      label: 'Hotel & tourism',
      frage: 'Is it about your guests or your team? Tell me where the shoe pinches.',
      antworten: {
        abheben: {
          label: 'Stand out in the market',
          titel: 'Your house has a story.',
          text: 'We find out what makes your house special and give it a face: from the logo and imagery to the menu.'
        },
        buchungen: {
          label: 'More direct bookings',
          titel: 'Guests should book with you.',
          text: 'We present your house so that guests land directly with you. Website, images and texts work together for that.'
        },
        auftritt: {
          label: 'Our look is outdated',
          titel: 'Time for a fresh look.',
          text: 'We keep what your guests love about you and renew the rest: from the logo and imagery to the website.'
        },
        entlastung: {
          label: 'Relief with marketing',
          titel: 'In season, you have other things to do.',
          text: 'We plan ahead with you and get things done while you look after your guests. All you do is approve.'
        }
      }
    },
    verband: {
      label: 'Association & club',
      frage: 'Members, board, partners: with you, many people have a say. What’s the topic right now?',
      antworten: {
        bekanntheit: {
          label: 'Raise awareness',
          titel: 'So people know you.',
          text: 'We develop campaigns that show what you stand for and run where your audiences actually are.'
        },
        messen: {
          label: 'Make trade fairs come alive',
          titel: 'A stand people stop at.',
          text: 'We think of your presence as an experience: visitors get hands-on, try things out and take something home.'
        },
        vereinen: {
          label: 'Bring people together',
          titel: 'Many voices, one direction.',
          text: 'We involve everyone early and moderate until there’s a shared picture. Then everyone pulls in the same direction.'
        },
        berufe: {
          label: 'Promote trades and careers',
          titel: 'Careers you can touch.',
          text: 'We show young people and parents what a job really looks like: with real people and real tasks instead of brochure speak.'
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
          text: 'Specialists look closely. We make visible how work gets done at your company, with real people from the business.'
        },
        befaehigen: {
          label: 'Empower your staff',
          titel: 'So everyone knows what you stand for.',
          text: 'We make your brand tangible for your employees, so they can represent it themselves in everyday work.'
        },
        kultur: {
          label: 'Anchor culture and values',
          titel: 'Values you can feel every day.',
          text: 'We work out with you what defines you and take it where it counts: into processes, spaces and conversations, not just the mission statement.'
        },
        image: {
          label: 'Improve your image',
          titel: 'How people see you.',
          text: 'We look at how you’re perceived today and bring brand, website and communication into line.'
        }
      }
    },
    gemeinde: {
      label: 'Municipalities',
      frage: 'What should become easier for your residents?',
      antworten: {
        auftritt: {
          label: 'Renew your look',
          titel: 'A face for your municipality.',
          text: 'We develop a visual identity that works from the municipal portal to the village products.'
        },
        website: {
          label: 'Make the website clearer',
          titel: 'Find instead of search.',
          text: 'We build the website around people’s questions. That way they find what they’re looking for without knowing the org chart.'
        },
        sensibilisieren: {
          label: 'Raise public awareness',
          titel: 'So the message gets through.',
          text: 'We write and design so that everyone understands: clear language, clear images, on paper and online.'
        },
        social: {
          label: 'Build up social media',
          titel: 'Close to your residents.',
          text: 'We set up channels with you that inform people and show what’s going on in the village. With a plan that fits alongside day-to-day administration.'
        }
      }
    },
    anderes: {
      label: 'Something else',
      frage: 'Then let me ask the other way round: what matters most to you in an agency?',
      antworten: {
        mitdenken: {
          label: 'Proactive thinking',
          titel: 'We speak up before you ask.',
          text: 'We want to understand what you want to achieve, and we bring in ideas even when nobody asked for them.'
        },
        entlastung: {
          label: 'Relief in daily business',
          titel: 'Hand it over, we’ll stay on it.',
          text: 'We take on what’s piling up on your desk: planning, designing, delivering. You approve and keep your head free for day-to-day business.'
        },
        ganzheitlich: {
          label: 'Integrated communication',
          titel: 'All of a piece.',
          text: 'Strategy, design, website, campaigns: with us, everything is in one place. So in the end, it all fits together.'
        },
        wissen: {
          label: 'Build your own know-how',
          titel: 'Knowledge that stays with you.',
          text: 'In our Academy, your team spends a day working on your own tasks with our coaches. What you learn there, you then do yourselves.'
        }
      }
    }
  }
};
