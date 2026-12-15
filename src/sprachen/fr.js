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
    rolle: 'L’agente nez noir',
    begruessung: 'Alors ? Tu penses qu’on va bien ensemble ?',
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
    }
  },

  profile: {
    klein: {
      label: 'Petite entreprise',
      frage: 'Très bien. Chez nous, pas besoin d’être grand pour être pris au sérieux. Qu’est-ce qui compte pour toi ?',
      antworten: {
        budget: {
          label: 'Un petit budget',
          titel: 'Commencer petit, c’est possible chez nous.',
          text: 'Nous regardons d’abord ce que ton budget permet et commençons par ce qui rapporte le plus. Le reste pourra grandir plus tard.'
        },
        logo: {
          label: 'Juste un logo',
          titel: 'Un logo, c’est un bon début.',
          text: 'Nous demandons d’abord ce que ton entreprise représente. Il en naît un signe qui fonctionne en grand comme en petit.'
        },
        schnell: {
          label: 'Démarrer vite',
          titel: 'Alors on y va.',
          text: 'Une courte discussion, une première idée, une prochaine étape claire. Les longues phases de concept, on s’en passe si tu n’en as pas besoin.'
        },
        kontakt: {
          label: 'Un contact direct',
          titel: 'Tu parles à des personnes.',
          text: 'Tu as une personne de contact qui connaît ton projet. Tes questions, tu les règles directement avec elle.'
        }
      }
    },
    startup: {
      label: 'Start-up',
      frage: 'Au début, beaucoup de choses sont ouvertes. De quoi as-tu besoin pour démarrer ?',
      antworten: {
        name: {
          label: 'Nom & première identité',
          titel: 'Un nom qui reste.',
          text: 'Nous cherchons un nom avec toi et lui donnons un visage. Dès le premier jour, tu te présentes comme une entreprise aboutie.'
        },
        budget: {
          label: 'Budget maîtrisé',
          titel: 'D’abord le nécessaire, ensuite le beau.',
          text: 'Nous définissons avec toi ce qu’il faut vraiment pour démarrer et te disons à l’avance ce que ça coûte. Tu pourras développer plus tard.'
        },
        mitdenken: {
          label: 'Quelqu’un qui réfléchit avec moi',
          titel: 'Nous réfléchissons avec toi.',
          text: 'Avant de créer, nous posons des questions : qui doit te trouver, et pourquoi devrait-il rester ? Il en sort un plan que tu comprends.'
        },
        website: {
          label: 'Un premier site web',
          titel: 'Un site web qui suffit pour démarrer.',
          text: 'Nous te construisons un site qui dit qui tu es et comment te joindre. Il pourra grandir avec toi.'
        }
      }
    },
    kmu: {
      label: 'PME & artisanat',
      frage: 'Tu connais ton entreprise. Où aimerais-tu avoir un coup de main ?',
      antworten: {
        fachkraefte: {
          label: 'Recruter du personnel qualifié',
          titel: 'Montre qui travaille chez toi.',
          text: 'Les bons profils veulent savoir chez qui ils arrivent. Nous montrons ton entreprise telle qu’elle est, avec les personnes qui y travaillent.'
        },
        anfragen: {
          label: 'Plus de demandes',
          titel: 'Où sont les bonnes personnes ?',
          text: 'Avec toi, nous regardons qui tu veux atteindre et où ces personnes te croisent aujourd’hui. C’est là que nous partons avec une première idée.'
        },
        abgeben: {
          label: 'Déléguer le marketing',
          titel: 'Délègue, on s’en occupe.',
          text: 'Nous reprenons ce qui reste en suspens chez toi : planifier, créer, réaliser. Tu valides et gardes l’esprit libre pour le quotidien.'
        },
        naehe: {
          label: 'De la proximité',
          titel: 'Nous ne sommes pas loin.',
          text: 'Nous sommes en Valais et passons volontiers chez toi. Bien des choses se règlent plus vite autour d’une table que par e-mail.'
        }
      }
    },
    hotel: {
      label: 'Hôtel & tourisme',
      frage: 'Il s’agit de tes hôtes ou de ton équipe ? Dis-moi où le bât blesse.',
      antworten: {
        buchungen: {
          label: 'Plus de réservations directes',
          titel: 'Tes hôtes doivent réserver chez toi.',
          text: 'Nous présentons ton établissement de façon que les hôtes arrivent directement chez toi. Site web, images et textes y travaillent ensemble.'
        },
        haus: {
          label: 'Montrer notre établissement',
          titel: 'Ton établissement a une histoire.',
          text: 'Nous découvrons ce qui rend ton établissement unique et lui donnons un visage : du logo à l’univers visuel, jusqu’à la carte des menus.'
        },
        entlastung: {
          label: 'Un soulagement au quotidien',
          titel: 'En saison, tu as autre chose à faire.',
          text: 'Nous planifions à l’avance avec toi et réalisons pendant que tu accueilles tes hôtes. Tu n’as plus qu’à valider.'
        },
        kontakt: {
          label: 'Un contact fixe',
          titel: 'Une personne qui connaît ton établissement.',
          text: 'Tu expliques ton établissement une fois. Ensuite, ta personne de contact chez nous sait comment vous fonctionnez et ce qui vient ensuite.'
        }
      }
    },
    verband: {
      label: 'Fédération & association',
      frage: 'Membres, comité, partenaires : chez vous, beaucoup de monde a son mot à dire. Quel est le sujet du moment ?',
      antworten: {
        tisch: {
          label: 'Tout le monde à la même table',
          titel: 'Beaucoup de voix, une direction.',
          text: 'Nous impliquons tôt les personnes concernées et animons les échanges jusqu’à obtenir une vision commune. Ensuite, tout le monde tire à la même corde.'
        },
        mitglieder: {
          label: 'Atteindre les membres',
          titel: 'Pour que ça arrive jusqu’aux membres.',
          text: 'Nous regardons ce que vos membres lisent vraiment, et où. Il en naît une communication qui ne se perd pas dans la boîte de réception.'
        },
        anlass: {
          label: 'Un événement fort',
          titel: 'Un événement dont on parle.',
          text: 'Nous pensons votre événement comme une expérience : de l’idée à la présence sur place, jusqu’à ce qu’il en reste après.'
        },
        sprachen: {
          label: 'Plusieurs langues',
          titel: 'Une idée, plusieurs langues.',
          text: 'Nous concevons les campagnes en plusieurs langues dès le départ, pour qu’elles sonnent juste dans chaque langue et pas seulement traduites.'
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
        technik: {
          label: 'Expliquer la technique',
          titel: 'Le compliqué peut sonner simple.',
          text: 'Nous nous faisons expliquer votre technique jusqu’à la comprendre. Ensuite, nous la racontons du point de vue de celles et ceux qui doivent l’acheter.'
        },
        teams: {
          label: 'Coordonner les équipes',
          titel: 'Nous nous intégrons à vos processus.',
          text: 'Marketing, vente, direction : nous travaillons avec des interlocuteurs fixes et des validations claires, pour que chacun sache où il en est.'
        },
        wirkung: {
          label: 'Mesurer l’impact',
          titel: 'Qu’est-ce que ça a apporté ?',
          text: 'Avant de commencer, nous définissons comment mesurer le succès, puis nous vous montrons les chiffres. Même ceux qui ne sont pas encore bons.'
        }
      }
    },
    gemeinde: {
      label: 'Commune & institution',
      frage: 'Qu’est-ce qui doit devenir plus simple pour votre population ou votre public cible ?',
      antworten: {
        menschen: {
          label: 'Atteindre les gens',
          titel: 'Compréhensible pour tout le monde.',
          text: 'Nous écrivons et concevons pour que tout le monde comprenne : un langage clair, des chemins clairs, sur papier et en numérique.'
        },
        digital: {
          label: 'Offres numériques',
          titel: 'Régler en ligne ce qui peut l’être.',
          text: 'Nous construisons les offres numériques à partir des questions des gens. Ils trouvent ainsi ce qu’ils cherchent sans connaître l’organigramme.'
        },
        beteiligte: {
          label: 'Impliquer les parties prenantes',
          titel: 'Tout le monde à bord dès le début.',
          text: 'Autorités, administration, population : nous impliquons tôt les parties prenantes, pour que le résultat soit porté par tous.'
        },
        sprachen: {
          label: 'Plusieurs langues',
          titel: 'Un message, plusieurs langues.',
          text: 'Nous prévoyons la communication multilingue dès le départ, pour qu’aucune langue ne devienne une note de bas de page.'
        }
      }
    },
    anderes: {
      label: 'Autre chose',
      frage: 'Alors je pose la question autrement : qu’est-ce qui compte le plus pour toi dans une agence ?',
      antworten: {
        mitdenken: {
          label: 'Quelqu’un qui réfléchit avec moi',
          titel: 'Nous posons des questions.',
          text: 'Nous voulons d’abord comprendre ce que tu veux atteindre. Parfois, la solution est alors différente de celle avec laquelle tu es venu.'
        },
        preis: {
          label: 'Un prix clair',
          titel: 'Tu sais à l’avance ce que ça coûte.',
          text: 'Tu reçois une offre que tu comprends avant que nous commencions. Si quelque chose change, nous en parlons d’abord.'
        },
        kontakt: {
          label: 'Un contact direct',
          titel: 'Tu parles à des personnes.',
          text: 'Tu as une personne de contact qui connaît ton projet. Tes questions, tu les règles directement avec elle.'
        },
        sichtbarkeit: {
          label: 'Plus de visibilité',
          titel: 'Être vu et reconnu.',
          text: 'Nous regardons où se trouve ta clientèle et faisons en sorte que tu y sois reconnu.'
        }
      }
    }
  }
};
