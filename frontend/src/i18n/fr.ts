import type { Translations } from "./en";

const fr: Translations = {
  "common": {
    "loading": "Chargement...",
    "cancel": "Annuler",
    "save": "Enregistrer",
    "saving": "Enregistrement...",
    "edit": "Modifier",
    "delete": "Supprimer",
    "error": "Quelque chose a mal tourné",
    "copy": "Copier",
    "copied": "Copié",
    "language": "Langue",
    "close": "Fermer",
    "confirm": "Confirmer",
    "dismiss": "Fermer",
    "time": "Heure",
    "dateFormat": "JJ/MM/AAAA",
    "invalidDate": "Saisissez une date valide au format JJ/MM/AAAA.",
    "earliestDate": "Saisissez une date égale ou postérieure au {{date}}."
  },
  "offline": {
    "offline": "Hors ligne",
    "onlineWaiting": "En ligne · {{count}} modifications en attente",
    "syncing": "Synchronisation en cours",
    "synced": "Tout est synchronisé",
    "internetRequired": "Une connexion Internet est nécessaire pour cette action.",
    "pending": "Pas encore synchronisé",
    "syncingItem": "Synchronisation en cours",
    "localDraft": "Enregistré uniquement sur cet appareil",
    "deleteDraft": "Supprimer le brouillon"
  },
  "install": {
    "cta": "Installer l'application",
    "ios": {
      "title": "Installer friendflow",
      "subtitle": "Ajouter à votre écran d'accueil",
      "step1": "Appuyez sur le bouton Partager dans Safari",
      "step2": "Faites défiler vers le bas et appuyez sur Ajouter à l'écran d'accueil",
      "step3": "Appuyez sur Ajouter pour terminer"
    }
  },
  "theme": {
    "aria": "Thème couleur",
    "mode": "Mode d’affichage",
    "accent": "Couleur d’accent",
    "accentAria": "Couleur d’accent",
    "light": "Clair",
    "dark": "Sombre",
    "system": "Système",
    "accents": {
      "indigo": "Indigo",
      "ocean": "Océan",
      "emerald": "Émeraude",
      "rose": "Rubis",
      "lavender": "Lavande",
      "sky": "Bleu ciel",
      "peach": "Pêche",
      "pink": "Rose pastel"
    },
    "headerIcon": {
      "title": "Icône dans l’en-tête",
      "subtitle": "Affiche l’icône friendflow à côté du nom dans l’en-tête de l’application."
    },
    "focusedMode": {
      "title": "Mode concentration",
      "subtitle": "Masque les titres et descriptions d’introduction pour une vue plus compacte."
    }
  },
  "layout": {
    "signOut": "Déconnexion",
    "account": "Compte",
    "settings": "Paramètres",
    "admin": "Administrateur",
    "adminWithPending": "Admin ({{count}} en attente)",
    "menu": "Menu",
    "personalCalendar": "Mon agenda",
    "personalShopping": "Mes courses",
    "personalTasks": "Mes tâches",
    "dashboard": "Tableau de bord",
    "backToDashboard": "Retour à l'aperçu",
    "footer": "friendflow - auto-hébergé pour vous et vos proches"
  },
  "mobileNav": {
    "aria": "Navigation primaire",
    "home": "Accueil",
    "calendar": "Calendrier",
    "shopping": "Courses",
    "tasks": "Tâches",
    "account": "Compte",
    "settings": "Paramètres"
  },
  "notFound": {
    "title": "Non trouvé",
    "subtitle": "Cette page n'existe pas."
  },
  "legal": {
    "privacyPolicy": "Politique de confidentialité",
    "support": "Assistance",
    "accountDeletion": "Suppression du compte",
    "termsOfService": "Conditions d'utilisation",
    "backHome": "Accueil"
  },
  "instance": {
    "public": {
      "label": "Instance publique",
      "hint": "N'importe qui peut s'inscrire"
    },
    "private": {
      "label": "Instance privée",
      "hint": "approbation administrative requise"
    }
  },
  "appUpdate": {
    "currentVersion": "Version actuelle de l'application",
    "requiredVersion": "Version requise",
    "unknownVersion": "Inconnu",
    "checkIosAction": "Vérifiez l'App Store",
    "checkAndroidAction": "Vérifiez le Play Store",
    "reloadAction": "Recharger l'application",
    "required": {
      "title": "Mise à jour requise",
      "body": "Ce serveur a été mis à jour et ne supporte plus la version de votre application installée. Mettre à jour l'application pour continuer."
    },
    "available": {
      "body": "Une nouvelle version de l'application est disponible.",
      "pendingIos": "Une nouvelle version de l'application est en route. Vérifiez l'App Store — s'il n'apparaît pas encore, Apple est probablement encore en train de l'examiner. Ça peut prendre un peu de temps.",
      "pendingAndroid": "Une nouvelle version de l'application est en route. Vérifiez le Play Store — s'il n'apparaît pas encore, Google est probablement encore en train de l'examiner. Ça peut prendre un peu de temps."
    }
  },
  "landing": {
    "nav": {
      "signIn": "Connexion",
      "signUp": "Commencez",
      "github": "C'est pas vrai."
    },
    "license": {
      "short": "AGPL-3.0",
      "tooltip": "Licence publique générale GNU Affero v3.0"
    },
    "hero": {
      "eyebrow": "Une application pour votre groupe",
      "title": "Une base calme pour votre équipage.",
      "titlePhrases": [
        "Prévoyez des voyages ensemble.",
        "Diviser les dépenses équitablement.",
        "Coordonner les horaires.",
        "Partagez les listes d'achats.",
        "Saisir des souvenirs.",
        "Voyagez en équipe."
      ],
      "subtitle": "Planifiez des voyages, fractionnez les dépenses, alignez les horaires, partagez les listes d'achats – tous avec les mêmes personnes, dans un endroit clair. Vous pouvez également exécuter friendflow sur votre propre serveur : aucun suivi, aucune annonce, vos règles.",
      "ctaPrimary": "Créer votre compte",
      "ctaSecondary": "J'ai déjà un compte.",
      "ctaGithub": "Afficher la source",
      "bullet1": "Groupes illimités, voyages et dépenses",
      "bullet2": "Fonctionne hors ligne sur votre téléphone (PWA)",
      "bullet3": "Vos données restent sur votre serveur",
      "bullet4": "Anglais & allemand construit en"
    },
    "mock": {
      "trip": {
        "title": "Fin de semaine à Lisbonne",
        "subtitle": "7 juin - 10 juin - 5 personnes"
      },
      "split": {
        "title": "Dîner @ Marché du temps libre",
        "subtitle": "Anna payée - 4 actions"
      },
      "calendar": {
        "title": "Départ de l'aéroport",
        "subtitle": "ven 16:40 - Tom"
      },
      "shopping": {
        "title": "Épiceries pour plats",
        "subtitle": "6 points ouverts"
      }
    },
    "trust": {
      "privacy": "Vie privée - premier",
      "selfHosted": "Auto-accueil",
      "pwa": "Application installable",
      "multiLang": "EN & DE"
    },
    "features": {
      "eyebrow": "Ce que vous obtenez",
      "title": "Quatre outils qui travaillent ensemble.",
      "subtitle": "Chaque fonction vit à l'intérieur d'un groupe, de sorte que les mêmes personnes avec lesquelles vous partagez la facture peuvent également voir le plan de voyage, le calendrier partagé et la liste des achats.",
      "splitwise": {
        "title": "Frais partagés",
        "body": "Log qui a payé pour quoi, divisé inégalement, s'installe dans un robinet. Paramètres multi-devises et par groupe inclus."
      },
      "trips": {
        "title": "Planification des voyages",
        "body": "Planifiez plusieurs voyages par groupe. Recueillir des liens, construire un itinéraire quotidien, tenir une liste d'emballage partagée et voir tout dans le calendrier."
      },
      "calendar": {
        "title": "Calendrier des groupes",
        "body": "Mois et points de vue à l'ordre du jour, partagés avec tous les membres du groupe. Les entrées de l'itinéraire de voyage apparaissent ici automatiquement."
      },
      "shopping": {
        "title": "Listes de courses",
        "body": "Listes en temps réel pour l'appartement ou le prochain voyage. Vérifiez les choses ensemble sans crier dans la cuisine."
      },
      "tasks": {
        "title": "Tâches partagées",
        "body": "Diviser les corvées et les courses dans l'appartement. Assigner les gens, fixer les dates d'échéance et les priorités - plus de notes collantes passives et agressives."
      }
    },
    "tour": {
      "eyebrow": "Un coup d'œil à l'intérieur",
      "title": "Voir friendflow au travail.",
      "subtitle": "Chaque outil, en croquis à un écran. Ces maquettes sont rendues en direct dans la page - ce que vous voyez est ce que vous obtenez une fois que vous vous connectez.",
      "you": "Toi",
      "splitwise": {
        "eyebrow": "Frais partagés",
        "body": "Soldes, transferts suggérés et un historique complet de qui a payé pour quoi - à un point de vue, par groupe.",
        "b1": "Soldes vivants pour chaque membre",
        "b2": "Règlement simplifié ou direct, votre choix",
        "b3": "Enregistrer les transferts, régler dans un robinet",
        "balanceLabel": "Votre solde",
        "suggestLabel": "Transferts suggérés",
        "graphLabel": "Graphique des flux de trésorerie",
        "modeSimplified": "Simplifié",
        "modeDirect": "Direct"
      },
      "trips": {
        "eyebrow": "Planification des voyages",
        "body": "Recueillir des liens, construire un itinéraire quotidien, surveiller le budget - un espace de travail complet pour le groupe.",
        "b1": "Itinéraire quotidien avec horaires",
        "b2": "Tableau de liaison avec prévisualisations et votes",
        "b3": "Budget lié au grand livre du groupe",
        "day1": "Vendredi 7 juin",
        "day2": "Sat, 8 juin",
        "item1": "Pick-up aéroport",
        "item2": "Enregistrement Airbnb",
        "item3": "Croisière portuaire",
        "item4": "Dîner @ Temps mort",
        "budgetLabel": "Budget des voyages"
      },
      "calendar": {
        "eyebrow": "Calendrier des groupes",
        "body": "Mois et points de vue à l'ordre du jour, partagés avec tous les membres du groupe. Les entrées de l'itinéraire de voyage apparaissent ici automatiquement.",
        "b1": "Vues sur le mois, la semaine et l'ordre du jour",
        "b2": "Événements toute la journée et à temps",
        "b3": "Entrées de voyage automatiquement",
        "month": "Juin 2026",
        "hint": "Appuyez sur une journée pour plus de détails",
        "d1": "Pays",
        "d2": "Tu es",
        "d3": "Nous",
        "d4": "Th",
        "d5": "En",
        "d6": "Sa",
        "d7": "Suède",
        "eventDay": "Sat, 20 juin",
        "eventTitle": "Fête d'été chez Luca",
        "eventDay2": "Sat, 8 juin",
        "eventTitle2": "Croisière portuaire",
        "fromTrip": "Voyage"
      },
      "shopping": {
        "eyebrow": "Liste des achats",
        "body": "Listes en temps réel pour l'appartement ou le prochain voyage. Vérifiez les choses ensemble sans crier dans la cuisine.",
        "b1": "Tout le monde voit les mises à jour instantanément",
        "b2": "Assigner, ou laisser ouvert pour quiconque va en premier",
        "b3": "Effacer les éléments complétés dans un seul robinet",
        "openCount_one": "{{count}} ouvrir l'élément",
        "openCount_other": "{{count}} ouvrir des éléments",
        "live": "Vivre",
        "open": "ouvert",
        "i1": "Lait",
        "i2": "Pain",
        "i3": "Café",
        "i4": "Pommes de terre",
        "i5": "Avocats"
      },
      "tasks": {
        "eyebrow": "Tâches partagées",
        "body": "Séparez les corvées et les courses dans l'appartement. Assigner les gens, fixer les dates d'échéance, suivre les priorités - et voir qui a finalement fait les plats.",
        "b1": "Attribuer des tâches à tout membre du groupe",
        "b2": "Dates d'échéance avec retard / aujourd'hui / bientôt jetons",
        "b3": "Priorités pour garder les choses urgentes visibles",
        "t1": "Nettoyer la salle de bains",
        "t2": "Sors la poubelle.",
        "t3": "Commande de nouvelles éponges",
        "t4": "Vider le lave-vaisselle",
        "priHigh": "Haut",
        "priLow": "Faible",
        "dueToday": "Aujourd'hui",
        "dueTomorrow": "Demain",
        "dueWeek": "En 4 jours",
        "assigned": "Affecté à {{name}}",
        "doneBy": "Fait par {{name}}"
      }
    },
    "how": {
      "eyebrow": "Comment ça marche",
      "title": "Trois étapes pour votre groupe.",
      "subtitle": "Créez un groupe, invitez vos collaborateurs, ouvrez les outils dont vous avez besoin – pas de détours, pas de brouillage.",
      "step1": {
        "title": "Créer un groupe",
        "body": "Un groupe est un cercle d'amis - un appartement, un équipage, un voyage. Nommez-le, fixez une devise."
      },
      "step2": {
        "title": "Invitez votre peuple",
        "body": "Partagez un code, un lien ou un code QR. Pas de chaînes d'email, pas de spam."
      },
      "step3": {
        "title": "Ouvrir les outils",
        "body": "Choisissez ceux dont vous avez besoin - les dépenses, les voyages, le calendrier, les achats. Tout le reste reste hors de vue."
      }
    },
    "values": {
      "eyebrow": "Confiance & contrôle",
      "title": "Construit pour le long terme.",
      "subtitle": "friendflow est un logiciel ouvert et honnête. Pas de comptes que vous ne pouvez pas supprimer, pas d'analyse en regardant chaque robinet.",
      "privacy": {
        "title": "Vos données, vos règles",
        "body": "Il n'y a pas de SaaS central. L'instance sur laquelle vous vous inscrivez est celle que vous avez choisie de faire confiance."
      },
      "selfHosted": {
        "title": "Exécute partout",
        "body": "Deux contenants par osier. Un petit VPS est plus que suffisant pour un groupe d'amis.",
        "cta": "Source sur GitHub"
      },
      "pwa": {
        "title": "Écran d'accueil prêt",
        "body": "Installe comme une application sur iOS et Android. Se sent natif, se met à jour."
      },
      "open": {
        "title": "Pas de verrouillage",
        "body": "Postgres standard - vos données sont les vôtres, exportables et inspectables."
      }
    },
    "faq": {
      "eyebrow": "FAQ",
      "title": "Questions, réponses brèves.",
      "subtitle": "Autre chose ? Demandez à celui qui dirige cette instance.",
      "cost": {
        "q": "Combien ça coûte ?",
        "a": "friendflow lui-même est libre. Vous ne payez que pour le petit serveur sur lequel vous l'exécutez - souvent quelques euros par mois."
      },
      "data": {
        "q": "Où sont stockées mes données ?",
        "a": "Sur le serveur exact dont vous lisez l'URL en ce moment. Rien n'est envoyé à un tiers."
      },
      "mobile": {
        "q": "Il y a une application mobile ?",
        "a": "Oui - le site Web s'installe comme une application web progressive sur iOS et Android. Pas besoin d'app store."
      },
      "invite": {
        "q": "Mes amis ont besoin d'un compte ?",
        "a": "Ils s'inscrivent avec un email et un mot de passe sur cette instance. Tout le monde reste dans le groupe vous invite à partager."
      }
    },
    "finalCta": {
      "title": "Prêt à arrêter de jongler avec cinq applications de chat ?",
      "subtitle": "Commencez un groupe, invitez votre équipe et gardez le prochain voyage, le dîner et la décision d'appartement dans un endroit calme.",
      "ctaPrimary": "Créer votre compte",
      "ctaSecondary": "Connexion"
    }
  },
  "auth": {
    "login": {
      "title": "Connexion",
      "subtitle": "Bienvenue.",
      "submit": "Connexion",
      "submitting": "Se connecter...",
      "noAccount": "Pas encore de compte ?",
      "register": "Inscrivez-vous",
      "failed": "La connexion a échoué",
      "forgotPassword": "Mot de passe oublié ?"
    },
    "register": {
      "title": "Créer un compte",
      "subtitle": "Ça prend 30 secondes.",
      "submit": "Inscrivez-vous",
      "submitting": "Création de compte...",
      "hasAccount": "Vous avez déjà un compte ?",
      "login": "Connexion",
      "passwordHint": "Au moins 8 caractères.",
      "failed": "L'enregistrement a échoué"
    },
    "forgot": {
      "title": "Réinitialiser votre mot de passe",
      "subtitle": "Entrez votre email et nous vous enverrons un lien pour choisir un nouveau mot de passe.",
      "submit": "Envoyer le lien de réinitialisation",
      "submitting": "Envoyer...",
      "failed": "Impossible d'envoyer le lien de réinitialisation",
      "backToLogin": "Retour à la connexion",
      "sentTitle": "Vérifiez votre boîte de réception",
      "sentBody": "Si un compte existe pour ce courriel, nous venons d'envoyer un lien pour réinitialiser votre mot de passe.",
      "sentHint": "Le lien est valable 1 heure. N'oubliez pas de vérifier votre dossier spam."
    },
    "reset": {
      "title": "Choisissez un nouveau mot de passe",
      "subtitle": "Choisissez quelque chose dont vous vous souviendrez - au moins 8 caractères.",
      "newPassword": "Nouveau mot de passe",
      "confirmPassword": "Confirmer le nouveau mot de passe",
      "submit": "Enregistrer un nouveau mot de passe",
      "submitting": "Sauver...",
      "failed": "Impossible de réinitialiser le mot de passe",
      "errorShort": "Le mot de passe doit être au moins 8 caractères.",
      "errorMismatch": "Les deux mots de passe ne correspondent pas.",
      "doneTitle": "Mot de passe mis à jour",
      "doneBody": "Vous pouvez vous connecter avec votre nouveau mot de passe maintenant.",
      "goToLogin": "Connexion",
      "invalidTitle": "Lien de réinitialisation non valide",
      "invalidBody": "Ce lien manque un jeton ou n'est plus valide. Demandez un nouveau pour continuer.",
      "requestNew": "Demander un nouveau lien"
    },
    "fields": {
      "email": "Courriel",
      "password": "Mot de passe",
      "displayName": "Afficher le nom"
    },
    "instance": {
      "title": "Choisir une instance",
      "subtitle": "Gardez la connexion simple par défaut, ou pointez l'application sur votre propre serveur privé friendflow.",
      "switchAction": "Autre instance",
      "currentAction": "Cas: {{label}}",
      "activeLabel": "Instance actuelle",
      "defaultHint": "La cible standard de connexion de l'application.",
      "defaultSelected": "Sélectionné",
      "useDefault": "Utiliser {{label}}",
      "customLabel": "Privé / propre instance",
      "customHint": "Saisissez l'URL de la racine publique de votre installation friendflow.",
      "useCustom": "Utiliser cette instance",
      "validating": "Vérification de l'instance...",
      "invalidUrl": "Saisissez une URL d'instance valide. Utilisez https:// pour les serveurs distants.",
      "unreachable": "Cette instance n'a pas pu être atteinte ou ne ressemble pas à un serveur compatible friendflow.",
      "customAcknowledgement": "Je comprends que cette instance peut être exploitée par quelqu'un d'autre, et que sa politique de confidentialité, son support et son processus de suppression de compte s'appliquent là.",
      "ackRequired": "Confirmez l'avis d'instance personnalisé avant de changer."
    }
  },
  "pending": {
    "title": "En attente d ' approbation",
    "body": "Votre compte a été créé. Un administrateur doit l'approuver avant de pouvoir vous connecter.",
    "hint": "Demandez à la personne qui dirige cette instance d'approuver votre compte - vous pourrez vous connecter ultérieurement.",
    "loginLink": "Retour à la connexion"
  },
  "account": {
    "title": "Paramètres et compte",
    "subtitle": "Gérez vos préférences, profil, sécurité et accès à l'application.",
    "profile": {
      "title": "Profil",
      "subtitle": "Modifiez le nom que les autres personnes de vos groupes voient.",
      "submit": "Enregistrer le profil",
      "saved": "Profil mis à jour.",
      "errors": {
        "displayNameShort": "Le nom d'affichage doit être d'au moins 2 caractères."
      }
    },
    "preferences": {
      "title": "Apparence & langue",
      "subtitle": "Personnalisez l’apparence de friendflow et la langue utilisée sur cet appareil."
    },
    "access": {
      "title": "App & accès",
      "subtitle": "Gérez l’accès à l’application et votre session actuelle."
    },
    "password": {
      "title": "Mot de passe",
      "subtitle": "Changez votre mot de passe sans quitter l'application.",
      "current": "Mot de passe actuel",
      "submit": "Modifier le mot de passe",
      "saved": "Mot de passe mis à jour."
    },
    "delete": {
      "title": "Supprimer le compte",
      "subtitle": "Supprimez définitivement ce compte de cette instance.",
      "warning": "Cela ne peut être annulé. Les données personnelles sont automatiquement supprimées. L'historique de groupe partagé peut rester avec une étiquette d'utilisateur supprimée afin que le groupe reste utilisable pour les autres membres.",
      "password": "Mot de passe actuel",
      "submit": "Supprimer le compte",
      "confirmTitle": "Supprimer ce compte ?",
      "confirmBody": "Ceci désactive définitivement votre connexion sur cette instance, supprime les données personnelles uniquement et laisse l'historique de groupe partagé anonymisé au besoin.",
      "deleted": "Compte supprimé.",
      "errors": {
        "passwordRequired": "Saisissez votre mot de passe actuel pour supprimer ce compte."
      }
    },
    "about": {
      "title": "À propos et mentions légales",
      "subtitle": "friendflow {{version}}"
    }
  },
  "dashboard": {
    "eyebrow": "Vos groupes",
    "greeting": "Hé {{name}} - choisissez un groupe",
    "subtitle": "Un groupe est votre cercle d'amis (plat, voyage, équipage, ...). Chaque groupe a ses propres membres et outils.",
    "yourGroups": "Groupes",
    "personalTools": "Pour toi",
    "personalCalendarDescription": "Des événements privés que vous seul voyez - indépendamment de tout groupe.",
    "personalShoppingDescription": "Les listes d'achats privés que vous voyez, ainsi qu'un aperçu rapide des listes de chaque groupe.",
    "personalTasksDescription": "Todos privés plus chaque tâche de groupe qui vous est assignée - tous en un seul endroit.",
    "open": "Ouvrir",
    "shortcutsTitle": "Raccourcis",
    "shortcutsHint": "Ajoutez des outils d'un groupe avec le bouton étoile.",
    "groupOverview": "Aperçu du groupe",
    "join": "Rejoignez",
    "newGroup": "Nouveau groupe",
    "memberCount_one": "Membre {{count}}",
    "memberCount_other": "Membres de {{count}}",
    "inviteCode": "Code d'invitation",
    "inviteClosed": "fermé",
    "roleOwner": "Propriétaire",
    "empty": {
      "title": "Pas encore de groupe",
      "description": "Créez un groupe pour votre appartement, un voyage ou votre équipage régulier - ou rejoignez un code d'invitation. Vous pouvez toujours utiliser vos propres outils personnels."
    },
    "onboarding": {
      "title": "Commencez à votre rythme",
      "description": "Ces étapes ne sont que des suggestions. Vous pouvez fermer ceci et continuer à utiliser toutes les parties de friendflow.",
      "profile": "Compte prêt",
      "group": "Créer ou rejoindre un groupe",
      "tool": "Ajouter un premier raccourci",
      "dismiss": "Masquer"
    },
    "create": {
      "title": "Nouveau groupe",
      "name": "Nom",
      "namePlaceholder": "Par exemple, un chaton plat",
      "currency": "Monnaie",
      "submit": "Créer",
      "created": "\"{{name}}\" créé."
    },
    "joinForm": {
      "title": "Rejoignez le groupe",
      "code": "Code d'invitation",
      "codePlaceholder": "ABC12345",
      "submit": "Rejoignez",
      "joined": "Joigné \"{{name}}\"."
    },
    "googleCalendarTitle": "Calendrier Google",
    "googleCalendarDescription": "Synchronisez les voyages et les événements dans votre calendrier Google."
  },
  "integrations": {
    "googleCalendar": {
      "title": "Calendrier Google",
      "subtitle": "Lorsque vous êtes connecté, enregistrez dans Friendflow la mise à jour des événements correspondants dans votre calendrier Google (friendflow reste la source de vérité).",
      "softReadOnly": "Les modifications que vous faites uniquement dans Google Calendar peuvent être écrasées la prochaine fois que vous enregistrez quelque chose dans Friendflow.",
      "statusConnected": "Connecté",
      "statusDisconnected": "Non connecté",
      "connect": "Connectez le calendrier Google",
      "disconnect": "Déconnecter",
      "connectedToast": "Google Calendrier connecté.",
      "disconnectedToast": "Déconnecté du calendrier Google."
    }
  },
  "group": {
    "backToGroups": "Groupes",
    "members_one": "Membre {{count}}",
    "members_other": "Membres de {{count}}",
    "tools": "Outils",
    "groupOverview": "Aperçu du groupe",
    "toolSwitcherLabel": "Outils {{name}}",
    "open": "Ouvrir",
    "experimental": "Expérience",
    "membersTitle": "Membres",
    "people": {
      "title": "Personnes externes",
      "description": "Personnes sans compte Friendflow participant pleinement au registre.",
      "guest": "invité",
      "add": "Ajouter une personne externe",
      "addShort": "Ajouter",
      "name": "Nom",
      "placeholder": "p. ex. Alex",
      "empty": "Aucune personne externe.",
      "archived": "archivée",
      "archive": "Archiver",
      "restore": "Restaurer",
      "link": "Associer",
      "linkSelect": "Associer à un membre …",
      "linkTitle": "Associer la personne ?",
      "linkConfirm": "Associer {{guest}} à {{member}} ? Les écritures et soldes seront fusionnés.",
      "linked": "La personne a été associée au membre."
    },
    "joined": "rejoint {{date}}",
    "removeMember": "Supprimer le membre",
    "removeMemberAria": "Supprimer {{name}} du groupe",
    "removeMemberTitle": "Enlever un membre ?",
    "removeMemberConfirm": "Supprimer \"{{name}}\" de \"{{group}}\"? Ils perdront l'accès à ce groupe et à ses outils jusqu'à ce qu'ils rejoignent une nouvelle invitation.",
    "removeMemberDone": "{{name}} a été retiré du groupe.",
    "inviteCode": "Code d'invitation",
    "copyCode": "Copier le code",
    "inviteLink": "Inviter un lien",
    "copyLink": "Copier le lien",
    "share": "Partager",
    "showQr": "Afficher le code QR",
    "hideQr": "Masquer le code QR",
    "qrHint": "Scannez pour rejoindre ce groupe.",
    "shareText": "Rejoignez mon groupe \"{{name}}\" sur friendflow",
    "inviteHint": "Partagez le code, le lien ou le QR avec toute personne que vous voulez ajouter à ce groupe.",
    "invitesOpen": "Ouvrir",
    "invitesClosed": "Les invitations sont closes.",
    "invitesClosedBadge": "Fermé",
    "invitesClosedOwnerHint": "Personne ne peut se joindre maintenant. Ouvrir invite à générer un nouveau code que vous pouvez partager.",
    "invitesClosedMemberHint": "Seul le propriétaire du groupe peut ouvrir des invitations. Demandez-leur de générer un nouveau code.",
    "openInvites": "Invités ouverts",
    "closeInvites": "Fermer invite",
    "closeInvitesTitle": "Des invitations proches ?",
    "closeInvitesConfirm": "Fermer invite pour \"{{name}}\" ? Le code et le lien actuels cessent de fonctionner immédiatement. Vous pouvez rouvrir à tout moment (un nouveau code sera généré).",
    "regenerate": "Nouveau code",
    "regenerateTitle": "Générer un nouveau code ?",
    "regenerateConfirm": "Le code et le lien actuels cesseront de fonctionner immédiatement. Une nouvelle est générée tout de suite.",
    "delete": "Supprimer le groupe",
    "deleteHint": "Supprime définitivement le groupe et toutes ses données d'outils.",
    "deleteTitle": "Supprimer le groupe ?",
    "deleteConfirm": "Vraiment supprimer \"{{name}}\" et toutes ses données?",
    "leave": "Groupe",
    "leaveHint": "Tu vas arrêter de voir ce groupe sur ton tableau de bord. Rejoins à tout moment avec une nouvelle invitation.",
    "leaveTitle": "Quitter le groupe ?",
    "leaveConfirm": "Laisser \"{{name}}\" ? Vous aurez besoin d'une nouvelle invitation pour revenir.",
    "ownerActionsHint": "En tant que propriétaire, vous pouvez supprimer le groupe. Le départ de la propriété est transféré au prochain membre.",
    "more": {
      "title": "D'autres outils arrivent bientôt",
      "description": "Nous travaillons sur de nouveaux outils pour votre groupe. Restez au courant !"
    },
    "toolFavorite": {
      "add": "Ajouter à la maison",
      "remove": "Supprimer de la maison"
    }
  },
  "tools": {
    "splitwise": {
      "name": "Grand livre",
      "description": "Dépenses partagées pour ce groupe - piste qui a payé quoi, voir les soldes et les règlements suggérés."
    },
    "trips": {
      "name": "Tableau de voyage",
      "description": "Recueillir des liens de voyage (Airbnb, Réservation, billets de blog, ...). Chaque lien reçoit une carte de prévisualisation que tout le monde peut voir en un coup d'oeil."
    },
    "calendar": {
      "name": "Calendrier",
      "description": "Événements partagés pour ce groupe - rencontres, voyages, anniversaires. Regarde ce qui arrive en un coup d'œil."
    },
    "shopping": {
      "name": "Liste des achats",
      "description": "Une simple liste de contrôle partagée. N'importe qui dans le groupe peut ajouter et cocher des éléments."
    },
    "tasks": {
      "name": "Tâche",
      "description": "Une liste de tâches partagée - diviser les tâches et les courses pour l'appartement, les assigner aux membres et fixer les dates d'échéance."
    },
    "games": {
      "name": "Jeux",
      "description": "Faites tourner une roue pour choisir quelqu'un au hasard, ou planifiez un tournoi de points ou de knockout avec des équipes optionnelles."
    }
  },
  "splitwise": {
    "invalidTransactionDate": "Saisissez une date et une heure valides pour l’opération.",
    "overview": {
      "backToGroup": "Retour au groupe",
      "title": "Grand livre",
      "members_one": "Membre {{count}}",
      "members_other": "Membres de {{count}}",
      "addExpense": "Dépenses",
      "yourBalance": "Votre solde",
      "positive": "Tu es redevable.",
      "negative": "Vous devez de l'argent au groupe.",
      "zero": "Tout est réglé.",
      "balances": "Soldes",
      "you": "vous",
      "settlementsTitle": "Suggestion: comment s'arranger",
      "allSettled": "Tout le monde est carré - rien à transférer.",
      "viewAria": "Vue du règlement",
      "viewList": "Liste",
      "viewGraph": "Graphique",
      "modeAria": "Mode de règlement",
      "modeSimplified": "Simplifié",
      "modeSimplifiedHint": "Nombre minimum de transferts. Quelqu'un peut payer une personne qu'il ne devait jamais directement.",
      "modeDirect": "Direct",
      "modeDirectHint": "Ne payez que les gens que vous devez réellement. Les dettes entre la même paire s'annulent.",
      "graph": {
        "aria": "Graphique des flux de trésorerie",
        "settled": "Rien à montrer - tout le monde est réglé.",
        "onlyOne": "{{name}} est la seule personne à avoir un solde ouvert."
      },
      "expenses": "Dépenses",
      "noExpenses": "Pas encore de frais. Ajoutez votre premier !",
      "paidBy": "payé par {{name}}",
      "youLent": "vous avez prêté {{amount}}",
      "youBorrowed": "vous avez emprunté {{amount}}",
      "selfPaid": "Juste pour toi",
      "notInvolved": "Sans objet",
      "breakdown": "Ventilation",
      "deleteTitle": "Supprimer les dépenses ?",
      "deleteConfirm": "Effacer la dépense \"{{description}}\" ?",
      "deleteTooltip": "Supprimer",
      "deleteAria": "Supprimer les dépenses",
      "editTooltip": "Modifier",
      "editAria": "Modifier les dépenses",
      "recordPayment": "Paiement enregistré",
      "settleUp": "Installez-vous",
      "markPaid": "Marque telle que payée",
      "paymentSettlementHint": "J'ai déjà transféré ça.",
      "history": "Activité",
      "noActivity": "Pas encore d'activité.",
      "transactionDate": "Date de l’opération",
      "editTransactionDate": "Modifier la date de l’opération",
      "createdAt": "Date de création",
      "updatedAt": "Dernière modification",
      "unknownDate": "Inconnue",
      "paymentTitle": "{{from}} payé {{to}}",
      "paymentYouPaid": "Vous avez payé {{name}}",
      "paymentYouReceived": "{{name}} vous a payé",
      "paymentDeleteTitle": "Supprimer le paiement?",
      "paymentDeleteConfirm": "Vraiment supprimer ce paiement ?",
      "paymentDeleteAria": "Supprimer le paiement",
      "forTrip": "Pour le voyage: {{name}}",
      "forTripTooltip": "Cette dépense compte pour le budget du voyage."
    },
    "payment": {
      "title": "Paiement enregistré",
      "subtitle": "Enregistrez un transfert entre deux membres.",
      "from": "De",
      "to": "Aux",
      "amount": "Montant ({{currency}})",
      "note": "Note (facultative)",
      "notePlaceholder": "Par exemple, virement bancaire, PayPal, espèces",
      "date": "Date",
      "submit": "Enregistrer le paiement",
      "submitting": "Sauver...",
      "errorInvalidAmount": "Veuillez saisir un montant valide.",
      "errorSameUser": "L'expéditeur et le destinataire doivent être différents."
    },
    "newExpense": {
      "back": "Retour au grand livre",
      "title": "Nouvelle dépense",
      "editTitle": "Modifier les dépenses",
      "description": "Désignation des marchandises",
      "descriptionPlaceholder": "Par exemple Pizza hier soir",
      "amount": "Montant ({{currency}})",
      "paidBy": "Paiement par",
      "split": "Séparer",
      "modeEqual": "Égalité",
      "modeExact": "Exactement",
      "sum": "Montant: {{amount}}",
      "matches": "allumettes",
      "difference": "Différence {{amount}}",
      "errorInvalidAmount": "Veuillez saisir un montant valide.",
      "errorSumMismatch": "La somme des fractions ({{sum}}) ne correspond pas au montant ({{amount}}).",
      "errorNoParticipants": "Au moins une personne doit participer.",
      "submit": "Enregistrer",
      "submitting": "Sauver...",
      "trip": "Voyage associé",
      "tripNone": "Pas de voyage (frais généraux de groupe)",
      "tripHint": "Choisissez un voyage pour que ces dépenses comptent pour le budget de ce voyage."
    }
  },
  "trips": {
    "list": {
      "title": "Tableau de voyage",
      "subtitle": "Tous les voyages prévus dans ce groupe.",
      "bannerTitle": "Nombre de voyages par groupe",
      "bannerBody": "Créez un voyage séparé pour chaque vacances. Chaque voyage a ses propres liens, itinéraire, liste d'emballage et budget.",
      "newTrip": "Nouveau voyage",
      "emptyTitle": "Pas encore de voyage",
      "emptyHint": "Ajoutez votre premier voyage - par exemple 'Lisbonne en mai'. Vous pouvez remplir les destinations et les dates plus tard.",
      "createFirst": "Créer le premier voyage",
      "create": "Créer un voyage",
      "nameLabel": "Nom du voyage",
      "namePlaceholder": "Par exemple, Lisbonne en mai",
      "datesHint": "Les dates sont facultatives - vous pouvez les modifier plus tard dans l'onglet Info.",
      "deleted": "Voyage supprimé.",
      "deleteTitle": "Supprimer le voyage ?",
      "deleteConfirm": "Supprimer '{{name}}' y compris tous ses liens, les entrées d'itinéraire et les articles d'emballage?",
      "delete": "Supprimer le voyage",
      "noDates": "Aucune date fixée",
      "noDestinations": "Aucune destination",
      "status": {
        "upcoming": "À venir",
        "ongoing": "En cours",
        "past": "Passé",
        "unscheduled": "Non programmé"
      }
    },
    "detail": {
      "backToList": "Tous les voyages",
      "infoNeeded": "Ajoutez d'abord votre destination et vos dates ici."
    },
    "overview": {
      "backToGroup": "Retour au groupe",
      "title": "Tableau de voyage",
      "subtitle": "Liens que le groupe envisage.",
      "add": "Ajouter un lien",
      "addTitle": "Ajouter un lien",
      "newFolder": "Nouveau dossier",
      "unsorted": "Non triés",
      "url": "URL",
      "noteOptional": "Note (facultative)",
      "notePlaceholder": "Qu'est-ce qui rend ça intéressant ?",
      "addNote": "Ajouter une note",
      "editNote": "Modifier votre note",
      "refresh": "Actualiser l'aperçu",
      "like": "Comme",
      "dislike": "Ne pas aimer",
      "deleteTitle": "Supprimer le lien ?",
      "deleteConfirm": "Enlevez ce lien du plan de voyage ?",
      "addedBy": "Ajouté par {{name}} sur {{date}}",
      "empty": {
        "title": "Pas encore de liens",
        "description": "Coller un lien Airbnb, Réservation ou blog - l'aperçu est récupéré automatiquement."
      },
      "folder": {
        "label": "Dossier",
        "addTitle": "Nouveau dossier",
        "name": "Nom du dossier",
        "namePlaceholder": "Par exemple Airbnbs, Vols, Restaurants",
        "create": "Créer un dossier",
        "rename": "Renommer",
        "renameAria": "Renommer le dossier",
        "delete": "Supprimer le dossier",
        "deleteAria": "Supprimer le dossier",
        "deleteTitle": "Supprimer le dossier ?",
        "deleteConfirm": "Supprimer le dossier \"{{name}}\" ? Ses liens reviennent à \"Non trié\".",
        "empty": "Aucun lien dans ce dossier.",
        "moveAria": "Déplacer dans le dossier",
        "expand": "Étendre le dossier",
        "collapse": "Effacer le dossier",
        "addLink": "Ajouter un lien à ce dossier",
        "addLinkAria": "Ajouter un lien vers \"{{name}}\""
      },
      "duplicateTitle": "Déjà sur le tableau ?",
      "duplicateConfirm": "Ce lien est déjà sur le tableau. Encore ?",
      "duplicateAdd": "Ajouter de toute façon",
      "duplicateHint": "Ce lien est déjà sur le tableau.",
      "unfurlEmpty": "Pas d'aperçu chargé.",
      "retryUnfurl": "Aperçu de réessayer",
      "overrideManually": "Surpasser manuellement",
      "overrideTitle": "Titre (surpasse l'aperçu)",
      "overrideTitlePlaceholder": "Titre personnalisé",
      "overrideImage": "URL de l'image (overrides preview)",
      "overrideHint": "Laisser en blanc pour revenir à la valeur automatique.",
      "refreshDone": "Aperçu mis à jour.",
      "refreshEmpty": "Aucun nouveau contenu trouvé.",
      "widgets": {
        "openTab": "Ouvrir",
        "noDates": "Pas encore de dates",
        "noDestinations": "Pas encore de destination",
        "links": {
          "empty": "Aucun lien n'a encore été ajouté.",
          "count_one": "Lien {{count}} au total",
          "count_other": "Liens {{count}} au total"
        },
        "itinerary": {
          "empty": "Rien de prévu.",
          "count_one": "{{count}} entrée au total",
          "count_other": "{{count}} entrées au total"
        },
        "packing": {
          "empty": "La liste d'emballage est toujours vide.",
          "progress": "{{done}} de {{total}} emballé",
          "allPacked": "Tous emballés",
          "count_one": "{{count}} reste à emballer",
          "count_other": "{{count}} reste à emballer"
        },
        "budget": {
          "title": "Budget",
          "empty": "Pas encore de budget - ajouter un dans Info.",
          "remaining": "{{amount}} gauche",
          "over": "{{amount}} sur le budget"
        }
      }
    },
    "tabs": {
      "ariaLabel": "Sections des planificateurs de voyages",
      "overview": "Aperçu général",
      "links": "Liens",
      "itinerary": "Itinéraire",
      "packing": "Liste d'emballage",
      "info": "Informations"
    },
    "info": {
      "bannerTitle": "La base de ce voyage",
      "bannerBody": "Définir le nom, les dates, les destinations et le budget de ce voyage ici. Ces valeurs conduisent à la mise en page du jour de l'itinéraire et au widget budgétaire (lié à l'outil Splitwise du groupe).",
      "nameTitle": "Voyage",
      "rename": "Renommer",
      "renameHint": "Appuyez sur Entrée pour enregistrer le nouveau nom.",
      "renamed": "Voyage renommé.",
      "deleteTrip": "Supprimer le voyage",
      "deleteTitle": "Supprimer le voyage ?",
      "deleteConfirm": "Supprimer '{{name}}' y compris tous ses liens, les entrées d'itinéraire et les articles d'emballage?",
      "budgetFromAssigned": "Ne compte que les dépenses qui ont été explicitement affectées à ce voyage.",
      "datesTitle": "Dates du voyage",
      "startDate": "Arrivée",
      "endDate": "Départ",
      "datesHint": "Facultatif. Une fois réglé, la liste d'emballage obtient un compte à rebours et l'itinéraire se divise automatiquement en jours.",
      "setupNudgeDates": "Ajouter au moins une date ici, ou ajouter une destination ci-dessous — puis enregistrer — pour effacer le rappel sur l'onglet Info.",
      "setupNudgeDestinations": "Ajouter au moins un endroit ici, ou fixer des dates ci-dessus — puis enregistrer — pour effacer le rappel sur l'onglet Info.",
      "destinationsTitle": "Destinations",
      "addDestination": "Ajouter une destination",
      "destinationsEmpty": "Pas encore de destination.",
      "destinationsHint": "Les coordonnées sont facultatives - sans elles nous recherchons par nom dans Google Maps / OSM.",
      "destinationName": "Lieu",
      "destinationNamePlaceholder": "Par exemple, Lisbonne",
      "lat": "Lat",
      "lng": "Pays",
      "openInGoogleMaps": "Ouvrir dans Google Maps",
      "openInOsm": "Ouvrir dans OpenStreetMap",
      "budgetTitle": "Budget",
      "budgetLabel": "Budget des voyages ({{currency}})",
      "budgetPlaceholder": "Par exemple 1500",
      "budgetEmptyHint": "Pas de budget fixé. Une fois que vous entrez un, progressez par rapport à. Les dépenses fractionnées arrivent ici.",
      "budgetSpent": "Dépensé",
      "budgetRemaining": "Reste: {{amount}}",
      "budgetOverBy": "Sur budget par {{amount}}",
      "saved": "Sauvé.",
      "lastSavedAt": "Dernier enregistrement {{time}}",
      "autosaving": "Sauver...",
      "errorDates": "L'arrivée ne doit pas avoir lieu après le départ.",
      "errorBudget": "Le budget doit être positif."
    },
    "packing": {
      "bannerTitle": "Liste de contrôle partagée",
      "bannerBody": "Tous les membres du groupe voient la même liste et peuvent vérifier les éléments. Les catégories et les cessionnaires sont facultatifs - utilisez-les pour séparer, par exemple, 'Tent' et 'Food'.",
      "title": "Liste d'emballage",
      "add": "Ajouter",
      "empty": "Rien sur la liste.",
      "emptyHint": "Type d'articles en - quantité, catégorie et cessionnaire sont facultatifs.",
      "progress": "{{done}}/{{total}} emballé ({{pct}}%)",
      "namePlaceholder": "Par exemple, passeport",
      "quantityPlaceholder": "Quantité (facultative)",
      "quantityShort": "Quantité",
      "categoryPlaceholder": "Catégorie (facultative)",
      "categoryShort": "Catégorie",
      "categoryNone": "Non classé",
      "assigneeNone": "Personne",
      "markPacked": "Marquer comme emballé",
      "markUnpacked": "Marquer comme non emballé",
      "deleteTitle": "Supprimer l'élément?",
      "deleteConfirm": "Supprimer '{{name}}' de la liste?",
      "catalog": {
        "open": "Propositions",
        "close": "Cacher les suggestions",
        "title": "Les suspects habituels",
        "hint": "Appuyez sur n'importe quoi pour l'ajouter à la liste. Les articles déjà ajoutés sont grisés.",
        "alreadyAdded": "Déjà sur la liste",
        "addedToast": "Ajouté '{{name}}'",
        "addAll": "Ajouter tout ce qui manque",
        "categories": {
          "documents": "Documents et argent",
          "electronics": "Électronique",
          "toiletries": "Articles de toilette",
          "health": "Santé et premiers soins",
          "clothing": "Vêtements",
          "outdoor": "Extérieur & camping",
          "beach": "Plage et eau",
          "winter": "Temps froid",
          "misc": "Divers"
        },
        "items": {
          "passport": "Passeport",
          "idCard": "Carte d'identité",
          "drivingLicense": "Permis de conduire",
          "insuranceCard": "Carte d'assurance maladie",
          "vaccinationRecord": "Registre de vaccination",
          "tickets": "Billets",
          "bookingConfirmations": "Confirmations de réservation",
          "cash": "Trésorerie",
          "creditCard": "Carte de crédit/débit",
          "emergencyContacts": "Contacts d'urgence",
          "phoneCharger": "Chargeur téléphonique",
          "chargingCable": "Câble de recharge",
          "powerbank": "Banque d'électricité",
          "headphones": "Casques",
          "travelAdapter": "Adaptateur de voyage",
          "camera": "Caméra",
          "laptop": "Ordinateur portable",
          "laptopCharger": "Chargeur d'ordinateur portable",
          "ereader": "Lecteur électronique",
          "toothbrush": "Brosse à dents",
          "toothpaste": "Dentifrice",
          "shampoo": "Shampooing",
          "showerGel": "Gel de douche",
          "deodorant": "Désodorisant",
          "razor": "Rasoir",
          "towel": "Serviette",
          "brush": "Brosse/comb",
          "sunscreen": "Écran solaire",
          "periodProducts": "Tambours/pads",
          "contactLenses": "Verres de contact & fluide",
          "painkillers": "Tueurs de douleur",
          "plasters": "Plaques",
          "personalMeds": "Médicaments personnels",
          "insectRepellent": "Répulsif pour insectes",
          "handSanitiser": "Sanitiser les mains",
          "socks": "Chaussettes",
          "underwear": "Sous-vêtements",
          "tshirts": "T-shirts",
          "trousers": "Pantalons",
          "sweater": "Chandail",
          "rainJacket": "Veste de pluie",
          "pyjamas": "Pyjamas",
          "sneakers": "Naissances",
          "flashlight": "Lampe de poche / projecteur",
          "pocketKnife": "Couteau de poche",
          "waterBottle": "Bouteille d'eau",
          "lighter": "Plus léger",
          "trashBags": "Sacs poubelle",
          "swimwear": "Maillots de bain",
          "flipflops": "Flip-flops",
          "beachTowel": "Serviette de plage",
          "sunglasses": "Lunettes de soleil",
          "hat": "Chapeau / chapeau",
          "winterJacket": "Veste d'hiver",
          "gloves": "Gants",
          "scarf": "Écharpe",
          "beanie": "Bonnet",
          "thermalLayer": "Couche thermique",
          "sleepMask": "Masque de sommeil",
          "earplugs": "Bougies d'oreille",
          "toiletryBag": "Sac de toilette",
          "reusableBag": "Sac réutilisable",
          "book": "Livre",
          "snacks": "Snacks"
        }
      }
    },
    "itinerary": {
      "bannerTitle": "Programme quotidien",
      "bannerBody": "Ajoutez des activités, des transferts ou des réservations par jour - avec ou sans temps. Les événements du calendrier du groupe s'affichent automatiquement ici lorsqu'ils entrent dans la période de voyage.",
      "emptyTitle": "Pas encore d'itinéraire",
      "emptyHint": "Ajouter des activités, des transferts ou des réservations - avec ou sans temps. Conseil : les événements du calendrier s'affichent ici automatiquement.",
      "addFirst": "Ajouter la première entrée",
      "addForDay": "Ajouter une entrée pour ce jour",
      "dayEmpty": "Rien de prévu pour ce jour.",
      "add": "Enregistrer l' entrée",
      "allDay": "Toute la journée",
      "titlePlaceholder": "Par exemple croisière portuaire",
      "locationPlaceholder": "Emplacement (facultatif)",
      "notePlaceholder": "Notes complémentaires (facultatives)",
      "startTime": "Démarrer",
      "endTime": "Fin",
      "noLink": "Aucune URL liée",
      "deleteTitle": "Supprimer l'entrée ?",
      "deleteConfirm": "Supprimer '{{title}}' de l'itinéraire?",
      "fromCalendar": "À partir du calendrier",
      "openInCalendar": "Ouvrir dans l'agenda",
      "sourceTrip": "Itinéraire",
      "sourceCalendar": "Calendrier"
    }
  },
  "calendar": {
    "overview": {
      "backToGroup": "Retour au groupe",
      "title": "Calendrier",
      "subtitle": "Événements à venir pour ce groupe.",
      "add": "Nouvel événement",
      "addTitle": "Nouvel événement",
      "editTitle": "Éditer l'événement",
      "eventTitle": "Titre",
      "eventTitlePlaceholder": "Par exemple dîner chez Luca",
      "start": "Début",
      "startDate": "Date de début",
      "startTime": "Heure de début",
      "endOptional": "Fins (facultatif)",
      "endDate": "Date de fin",
      "endTime": "Heure de fin",
      "allDay": "Toute la journée",
      "location": "Lieu",
      "locationPlaceholder": "Par exemple, chez Luca, Berlin",
      "descriptionOptional": "Désignation (facultative)",
      "descriptionPlaceholder": "Autre chose que les gens devraient savoir ?",
      "upcoming": "À venir",
      "noUpcoming": "Pas d'événements à venir.",
      "past": "Passé",
      "pastToggle_one": "Afficher l'événement passé {{count}}",
      "pastToggle_other": "Afficher les événements passés de {{count}}",
      "createdBy": "Ajouté par {{name}}",
      "empty": {
        "title": "Pas encore d'événements",
        "description": "Partagez votre prochain dîner, voyage ou répétition avec le groupe."
      },
      "deleteTitle": "Supprimer l'événement?",
      "deleteConfirm": "Effacer l'événement \"{{title}}\" ?",
      "errorInvalidStart": "Veuillez choisir une date et une heure de début valides.",
      "errorInvalidEnd": "Veuillez choisir une date et une heure de fin valides ou la laisser vide.",
      "errorEndBeforeStart": "La fin ne doit pas être avant le début.",
      "viewAgenda": "Ordre du jour",
      "viewMonth": "Mois",
      "viewDay": "Jour",
      "viewAria": "Mise en page du calendrier",
      "prevDay": "Jour précédent",
      "nextDay": "Le lendemain",
      "dayTitle": "Événements sur {{date}}",
      "dayEmpty": "Rien de prévu aujourd'hui.",
      "hintPickDay": "Appuyez sur une journée pour voir ou ajouter des événements.",
      "fromTrip": "De l'itinéraire",
      "fromTripNamed": "Voyage : {{name}}",
      "openInTrip": "Ouvrir dans le planificateur de voyage",
      "personalTitle": "Mon agenda",
      "personalSubtitle": "Des événements privés, seulement visibles pour vous.",
      "togglePersonal": "Mes événements privés",
      "toggleGroupEvents": "Événements de mes groupes",
      "timeFormatLabel": "Format horaire",
      "timeFormat24": "24h",
      "timeFormat12": "12h",
      "personalBadge": "Privé",
      "fromGroup": "De : {{name}}",
      "openInGroup": "Ouvrir dans l'agenda du groupe"
    },
    "categories": {
      "title": "Catégorie",
      "manage": "Gérer les catégories",
      "add": "Ajouter une catégorie",
      "name": "Nom de la catégorie",
      "color": "Couleur",
      "none": "Pas encore de catégories.",
      "unassigned": "Aucune catégorie",
      "filterAll": "Tous ({{count}})",
      "uncategorized": "Non classé ({{count}})",
      "deleteTitle": "Supprimer la catégorie?",
      "deleteConfirm": "Supprimer la catégorie \"{{name}}\"? Les événements conservent leurs données mais perdent leur étiquette."
    },
    "grid": {
      "prevMonth": "Mois précédent",
      "nextMonth": "Le mois prochain",
      "today": "Aujourd'hui",
      "pickDate": "Choisissez une date"
    }
  },
  "shopping": {
    "lists": {
      "backToGroup": "Retour au groupe",
      "title": "Listes de courses",
      "subtitle": "Choisissez une liste ou créez une nouvelle liste.",
      "newList": "Nouvelle liste",
      "nameLabel": "Nom de la liste",
      "namePlaceholder": "Par exemple Voyage en camping",
      "create": "Créer une liste",
      "createFirst": "Créer la première liste",
      "emptyTitle": "Pas encore de liste",
      "emptyHint": "Créez votre première liste - par exemple 'Weekly épiceries'. Vous pouvez avoir autant de listes que vous avez besoin.",
      "cardEmpty": "Pas encore d'articles",
      "cardOpen_one": "{{count}} ouvrir l'élément",
      "cardOpen_other": "{{count}} ouvrir des éléments",
      "cardDone_one": "{{count}} fait",
      "cardDone_other": "{{count}} fait",
      "status": {
        "empty": "Vide",
        "active": "Actif",
        "done": "Tout est fait"
      },
      "delete": "Supprimer la liste",
      "deleteTitle": "Supprimer la liste ?",
      "deleteConfirm": "Supprimer '{{name}}' et tous ses éléments? Si c'est votre dernière liste, une nouvelle liste vide sera créée.",
      "deleted": "Liste supprimée."
    },
    "personal": {
      "title": "Mes courses",
      "subtitle": "Listes privées seulement vous voyez, plus vue facultative des listes de chaque groupe.",
      "yourListsTitle": "Vos listes",
      "groupListsTitle": "Listes de groupes",
      "toggleGroupLists": "Afficher les listes de mes groupes",
      "noGroupLists": "Aucun de vos groupes n'a encore de liste d'achats.",
      "emptyTitle": "Pas encore de liste personnelle",
      "emptyHint": "Créez votre première liste privée - par exemple 'Weekly épiceries' ou 'Hardware store'.",
      "backToLists": "Toutes mes listes",
      "listSubtitle": "Liste privée - seulement visible pour vous."
    },
    "overview": {
      "backToGroup": "Retour au groupe",
      "title": "Liste des achats",
      "subtitle": "Liste de contrôle partagée pour ce groupe.",
      "item": "Point",
      "itemPlaceholder": "Lait par exemple",
      "quantity": "Quantité",
      "quantityPlaceholder": "1 1",
      "noteOptional": "Note (facultative)",
      "add": "Ajouter",
      "openTitle_one": "Acheter ({{count}})",
      "openTitle_other": "Acheter ({{count}})",
      "doneTitle_one": "Fait ({{count}})",
      "doneTitle_other": "Fait ({{count}})",
      "allDone": "Tout est fait - excellent travail!",
      "clearDone": "Effacer",
      "clearTitle": "Effacer les articles finis ?",
      "clearConfirm_one": "Supprimer l'élément {{count}} complété?",
      "clearConfirm_other": "Supprimer {{count}} éléments complétés?",
      "markDone": "Marquer comme acheté",
      "markOpen": "Marquer selon les besoins",
      "addedBy": "par {{name}}",
      "doneBy": "acheté par {{name}}",
      "deleteTitle": "Supprimer l'élément?",
      "deleteConfirm": "Vraiment supprimer \"{{name}}\" ?",
      "backToLists": "Toutes les listes",
      "renameTitle": "Renommer la liste",
      "deleteList": "Supprimer la liste",
      "empty": {
        "title": "Pas encore d'articles",
        "description": "Ajoutez la première chose dont vous avez besoin."
      },
      "catalog": {
        "categories": {
          "dairy": "Produits laitiers et œufs",
          "bakery": "Boulangerie",
          "fruitVeg": "Fruits et légumes",
          "meatFish": "Viande et poisson",
          "pantry": "Pantalon",
          "frozen": "Surgelés",
          "drinks": "Boissons",
          "snacks": "Snacks & bonbons",
          "household": "Ménage",
          "hygiene": "Hygiène"
        },
        "items": {
          "milk": "Lait",
          "butter": "Beurre",
          "cheese": "Fromage",
          "yoghurt": "Yogourt",
          "cream": "Crème",
          "quark": "Quark",
          "eggs": "Oeufs",
          "bread": "Pain",
          "rolls": "Rouleaux",
          "toast": "Toast",
          "flour": "Farine",
          "sugar": "Sucre",
          "yeast": "Levure",
          "tomatoes": "Tomates",
          "onions": "Oignons",
          "potatoes": "Pommes de terre",
          "carrots": "Carottes",
          "cucumber": "Concombre",
          "pepper": "Poivre de cloche",
          "salad": "Salade",
          "garlic": "Aile",
          "avocado": "Avocat",
          "mushrooms": "Champignons",
          "apples": "Pommes",
          "bananas": "Bananes",
          "oranges": "Oranges",
          "lemons": "Citrons",
          "grapes": "Raisins",
          "berries": "Berries",
          "chicken": "Poulet",
          "mincedMeat": "Viande hachée",
          "ham": "Jambon",
          "salmon": "Saumon",
          "tuna": "Thon",
          "tofu": "Tofu",
          "pasta": "Pâtes",
          "rice": "Riz",
          "tomatoSauce": "sauce tomate",
          "oliveOil": "Huile d'olive",
          "vinegar": "Vinaigre",
          "salt": "Sel",
          "blackPepper": "Poivre noir",
          "spices": "Épices",
          "cereals": "Céréales",
          "oats": "Avoine",
          "peanutButter": "Beurre d'arachide",
          "jam": "Jambon",
          "honey": "Chérie",
          "frozenVeg": "Légumes congelés",
          "frozenPizza": "Pizzeria congelée",
          "icecream": "Crème glacée",
          "water": "Eau",
          "coffee": "Café",
          "tea": "Thé",
          "juice": "Jus",
          "plantMilk": "Lait végétal",
          "beer": "Bière",
          "wine": "Vin",
          "chocolate": "Chocolat",
          "chips": "Chips",
          "cookies": "Cookies",
          "nuts": "Noix",
          "toiletPaper": "Papier hygiénique",
          "kitchenRoll": "Rouleaux de cuisine",
          "dishSoap": "Savon de vaisselle",
          "laundryDetergent": "Détergent pour blanchisserie",
          "trashBags": "Sacs poubelle",
          "spongesCloths": "Éponges et tissus",
          "toothpaste": "Dentifrice",
          "shampoo": "Shampooing",
          "showerGel": "Gel de douche",
          "soap": "Savon",
          "deodorant": "Désodorisant"
        }
      }
    }
  },
  "tasks": {
    "overview": {
      "backToGroup": "Retour au groupe",
      "title": "Tâche",
      "subtitle": "Qui fait quoi, quand ?",
      "add": "Nouvelle tâche",
      "filterAria": "Filtre des tâches",
      "filterAll": "Tous",
      "filterMine": "La mienne",
      "filterUnassigned": "Non attribué",
      "titleField": "Tâche",
      "titlePlaceholder": "Par exemple, vider le lave-vaisselle",
      "descriptionOptional": "Détails (facultatif)",
      "descriptionPlaceholder": "Autre chose à savoir ?",
      "assignee": "Affecté à",
      "unassigned": "Personne",
      "dueDate": "Attendu",
      "priority": "Priorité",
      "priorityLow": "Faible",
      "priorityNormal": "Normal",
      "priorityHigh": "Haut",
      "openTitle_one": "À faire ({{count}})",
      "openTitle_other": "À faire ({{count}})",
      "doneTitle_one": "Fait ({{count}})",
      "doneTitle_other": "Fait ({{count}})",
      "allDone": "Tout est fait - excellent travail!",
      "noneInFilter": "Aucune tâche ne correspond à ce filtre.",
      "clearDone": "Effacer",
      "clearTitle": "Des tâches claires ?",
      "clearConfirm_one": "Supprimer la tâche {{count}} terminée?",
      "clearConfirm_other": "Supprimer {{count}} tâches terminées?",
      "markDone": "Marquer comme fait",
      "markOpen": "Marquez comme il reste à faire",
      "addedBy": "ajouté par {{name}}",
      "doneBy": "effectué par {{name}}",
      "deleteTitle": "Supprimer la tâche ?",
      "deleteConfirm": "Vraiment supprimer \"{{title}}\" ?",
      "dueToday": "Attendu aujourd'hui",
      "dueTomorrow": "Attendu demain",
      "dueInDays_one": "En attente en jour {{count}}",
      "dueInDays_other": "En attente en jours {{count}}",
      "dueOverdue_one": "Excédent par jour {{count}}",
      "dueOverdue_other": "Excédent par {{count}} jours",
      "empty": {
        "title": "Pas encore de tâches",
        "description": "Ajoutez la première corvée ou course - et assignez-la à quelqu'un."
      }
    },
    "personal": {
      "title": "Mes tâches",
      "subtitle": "Vos todos privés plus tout ce qui vous est assigné en groupes.",
      "yourTasksTitle": "Mes tâches",
      "assignedInGroups": "Affectés en groupes",
      "toggleOverlay": "Afficher les tâches de groupe qui m'ont été assignées",
      "noAssignedTasks": "Rien ne vous a été assigné en ce moment.",
      "openInGroup": "Ouvert en groupe",
      "emptyTitle": "Pas encore de tâches personnelles",
      "emptyHint": "Capturez quelque chose à faire. Les tâches privées n'ont pas de cessionnaire."
    }
  },
  "games": {
    "title": "Jeux",
    "subtitle": "Tourner la roue ou courir un tournoi",
    "backToGroup": "Retour au groupe",
    "tabs": {
      "wheel": "Roue",
      "tournaments": "Tournois"
    },
    "wheel": {
      "title": "Roue chanceuse",
      "spin": "Tourner la roue",
      "spinning": "Tourner...",
      "spinAgain": "Encore tourner",
      "winner": "Gagnante : {{name}}",
      "empty": "Ajoutez au moins deux personnes à tourner.",
      "reset": "Tout effacer",
      "removeWinner": "Supprimer le gagnant",
      "autoRemove": "Supprimer le gagnant avant le prochain tour"
    },
    "picker": {
      "guestPlaceholder": "Nom de l'invité",
      "addGuest": "Ajouter",
      "addAllMembers": "Ajouter tous les membres",
      "allAdded": "Tous les membres ajoutés"
    },
    "participants": {
      "title": "Participants",
      "count_one": "Participant à {{count}}",
      "count_other": "Participants à {{count}}",
      "guest": "invité",
      "remove": "Supprimer",
      "empty": "Pas encore de participants."
    },
    "tournaments": {
      "title": "Tournois",
      "newTournament": "Nouveau tournoi",
      "emptyTitle": "Pas encore de tournois",
      "emptyHint": "Créer un pour commencer la planification des matches.",
      "create": "Créer",
      "nameLabel": "Nom",
      "namePlaceholder": "Par exemple, la nuit FIFA",
      "formatLabel": "Présentation",
      "formatPoints": "Paragraphes",
      "formatPointsHint": "Tout le monde joue tout le monde, classé dans une table.",
      "formatElimination": "Frappe",
      "formatEliminationHint": "Une seule élimination - perdre et vous êtes dehors.",
      "teamsLabel": "Former les équipes",
      "teamSizeLabel": "Personnes par équipe",
      "teamSizeHint": "Le nombre d'équipes est déterminé à partir de cela; les restes sont répartis de sorte que certaines équipes sont une plus grande. Vous pouvez ajuster les équipes à la main après.",
      "teamsLaterHint": "Vous déciderez des équipes dans la prochaine étape tout en ajoutant des gens.",
      "deleteTitle": "Supprimer le tournoi ?",
      "deleteConfirm": "Vraiment supprimer \"{{name}}\" ?",
      "deleted": "Tournoi supprimé"
    },
    "status": {
      "setup": "Configuration",
      "active": "Courir",
      "completed": "Terminé"
    },
    "format": {
      "points": "Paragraphes",
      "elimination": "Frappe"
    },
    "detail": {
      "backToGames": "Retour aux jeux",
      "startTournament": "Début du tournoi",
      "starting": "Commencer...",
      "needTwo": "Ajouter au moins deux participants pour commencer.",
      "entrantsReady_one": "{{count}} prêt à entrer",
      "entrantsReady_other": "Entrées {{count}} prêtes",
      "teamModeOn": "Équipes",
      "started": "Le tournoi a commencé !"
    },
    "teams": {
      "title": "Équipes",
      "modeHint": "Tout le monde joue seul. On : mettez des gens dans des équipes qui se jouent mutuellement.",
      "randomize": "Randomiser",
      "randomizing": "La randomisation...",
      "addTeam": "Ajouter une équipe",
      "removeTeam": "Supprimer l'équipe",
      "bench": "Non attribué",
      "benchEmpty": "Tout le monde est dans une équipe.",
      "empty": "Pas encore d'équipe. Randomiser ou en ajouter un.",
      "moveHint": "Tapez sur une personne, puis une équipe pour les déplacer.",
      "moveSelectedHint": "Déplacement \"{{name}}\" - touchez une équipe ou le banc.",
      "moveHere": "Bouge ici.",
      "moveToBench": "Déplacer vers le banc",
      "playerCount_one": "Lecteur {{count}}",
      "playerCount_other": "Les lecteurs {{count}}",
      "teamEmpty": "Vide"
    },
    "standings": {
      "title": "Tableau",
      "rank": "#",
      "entrant": "Participant",
      "played": "P",
      "won": "W",
      "drawn": "D",
      "lost": "L",
      "points": "Pts"
    },
    "matches": {
      "title": "Correspondance",
      "round": "Rond {{n}}",
      "tbd": "À déterminer",
      "bye": "Au revoir.",
      "resultSaved": "Résultat enregistré",
      "winHint": "Appuyez sur le gagnant",
      "draw": "Marquer comme dessin",
      "drawShort": "Attache"
    },
    "bracket": {
      "final": "Finale",
      "champion": "Champion : {{name}}"
    }
  },
  "invite": {
    "joiningTitle": "Rejoindre le groupe...",
    "joiningSubtitle": "Utilisation du code invite {{code}}",
    "backToDashboard": "Retour aux groupes"
  },
  "admin": {
    "title": "Administration des utilisateurs",
    "subtitle": "Approuver les nouveaux enregistrements, accorder les droits d'administration, supprimer les comptes.",
    "backToDashboard": "< Tableau de bord",
    "notAdmin": "Accès administratif requis.",
    "empty": "Pas d'utilisateurs.",
    "registered": "{{date}} enregistré",
    "approvedAt": "{{date}} approuvé",
    "approve": "Approuver",
    "promote": "Marque admin",
    "demote": "Supprimer l'administrateur",
    "delete": "Supprimer l' utilisateur",
    "deleteTitle": "Supprimer l'utilisateur?",
    "deleteConfirm": "Vraiment supprimer cet utilisateur? Cela ne fonctionne que s'ils ne possèdent pas encore de groupes ou de dépenses.",
    "badgeAdmin": "Administrateur",
    "badgePending": "En attente",
    "searchPlaceholder": "Recherche par nom ou email...",
    "searchClear": "Effacer la recherche",
    "filterAll": "Tous",
    "filterPending": "En attente",
    "filterApproved": "Approuvé",
    "filterAdmin": "Administrateurs",
    "noResults": "Aucun utilisateur ne correspond à vos filtres."
  }
};

export default fr;
