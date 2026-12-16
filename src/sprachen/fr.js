/*
 * Berta – Französisch.
 *
 * Hier stehen nur die Texte. Welche Antwort zu welchem Projekt gehört, steht
 * in inhalte.js. Die Namen (klein, budget, gianni …) müssen mit den «id» und
 * Kurznamen dort übereinstimmen. Fehlt hier ein Text, zeigt Berta den deutschen.
 *
 * Für Apostrophe im Text das Zeichen ’ verwenden, nicht '.
 * Kontrolle: uebersicht.html öffnen und oben die Sprache wählen.
 */
window.BERTA_SPRACHEN = window.BERTA_SPRACHEN || {};
window.BERTA_SPRACHEN.fr = {

  einstellungen: {
    begruessung: 'Alors, on est du même bois ?',
    begruessungKnopf: 'Voyons ça',
    kontaktBetreff: 'Faire connaissance avec Schnydär',
    kontaktText: 'Ciao Michi,\n\nBerta pense qu’on pourrait bien aller ensemble.\n\nNous sommes : {profil}\nCe qui compte pour nous : {antwort}\nElle nous a montré : {projekt}\n\nTu me recontactes ?\n\n'
  },

  texte: {
    schritt1: 'Question 1 sur 2',
    frage1: 'On va bien ensemble ?',
    frage1Text: 'Tu me dis pour qui tu cherches une agence ?',
    schritt2: 'Question 2 sur 2',
    frage2: 'Qu’est-ce qui compte pour toi ?',
    denken: 'Un instant, je feuillette nos projets.',
    schrittMatch: 'Ton match',
    ausDerWerkstatt: 'De notre atelier',
    projektAnsehen: 'Voir le projet',
    weitereProjekte: 'Ça colle aussi',
    kontaktKnopf: 'Écrire à Michi',
    kontaktLink: 'Page de contact',
    zurueck: 'Retour',
    spaeter: 'Plus tard',
    neuStarten: 'Recommencer',
    schliessen: 'Fermer',
    einladungVon: 'Invitation de {name}',
    einladungSchliessen: 'Fermer l’invitation',
    oeffnen: 'Demander à Berta si on va bien ensemble',
    maeh: ['Bêê !', 'Bêêê.', 'Bêê ?', 'Continue à cliquer.', 'Je suis tout ouïe.']
  },

  projekte: {
    gianni: {
      kategorie: 'Marque & packaging',
      geschichte: 'Pour Gianni, nous avons redessiné les pots de gelato, le camion à glaces et le site web. Tout parle désormais le même langage.'
    },
    hotels: {
      kategorie: 'Hôtellerie & gestion de marque',
      geschichte: 'Plusieurs hôtels et restaurants de Zermatt et Täsch se présentent sous une marque commune.'
    },
    bauberufe: {
      kategorie: 'Associations & expérience live',
      geschichte: 'Avec l’association des entrepreneurs, un Skillpark commun a vu le jour, où l’on peut découvrir les métiers de la construction.'
    },
    kauwerk: {
      kategorie: 'Naming & branding',
      geschichte: 'Un laboratoire dentaire zurichois avait besoin d’un nouveau nom. Nous l’avons trouvé et avons créé l’identité visuelle qui va avec.'
    },
    praxis: {
      name: 'Cabinet médical 1800',
      kategorie: 'Création & web',
      geschichte: 'Pour l’ouverture du cabinet à Saas-Fee, nous avons développé l’identité visuelle et le site web.'
    },
    holzbau: {
      kategorie: 'Artisanat & marque employeur',
      geschichte: 'Sur les affiches de Holzbau AG, pas de mannequins : ce sont les collaboratrices et collaborateurs de l’entreprise.'
    },
    imboden: {
      kategorie: 'Marque employeur & contenu',
      geschichte: 'Un format maison sur les réseaux sociaux montre à quoi ressemble vraiment le travail sur le chantier.'
    },
    secusuisse: {
      kategorie: 'Technique & communication',
      geschichte: 'La technique de sécurité, expliquée du point de vue de la clientèle. Avec une nouvelle identité.'
    },
    lalden: {
      name: 'Commune de Lalden',
      kategorie: 'Identité communale & web',
      geschichte: 'Une identité visuelle qui fonctionne du portail communal jusqu’aux produits du village.'
    },
    aletsch: {
      kategorie: 'Tourisme & web',
      geschichte: 'Une présence numérique qui permet aux hôtes de planifier leur séjour de façon interactive.'
    },
    novoglace: {
      kategorie: 'Technique du bâtiment & recrutement',
      geschichte: 'Novoglace cherchait des spécialistes du froid et de la climatisation. Ensemble, nous avons développé une campagne pour les artisans et donné la parole à la clientèle sur le nouveau site web.'
    },
    academy: {
      kategorie: 'Journées pratiques au Future Hub',
      marke: 'Faire soi-même',
      knopf: 'Vers l’Academy',
      geschichte: 'Une journée avec vos tâches et nos coachs : sur l’IA dans le marketing, les réseaux sociaux, le site web ou vos processus. Ensuite, votre équipe le fait elle-même.'
    }
  },

  profile: {
    klein: {
      label: 'Petite entreprise',
      frage: 'Très bien. Chez nous, pas besoin d’être grand pour être pris au sérieux. Qu’est-ce qui t’occupe en ce moment ?',
      antworten: {
        website: {
          label: 'Un nouveau site web',
          titel: 'Un site web qui travaille pour toi.',
          text: 'Nous créons une présence qui montre ce que tu proposes et comment te joindre. Clair, rapide et sans fioritures.'
        },
        logo: {
          label: 'Juste un logo',
          titel: 'Un logo, c’est un bon début.',
          text: 'Nous demandons d’abord ce que ton entreprise représente. Il en naît un signe qui fonctionne en grand comme en petit.'
        },
        ki: {
          label: 'De l’aide avec l’IA',
          titel: 'L’IA, mais avec bon sens.',
          text: 'Dans notre Academy, tu découvres en une journée pratique où l’IA te fait gagner du temps pour les textes, les images et les processus. Sans tour de magie, avec tes propres tâches.'
        },
        social: {
          label: 'Réseaux sociaux',
          titel: 'Publier sans y passer tes soirées.',
          text: 'Nous planifions avec toi ce que tu montres et à quelle fréquence. Nous préparons images et textes pour que tu n’aies plus qu’à valider.'
        }
      }
    },
    startup: {
      label: 'Start-up',
      frage: 'Au début, beaucoup de choses sont ouvertes. De quoi as-tu besoin pour démarrer ?',
      antworten: {
        positionierung: {
          label: 'Le bon positionnement',
          titel: 'Qu’est-ce que tu représentes ?',
          text: 'Avant de créer, nous clarifions avec toi à qui tu t’adresses et ce qui te distingue des autres. Il en sort un plan que tu comprends.'
        },
        naming: {
          label: 'Naming & branding',
          titel: 'Un nom qui reste.',
          text: 'Nous cherchons un nom avec toi et lui donnons un visage. Dès le premier jour, tu te présentes comme une entreprise aboutie.'
        },
        aufmerksamkeit: {
          label: 'Attirer l’attention',
          titel: 'Pour qu’on te remarque.',
          text: 'Nous cherchons avec toi la présence qui se fait remarquer et qui reste. Mieux vaut une bonne idée que dix bruyantes.'
        },
        kunden: {
          label: 'Gagner de nouveaux clients',
          titel: 'Dès la première demande.',
          text: 'Nous regardons où se trouve ta future clientèle et allons la chercher là, avec un message clair.'
        }
      }
    },
    kmu: {
      label: 'PME',
      frage: 'Tu connais ton entreprise. Où aimerais-tu avoir un coup de main ?',
      antworten: {
        fachkraefte: {
          label: 'Recruter du personnel qualifié',
          titel: 'Montre qui travaille chez toi.',
          text: 'Les bonnes personnes veulent savoir chez qui elles arrivent. Nous montrons ton entreprise telle qu’elle est, avec les gens qui y travaillent.'
        },
        schulen: {
          label: 'Former les collaborateurs',
          titel: 'Pour que tout le monde raconte la même chose.',
          text: 'Nous rapprochons ton équipe de sa propre marque : ce que vous promettez, comment vous vous présentez et ce qui compte au contact de la clientèle.'
        },
        social: {
          label: 'Booster les réseaux sociaux',
          titel: 'Plus qu’un post par mois.',
          text: 'Nous développons avec toi des formats qui montrent ce qui se passe dans ton entreprise, et veillons à ce qu’ils paraissent régulièrement.'
        },
        image: {
          label: 'Renforcer l’image',
          titel: 'Montre ce que tu as dans le ventre.',
          text: 'Nous regardons comment on te perçoit aujourd’hui et comment tu veux être vu. Puis nous alignons identité, site web et communication.'
        }
      }
    },
    hotel: {
      label: 'Hôtel & tourisme',
      frage: 'Il s’agit de tes hôtes ou de ton équipe ? Dis-moi où le bât blesse.',
      antworten: {
        abheben: {
          label: 'Se démarquer sur le marché',
          titel: 'Ton établissement a une histoire.',
          text: 'Nous découvrons ce qui rend ton établissement unique et lui donnons un visage : du logo à l’univers visuel jusqu’à la carte des mets.'
        },
        buchungen: {
          label: 'Plus de réservations directes',
          titel: 'Les hôtes doivent réserver chez toi.',
          text: 'Nous montrons ton établissement de façon à ce que les hôtes arrivent directement chez toi. Site web, images et textes travaillent ensemble pour cela.'
        },
        auftritt: {
          label: 'Une image dépassée',
          titel: 'L’heure d’un coup de frais.',
          text: 'Nous gardons ce que tes hôtes aiment chez toi et renouvelons le reste : du logo à l’univers visuel jusqu’au site web.'
        },
        entlastung: {
          label: 'Être déchargé du marketing',
          titel: 'En saison, tu as autre chose à faire.',
          text: 'Nous planifions avec toi à l’avance et réalisons pendant que tu reçois tes hôtes. Tu n’as plus qu’à valider.'
        }
      }
    },
    verband: {
      label: 'Fédération & association',
      frage: 'Membres, comité, partenaires : chez vous, beaucoup de monde a son mot à dire. Quel est le sujet du moment ?',
      antworten: {
        bekanntheit: {
          label: 'Gagner en notoriété',
          titel: 'Pour qu’on vous connaisse.',
          text: 'Nous développons des campagnes qui montrent ce que vous défendez et qui passent là où se trouvent vos publics.'
        },
        messen: {
          label: 'Rendre les salons plus vivants',
          titel: 'Un stand où l’on s’arrête.',
          text: 'Nous pensons votre présence comme une expérience : les visiteuses et visiteurs mettent la main à la pâte, essaient et repartent avec quelque chose.'
        },
        vereinen: {
          label: 'Rassembler les gens',
          titel: 'Beaucoup de voix, une direction.',
          text: 'Nous impliquons les parties prenantes tôt et animons jusqu’à ce qu’une vision commune se dessine. Ensuite, tout le monde tire à la même corde.'
        },
        berufe: {
          label: 'Faire connaître les métiers',
          titel: 'Des métiers à toucher du doigt.',
          text: 'Nous montrons aux jeunes et aux parents à quoi ressemble vraiment un métier : avec de vraies personnes et de vraies tâches plutôt qu’un langage de brochure.'
        }
      }
    },
    industrie: {
      label: 'Industrie & grande entreprise',
      frage: 'Les grandes structures, nous connaissons. Où votre équipe a-t-elle besoin de renfort ?',
      antworten: {
        fachkraefte: {
          label: 'Recruter du personnel qualifié',
          titel: 'Montrez comment c’est vraiment chez vous.',
          text: 'Les spécialistes regardent de près. Nous rendons visible la façon dont on travaille chez vous, avec de vraies personnes de l’entreprise.'
        },
        befaehigen: {
          label: 'Donner les moyens aux collaborateurs',
          titel: 'Pour que chacun sache ce que vous représentez.',
          text: 'Nous rendons votre marque tangible pour vos collaborateurs, afin qu’ils puissent la porter eux-mêmes au quotidien.'
        },
        kultur: {
          label: 'Ancrer la culture et les valeurs',
          titel: 'Des valeurs qui se vivent au quotidien.',
          text: 'Nous définissons avec vous ce qui vous caractérise et le portons là où ça compte : dans les processus, les espaces et les échanges, pas seulement dans la charte.'
        },
        image: {
          label: 'Améliorer l’image',
          titel: 'Comment on vous voit.',
          text: 'Nous regardons comment vous êtes perçus aujourd’hui et alignons marque, site web et communication.'
        }
      }
    },
    gemeinde: {
      label: 'Communes',
      frage: 'Qu’est-ce qui doit devenir plus simple pour votre population ?',
      antworten: {
        auftritt: {
          label: 'Renouveler l’image',
          titel: 'Un visage pour votre commune.',
          text: 'Nous développons une identité visuelle qui fonctionne du portail communal jusqu’aux produits du village.'
        },
        website: {
          label: 'Clarifier le site web',
          titel: 'Trouver au lieu de chercher.',
          text: 'Nous construisons le site web à partir des questions des gens. Ainsi, ils trouvent ce qu’ils cherchent sans connaître l’organigramme.'
        },
        sensibilisieren: {
          label: 'Sensibiliser la population',
          titel: 'Pour que le message passe.',
          text: 'Nous écrivons et concevons de façon à ce que tout le monde comprenne : langage clair, images claires, sur papier et en ligne.'
        },
        social: {
          label: 'Développer les réseaux sociaux',
          titel: 'Proche de la population.',
          text: 'Nous développons avec vous des canaux qui informent et montrent ce qui se passe au village. Avec un plan qui trouve sa place à côté du quotidien administratif.'
        }
      }
    },
    anderes: {
      label: 'Autre chose',
      frage: 'Alors je pose la question autrement : qu’est-ce qui compte le plus pour toi dans une agence ?',
      antworten: {
        mitdenken: {
          label: 'Une réflexion proactive',
          titel: 'Nous nous manifestons avant que tu demandes.',
          text: 'Nous voulons comprendre ce que tu veux atteindre et apportons des idées, même quand personne ne les a demandées.'
        },
        entlastung: {
          label: 'Être soulagé au quotidien',
          titel: 'Délègue, nous restons dessus.',
          text: 'Nous reprenons ce qui reste en plan chez toi : planifier, concevoir, réaliser. Tu valides et gardes la tête libre pour les affaires courantes.'
        },
        ganzheitlich: {
          label: 'Une communication globale',
          titel: 'Tout d’une seule pièce.',
          text: 'Stratégie, design, site web, campagnes : chez nous, tout est au même endroit. Ainsi, à la fin, tout s’accorde.'
        },
        wissen: {
          label: 'S’approprier le savoir',
          titel: 'Un savoir qui reste chez vous.',
          text: 'Dans notre Academy, votre équipe travaille une journée avec nos coachs sur vos propres tâches. Ce que vous y apprenez, vous le faites ensuite vous-mêmes.'
        }
      }
    }
  }
};
