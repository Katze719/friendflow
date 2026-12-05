import type { Translations } from "./en";

const it: Translations = {
  "common": {
    "loading": "Caricamento...",
    "cancel": "Annulla",
    "save": "Salva",
    "saving": "Salvataggio...",
    "edit": "Modifica",
    "delete": "Cancella",
    "error": "Qualcosa non va",
    "copy": "Copia",
    "copied": "Copiato",
    "language": "Lingua",
    "close": "Chiudi",
    "confirm": "Conferma",
    "dismiss": "Chiudi",
    "time": "Ora",
    "dateFormat": "GG/MM/AAAA",
    "invalidDate": "Inserisci una data valida nel formato GG/MM/AAAA.",
    "earliestDate": "Inserisci una data uguale o successiva al {{date}}."
  },
  "offline": {
    "offline": "Offline",
    "onlineWaiting": "Online · {{count}} modifiche in attesa",
    "syncing": "Sincronizzazione",
    "synced": "Tutto sincronizzato",
    "internetRequired": "Per questa azione è necessaria una connessione Internet.",
    "pending": "Non ancora sincronizzato",
    "syncingItem": "Sincronizzazione",
    "localDraft": "Salvato solo su questo dispositivo",
    "deleteDraft": "Elimina bozza"
  },
  "install": {
    "cta": "Installare app",
    "ios": {
      "title": "Installare friendflow",
      "subtitle": "Aggiungi alla schermata iniziale",
      "step1": "Toccare il pulsante Condividi in Safari",
      "step2": "Scorrere verso il basso e toccare “Add to Home Screen”",
      "step3": "Toccare “Aggiungi” per finire"
    }
  },
  "theme": {
    "aria": "Tema del colore",
    "mode": "Modalità di visualizzazione",
    "accent": "Colore accento",
    "accentAria": "Colore accento",
    "light": "Chiaro",
    "dark": "Oscuro",
    "system": "Sistema",
    "accents": {
      "indigo": "Indigo",
      "ocean": "Oceano",
      "emerald": "Smeraldo",
      "rose": "Rubino",
      "lavender": "Lavanda",
      "sky": "Azzurro cielo",
      "peach": "Pesca",
      "pink": "Rosa pastello"
    },
    "headerIcon": {
      "title": "Icona nell’intestazione",
      "subtitle": "Mostra l’icona friendflow accanto al nome nell’intestazione dell’app."
    },
    "focusedMode": {
      "title": "Modalità concentrazione",
      "subtitle": "Nasconde i titoli e le descrizioni introduttive per una visualizzazione più compatta."
    }
  },
  "layout": {
    "signOut": "Esci",
    "account": "Account",
    "settings": "Impostazioni",
    "admin": "Admin",
    "adminWithPending": "Admin ({{count}} in attesa)",
    "menu": "Menu",
    "personalCalendar": "Il mio calendario",
    "personalShopping": "Il mio shopping",
    "personalTasks": "I miei compiti",
    "dashboard": "Dashboard",
    "backToDashboard": "Torna alla panoramica",
    "footer": "friendflow - auto-ospitato per te e la tua gente"
  },
  "mobileNav": {
    "aria": "Navigazione primaria",
    "home": "Home",
    "calendar": "Calendario",
    "shopping": "Acquisti",
    "tasks": "Compiti",
    "account": "Account",
    "settings": "Impostazioni"
  },
  "notFound": {
    "title": "Non trovato",
    "subtitle": "Questa pagina non esiste."
  },
  "legal": {
    "privacyPolicy": "Informativa sulla privacy",
    "support": "Supporto",
    "accountDeletion": "Cancellazione del conto",
    "termsOfService": "Termini di servizio",
    "backHome": "Home"
  },
  "instance": {
    "public": {
      "label": "Esempio pubblico",
      "hint": "chiunque può iscriversi"
    },
    "private": {
      "label": "Esempio privato",
      "hint": "approvazione di amministratore richiesto"
    }
  },
  "appUpdate": {
    "currentVersion": "Versione app attuale",
    "requiredVersion": "Versione richiesta",
    "unknownVersion": "Sconosciuto",
    "checkIosAction": "Controlla l'App Store",
    "checkAndroidAction": "Controlla il Play Store",
    "reloadAction": "App di ricarica",
    "required": {
      "title": "Aggiornamento richiesto",
      "body": "Questo server è stato aggiornato e non supporta più la versione dell'app installata. Aggiorna l'app per continuare."
    },
    "available": {
      "body": "È disponibile una nuova versione app.",
      "pendingIos": "Una nuova versione app sta arrivando. Controllare l'App Store — se non si presenta ancora, Apple è probabilmente ancora la revisione. Ci vorra' un po'.",
      "pendingAndroid": "Una nuova versione app sta arrivando. Controlla il Play Store — se non si presenta ancora, Google probabilmente è ancora la revisione. Ci vorra' un po'."
    }
  },
  "landing": {
    "nav": {
      "signIn": "Firma",
      "signUp": "Iniziare",
      "github": "GitHub"
    },
    "license": {
      "short": "AGPL-3.0",
      "tooltip": "Licenziata sotto la GNU Affero General Public License v3.0"
    },
    "hero": {
      "eyebrow": "Una app per il tuo gruppo",
      "title": "Una base di casa calma per il tuo equipaggio.",
      "titlePhrases": [
        "Organizzare viaggi insieme.",
        "Spese divisi abbastanza.",
        "Coordinate gli orari.",
        "Condividi liste di spesa.",
        "Cattura i ricordi.",
        "Viaggiate come un equipaggio."
      ],
      "subtitle": "Pianificare i viaggi, dividere le spese, allineare gli orari, condividere le liste di spesa – tutto con le stesse persone, in un luogo chiaro. Puoi anche eseguire friendflow sul tuo server: nessun tracciamento, nessun annuncio, le tue regole.",
      "ctaPrimary": "Crea il tuo account",
      "ctaSecondary": "Ho già un account",
      "ctaGithub": "Visualizza sorgente",
      "bullet1": "Gruppi, viaggi e spese illimitate",
      "bullet2": "Funziona offline sul tuo telefono (PWA)",
      "bullet3": "I tuoi dati rimangono sul tuo server",
      "bullet4": "Inglese e tedesco costruito in"
    },
    "mock": {
      "trip": {
        "title": "Fine settimana di Lisbona",
        "subtitle": "7 giu - 10 giu - 5 persone"
      },
      "split": {
        "title": "Cena @ Time Out Market",
        "subtitle": "Anna pagata - 4 azioni"
      },
      "calendar": {
        "title": "Pickup dall'aeroporto",
        "subtitle": "Fri 16:40 - Tom"
      },
      "shopping": {
        "title": "Negozio di alimentari",
        "subtitle": "6 articoli aperti"
      }
    },
    "trust": {
      "privacy": "Privacy-first",
      "selfHosted": "Self-hosted",
      "pwa": "App installabile",
      "multiLang": "EN & DE"
    },
    "features": {
      "eyebrow": "Che cosa si ottiene",
      "title": "Quattro strumenti che lavorano insieme.",
      "subtitle": "Ogni funzione vive all'interno di un gruppo, così le stesse persone che si divide il disegno di legge con possono anche vedere il piano di viaggio, il calendario condiviso e la lista della spesa.",
      "splitwise": {
        "title": "Spese condivise",
        "body": "Registrare chi ha pagato per cosa, dividersi in modo irregolare, sistemarsi in un rubinetto. Impostazioni multivaluta e per gruppo incluse."
      },
      "trips": {
        "title": "Pianificazione del viaggio",
        "body": "Pianifica viaggi multipli per gruppo. Raccogli i link, costruisci un itinerario giornaliero, mantieni una lista di imballaggio condivisa e vedi tutto nel calendario."
      },
      "calendar": {
        "title": "Calendario del gruppo",
        "body": "Parere del mese e dell'ordine del giorno, condiviso con tutti nel gruppo. Le entrate del percorso di viaggio appaiono automaticamente qui."
      },
      "shopping": {
        "title": "Elenco degli acquisti",
        "body": "Elenchi in tempo reale per l'appartamento o il prossimo viaggio. Controllare le cose insieme senza urlare attraverso la cucina."
      },
      "tasks": {
        "title": "Attività condivise",
        "body": "Divvy su faccende e commissioni nell'appartamento. Assegnare le persone, impostare le date e le priorità - non più note appiccicose passive-aggressive."
      }
    },
    "tour": {
      "eyebrow": "Una sbircia dentro",
      "title": "Vedere friendflow al lavoro.",
      "subtitle": "Ogni strumento, in schizzi a schermo unico. Questi mockup sono resi vivi nella pagina - quello che vedi è quello che si ottiene una volta che si firma.",
      "you": "#",
      "splitwise": {
        "eyebrow": "Spese condivise",
        "body": "Bilanci, trasferimenti suggeriti e una storia completa di chi ha pagato per che - in una prospettiva, per gruppo.",
        "b1": "Bilanci dal vivo per ogni membro",
        "b2": "insediamento semplificato o diretto, la vostra scelta",
        "b3": "Trasferimenti record, stabilirsi in un rubinetto",
        "balanceLabel": "Il tuo equilibrio",
        "suggestLabel": "Trasporti consigliati",
        "graphLabel": "Grafico del flusso di cassa",
        "modeSimplified": "Semplificare",
        "modeDirect": "Regia"
      },
      "trips": {
        "eyebrow": "Pianificazione del viaggio",
        "body": "Raccogli i collegamenti, costruisci un itinerario giornaliero, tieni d'occhio il budget - uno spazio di lavoro di viaggio completo per il gruppo.",
        "b1": "Itinerario giornaliero con orari",
        "b2": "Link board con anteprime e voti",
        "b3": "Bilancio legato al registro del gruppo",
        "day1": "Fri, Jun 7",
        "day2": "Sat, Jun 8",
        "item1": "Pickup aeroporto",
        "item2": "Check-in Airbnb",
        "item3": "Crociera di porto",
        "item4": "Cena @ Tempo libero",
        "budgetLabel": "Bilancio di viaggio"
      },
      "calendar": {
        "eyebrow": "Calendario del gruppo",
        "body": "Parere del mese e dell'ordine del giorno, condiviso con tutti nel gruppo. Le entrate del percorso di viaggio appaiono automaticamente qui.",
        "b1": "Mese, settimana e agenda punti di vista",
        "b2": "Eventi tutto il giorno e orari",
        "b3": "Entrate di viaggio effettuate automaticamente",
        "month": "Giugno 2026",
        "hint": "Toccare un giorno per i dettagli",
        "d1": "Mo",
        "d2": "Tu",
        "d3": "Noi",
        "d4": "Cosa?",
        "d5": "Fr.",
        "d6": "Sa",
        "d7": "Su",
        "eventDay": "Sat, giugno 20",
        "eventTitle": "Festa estiva a Luca's",
        "eventDay2": "Sat, Jun 8",
        "eventTitle2": "Crociera di porto",
        "fromTrip": "Viaggio"
      },
      "shopping": {
        "eyebrow": "Elenco degli acquisti",
        "body": "Elenchi in tempo reale per l'appartamento o il prossimo viaggio. Controllare le cose insieme senza urlare attraverso la cucina.",
        "b1": "Tutti vedono gli aggiornamenti immediatamente",
        "b2": "Assegna o lascia aperta per chiunque vada prima",
        "b3": "Cancella gli elementi completati in un solo tocco",
        "openCount_one": "{{count}} open item",
        "openCount_other": "Articoli aperti {{count}}",
        "live": "Live",
        "open": "aperto",
        "i1": "Latte",
        "i2": "Pane",
        "i3": "Caffè",
        "i4": "Patate",
        "i5": "Avocados"
      },
      "tasks": {
        "eyebrow": "Attività condivise",
        "body": "Spaccate le faccende e le commissioni nell'appartamento. Assegnare le persone, impostare le date, tracciare le priorità - e vedere chi finalmente ha fatto i piatti.",
        "b1": "Assegnare compiti a qualsiasi membro del gruppo",
        "b2": "Due date con overdue / oggi / presto chip",
        "b3": "Priorità a mantenere visibile la roba urgente",
        "t1": "Pulire il bagno",
        "t2": "Tira fuori la spazzatura",
        "t3": "Ordina nuove spugne",
        "t4": "Svuotare la lavastoviglie",
        "priHigh": "Alto",
        "priLow": "Basso",
        "dueToday": "Oggi",
        "dueTomorrow": "Domani",
        "dueWeek": "In 4 giorni",
        "assigned": "Assegnato a {{name}}",
        "doneBy": "Fatto da {{name}}"
      }
    },
    "how": {
      "eyebrow": "Come funziona",
      "title": "Tre passi per far andare il tuo gruppo.",
      "subtitle": "Creare un gruppo, invitare le persone, aprire gli strumenti di cui hai bisogno – senza deviazioni, senza disordine.",
      "step1": {
        "title": "Creare un gruppo",
        "body": "Un gruppo è un cerchio di amici - un appartamento, un equipaggio, un viaggio. Chiamalo, imposta una valuta, fatto."
      },
      "step2": {
        "title": "Invita la tua gente",
        "body": "Condividere un codice, un link o un codice QR. Niente catene e-mail, niente spam."
      },
      "step3": {
        "title": "Aprire gli strumenti",
        "body": "Scegli quelli che ti servono - spese, viaggi, calendario, shopping. Tutto il resto rimane fuori vista."
      }
    },
    "values": {
      "eyebrow": "Fiducia e controllo",
      "title": "Costruito per il lungo viaggio.",
      "subtitle": "friendflow è un software aperto e onesto. Nessun account che non puoi eliminare, nessuna analisi che guarda ogni tocco.",
      "privacy": {
        "title": "I tuoi dati, le tue regole",
        "body": "Non c'è SaaS centrale. L'istanza su cui ti iscrivi è quella di cui hai scelto di fidarti."
      },
      "selfHosted": {
        "title": "Corre ovunque",
        "body": "Due contenitori tramite docker-compose. Un piccolo VPS è più che sufficiente per un gruppo di amici.",
        "cta": "Fonte su GitHub"
      },
      "pwa": {
        "title": "Schermo di casa pronto",
        "body": "Installa come app su iOS e Android. Si sente nativo, si aggiorna."
      },
      "open": {
        "title": "Nessun blocco.",
        "body": "Postgres standard sotto - i tuoi dati sono tuoi, esportabili e ispezionati."
      }
    },
    "faq": {
      "eyebrow": "FAQ",
      "title": "Domande, risposta breve.",
      "subtitle": "Qualcos'altro? Chiedi a chiunque gestisca questo caso.",
      "cost": {
        "q": "Cosa costa?",
        "a": "friendflow è libero. Paghi solo per il minuscolo server su cui lo gestisci - spesso pochi euro al mese."
      },
      "data": {
        "q": "Dove sono memorizzati i miei dati?",
        "a": "Sul server esatto il cui URL stai leggendo in questo momento. Nulla viene inviato a terzi."
      },
      "mobile": {
        "q": "C'è un'app mobile?",
        "a": "Sì - il sito si installa come app progressiva web su iOS e Android. Non c'è bisogno di app store."
      },
      "invite": {
        "q": "I miei amici hanno bisogno di un conto?",
        "a": "Si registrano con una email e una password su questa istanza. Tutti rimangono all'interno del gruppo vi invitano a condividere."
      }
    },
    "finalCta": {
      "title": "Pronto a smettere di discutere cinque applicazioni di chat?",
      "subtitle": "Iniziare un gruppo, invitare il vostro equipaggio e mantenere il prossimo viaggio, cena e la decisione piatta in un posto tranquillo.",
      "ctaPrimary": "Crea il tuo account",
      "ctaSecondary": "Firma"
    }
  },
  "auth": {
    "login": {
      "title": "Firma",
      "subtitle": "Bentornato.",
      "submit": "Firma",
      "submitting": "Firma in...",
      "noAccount": "Ancora nessun conto?",
      "register": "Registrati",
      "failed": "Login fallito",
      "forgotPassword": "Password dimenticata?"
    },
    "register": {
      "title": "Crea account",
      "subtitle": "Ci vogliono 30 secondi.",
      "submit": "Registrati",
      "submitting": "Creazione di account...",
      "hasAccount": "Hai già un account?",
      "login": "Firma",
      "passwordHint": "Almeno 8 caratteri.",
      "failed": "Registrazione fallita"
    },
    "forgot": {
      "title": "Reimposta la password",
      "subtitle": "Inserisci la tua email e ti invieremo un link per scegliere una nuova password.",
      "submit": "Invia il link di ripristino",
      "submitting": "Invio...",
      "failed": "Non è possibile inviare il link di reset",
      "backToLogin": "Torna a firmare",
      "sentTitle": "Controlla la casella",
      "sentBody": "Se esiste un account per questa e-mail, abbiamo appena inviato un link per ripristinare la password.",
      "sentHint": "Il link è valido per 1 ora. Non dimenticare di controllare la cartella spam."
    },
    "reset": {
      "title": "Scegli una nuova password",
      "subtitle": "Scegli qualcosa che ricorderai - almeno 8 caratteri.",
      "newPassword": "Nuova password",
      "confirmPassword": "Confermare la nuova password",
      "submit": "Salva nuova password",
      "submitting": "Salvare...",
      "failed": "Non è possibile ripristinare la password",
      "errorShort": "La password deve essere di almeno 8 caratteri.",
      "errorMismatch": "Le due password non corrispondono.",
      "doneTitle": "Password aggiornata",
      "doneBody": "È possibile accedere con la nuova password ora.",
      "goToLogin": "Firma",
      "invalidTitle": "link di ripristino non valido",
      "invalidBody": "Questo link manca un token o non è più valido. Richiedo una nuova per continuare.",
      "requestNew": "Richiedi un nuovo link"
    },
    "fields": {
      "email": "Email",
      "password": "Password",
      "displayName": "Nome dell'esposizione"
    },
    "instance": {
      "title": "Scegli l'istanza",
      "subtitle": "Mantenere il login semplice per impostazione predefinita, o puntare l'app sul proprio server friendflow privato.",
      "switchAction": "Altri casi",
      "currentAction": "Titolo: {{label}}",
      "activeLabel": "Esempio attuale",
      "defaultHint": "L'obiettivo standard di login dell'app.",
      "defaultSelected": "Selezionato",
      "useDefault": "Utilizzare {{label}}",
      "customLabel": "Privato / propria istanza",
      "customHint": "Immettere l'URL della radice pubblica dell'installazione friendflow.",
      "useCustom": "Utilizzare questo esempio",
      "validating": "Controllare l'istanza...",
      "invalidUrl": "Inserisci un URL di istanza valido. Utilizzare https:// per server remoti.",
      "unreachable": "Questa istanza non può essere raggiunta o non sembra un server friendflow compatibile.",
      "customAcknowledgement": "Capisco che questa istanza può essere gestita da qualcun altro, e che la loro politica sulla privacy, supporto contatto e processo di cancellazione account si applicano lì.",
      "ackRequired": "Confermare l'avviso di istanza personalizzato prima di passare."
    }
  },
  "pending": {
    "title": "In attesa di approvazione",
    "body": "Il tuo account è stato creato. Un amministratore deve approvarlo prima di poter entrare.",
    "hint": "Chiedi alla persona che gestisce questa istanza di approvare il tuo account - sarai in grado di firmare in seguito.",
    "loginLink": "Torna a firmare"
  },
  "account": {
    "title": "Impostazioni e account",
    "subtitle": "Gestisci le tue preferenze, profilo, sicurezza e accesso alle app.",
    "profile": {
      "title": "Profilo",
      "subtitle": "Modifica il nome che vedono le altre persone nei tuoi gruppi.",
      "submit": "Salva il profilo",
      "saved": "Profilo aggiornato.",
      "errors": {
        "displayNameShort": "Il nome dell'esposizione deve essere almeno 2 caratteri."
      }
    },
    "preferences": {
      "title": "Aspetto e lingua",
      "subtitle": "Personalizza l’aspetto di friendflow e la lingua usata su questo dispositivo."
    },
    "access": {
      "title": "App e accesso",
      "subtitle": "Gestisci l’accesso all’app e la sessione corrente."
    },
    "password": {
      "title": "Password",
      "subtitle": "Modifica la password senza lasciare l'app.",
      "current": "Password corrente",
      "submit": "Cambia password",
      "saved": "Password aggiornata."
    },
    "delete": {
      "title": "Cancella account",
      "subtitle": "Rimuovere permanentemente questo account da questo caso.",
      "warning": "Questo non può essere annullato. I dati personali vengono rimossi automaticamente. La storia del gruppo condiviso può rimanere con un'etichetta utente cancellato in modo che il gruppo rimanga utilizzabile per altri membri.",
      "password": "Password corrente",
      "submit": "Cancella account",
      "confirmTitle": "Eliminare questo account?",
      "confirmBody": "Questo disabilita permanentemente il tuo accesso su questa istanza, rimuove i dati personali e lascia la cronologia del gruppo condivisa anonimizzata dove necessario.",
      "deleted": "Conto cancellato.",
      "errors": {
        "passwordRequired": "Inserisci la password corrente per eliminare questo account."
      }
    },
    "about": {
      "title": "Informazioni e note legali",
      "subtitle": "friendflow {{version}}"
    }
  },
  "dashboard": {
    "eyebrow": "I vostri gruppi",
    "greeting": "Hey {{name}} - scegli un gruppo",
    "subtitle": "Un gruppo è il tuo amico cerchio (flat, viaggio, equipaggio, ...). Ogni gruppo ha i propri membri e strumenti.",
    "yourGroups": "Gruppi",
    "personalTools": "Per te",
    "personalCalendarDescription": "Eventi privati che solo si vedono - indipendenti da qualsiasi gruppo.",
    "personalShoppingDescription": "Le liste di spesa private solo si vedono, più una rapida panoramica delle liste di ogni gruppo.",
    "personalTasksDescription": "Todo privato più ogni compito di gruppo assegnato a voi - tutto in un posto.",
    "open": "Aperto",
    "shortcutsTitle": "Scorciatoie",
    "shortcutsHint": "Aggiungi strumenti da un gruppo con il pulsante stella.",
    "groupOverview": "Panoramica del gruppo",
    "join": "Iscriviti",
    "newGroup": "Nuovo gruppo",
    "memberCount_one": "{{count}} membro",
    "memberCount_other": "membri {{count}}",
    "inviteCode": "Codice invito",
    "inviteClosed": "chiuso chiuso",
    "roleOwner": "Proprietario",
    "empty": {
      "title": "Nessun gruppo",
      "description": "Crea un gruppo per il tuo appartamento, un viaggio o il tuo equipaggio regolare - o unisciti a un codice di invito. Puoi ancora usare strumenti personali da solo."
    },
    "onboarding": {
      "title": "Inizia al tuo ritmo",
      "description": "Questi passaggi sono solo suggerimenti. È possibile chiudere questo e continuare a utilizzare ogni parte di friendflow.",
      "profile": "Account pronto",
      "group": "Creare o unire un gruppo",
      "tool": "Aggiungi una prima scorciatoia",
      "dismiss": "Nascondi"
    },
    "create": {
      "title": "Nuovo gruppo",
      "name": "Nome",
      "namePlaceholder": "per esempio.",
      "currency": "Valuta",
      "submit": "Creare",
      "created": "\"{{name}}\" creato."
    },
    "joinForm": {
      "title": "Unisciti al gruppo",
      "code": "Codice invito",
      "codePlaceholder": "ABC12345",
      "submit": "Iscriviti",
      "joined": "Unito a \"{{name}}\"."
    },
    "googleCalendarTitle": "Calendario di Google",
    "googleCalendarDescription": "Sincronizza viaggi e calendario eventi a senso unico nel tuo Google Calendar."
  },
  "integrations": {
    "googleCalendar": {
      "title": "Calendario di Google",
      "subtitle": "Quando è collegato, salva in Friendflow aggiorna gli eventi corrispondenti nel tuo calendario Google (friendflow rimane la fonte della verità).",
      "softReadOnly": "Le modifiche effettuate solo in Google Calendar possono essere sovrascritte la prossima volta che si salva qualcosa in Friendflow.",
      "statusConnected": "Collegato",
      "statusDisconnected": "Non collegato",
      "connect": "Collegare Google Calendar",
      "disconnect": "Scollegamento",
      "connectedToast": "Google Calendar collegato.",
      "disconnectedToast": "Scollegato da Google Calendar."
    }
  },
  "group": {
    "backToGroups": "Gruppi",
    "members_one": "{{count}} membro",
    "members_other": "membri {{count}}",
    "tools": "Strumenti",
    "groupOverview": "Panoramica del gruppo",
    "toolSwitcherLabel": "Strumenti {{name}}",
    "open": "Aperto",
    "experimental": "Sperimentale",
    "membersTitle": "Membri",
    "people": {
      "title": "Persone esterne",
      "description": "Persone senza account Friendflow che partecipano pienamente al registro.",
      "guest": "ospite",
      "add": "Aggiungi persona esterna",
      "addShort": "Aggiungi",
      "name": "Nome",
      "placeholder": "es. Alex",
      "empty": "Nessuna persona esterna.",
      "archived": "archiviata",
      "archive": "Archivia",
      "restore": "Ripristina",
      "link": "Collega",
      "linkSelect": "Collega a un membro …",
      "linkTitle": "Collegare la persona?",
      "linkConfirm": "Collegare {{guest}} a {{member}}? Le registrazioni e i saldi verranno uniti.",
      "linked": "La persona è stata collegata al membro."
    },
    "joined": "unito a {{date}}",
    "removeMember": "Rimuovi membro",
    "removeMemberAria": "Rimuovere {{name}} dal gruppo",
    "removeMemberTitle": "Rimuovere il membro?",
    "removeMemberConfirm": "Rimuovere \"{{name}}\" da \"{{group}}\"? Perderanno l'accesso a questo gruppo e ai suoi strumenti fino a quando non si riuniranno con un nuovo invito.",
    "removeMemberDone": "{{name}} è stato rimosso dal gruppo.",
    "inviteCode": "Codice invito",
    "copyCode": "Codice copia",
    "inviteLink": "Collegamento invito",
    "copyLink": "Copia link",
    "share": "Condividi",
    "showQr": "Mostra il codice QR",
    "hideQr": "Nascondi il codice QR",
    "qrHint": "Scansione per unirsi a questo gruppo.",
    "shareText": "Unisciti al mio gruppo \"{{name}}\" su friendflow",
    "inviteHint": "Condividi il codice, link o QR con chiunque desideri aggiungere a questo gruppo.",
    "invitesOpen": "Aperto",
    "invitesClosed": "Gli inviti sono chiusi.",
    "invitesClosedBadge": "Chiuso",
    "invitesClosedOwnerHint": "Nessuno puo' unirsi in questo momento. Open invita a generare un codice fresco che puoi condividere.",
    "invitesClosedMemberHint": "Solo il proprietario del gruppo può aprire invita. Chiedi loro di generare un nuovo codice.",
    "openInvites": "Inviti aperti",
    "closeInvites": "Inviti vicini",
    "closeInvitesTitle": "Inviti ravvicinati?",
    "closeInvitesConfirm": "Chiudere gli inviti per \"{{name}}\"? Il codice attuale e il collegamento smettere di funzionare immediatamente. È possibile riaprire in qualsiasi momento (un nuovo codice verrà generato).",
    "regenerate": "Nuovo codice",
    "regenerateTitle": "Genera un nuovo codice?",
    "regenerateConfirm": "Il codice e il link corrente smetteranno di funzionare immediatamente. Una nuova è generata subito.",
    "delete": "Elimina gruppo",
    "deleteHint": "Elimina permanentemente il gruppo e tutti i suoi dati degli strumenti.",
    "deleteTitle": "Elimina gruppo?",
    "deleteConfirm": "Eliminare davvero \"{{name}}\" e tutti i suoi dati?",
    "leave": "Lascia il gruppo",
    "leaveHint": "La smetterai di vedere questo gruppo sul tuo cruscotto. Entra in qualsiasi momento con un nuovo invito.",
    "leaveTitle": "Lasciare il gruppo?",
    "leaveConfirm": "Lasciare \"{{name}}\"? Avrai bisogno di un nuovo invito per tornare.",
    "ownerActionsHint": "Come proprietario è possibile eliminare il gruppo. Lasciare la proprietà dei trasferimenti al prossimo membro.",
    "more": {
      "title": "Altri strumenti in arrivo",
      "description": "Stiamo lavorando a nuovi strumenti per il tuo gruppo. Restate in sintonia!"
    },
    "toolFavorite": {
      "add": "Aggiungi a casa",
      "remove": "Rimuovi da Home"
    }
  },
  "tools": {
    "splitwise": {
      "name": "Ledger",
      "description": "Spese condivise per questo gruppo - traccia che ha pagato cosa, vedere saldi e insediamenti suggeriti."
    },
    "trips": {
      "name": "Scheda di viaggio",
      "description": "Raccogli i collegamenti di viaggio (Airbnb, Prenotazione, post sul blog, ...). Ogni link ottiene una scheda di anteprima che tutti possono vedere a colpo d'occhio."
    },
    "calendar": {
      "name": "Calendario",
      "description": "Eventi condivisi per questo gruppo - incontri, viaggi, compleanni. Guarda cosa sta succedendo."
    },
    "shopping": {
      "name": "Elenco degli acquisti",
      "description": "Una semplice lista di controllo condivisa. Chiunque nel gruppo può aggiungere e spuntare gli elementi."
    },
    "tasks": {
      "name": "Compiti",
      "description": "Un elenco todo condiviso - divvy su faccende e commissioni per l'appartamento, assegnare ai membri e impostare le date."
    },
    "games": {
      "name": "Giochi",
      "description": "Girare una ruota per scegliere qualcuno a caso, o pianificare un punto o torneo di knockout con squadre facoltative."
    }
  },
  "splitwise": {
    "invalidTransactionDate": "Inserisci una data e un’ora valide per l’operazione.",
    "overview": {
      "backToGroup": "Torna al gruppo",
      "title": "Ledger",
      "members_one": "{{count}} membro",
      "members_other": "membri {{count}}",
      "addExpense": "Spese",
      "yourBalance": "Il tuo equilibrio",
      "positive": "Ti devi dei soldi.",
      "negative": "Devi i soldi del gruppo.",
      "zero": "E' tutto risolto.",
      "balances": "Bilancia",
      "you": "Tu sei",
      "settlementsTitle": "Suggerimento: come risolvere",
      "allSettled": "Tutti sono quadrati - niente da trasferire.",
      "viewAria": "Vista sull'insediamento",
      "viewList": "Elenco",
      "viewGraph": "Grafico",
      "modeAria": "Modalità di regolazione",
      "modeSimplified": "Semplificare",
      "modeSimplifiedHint": "Numero minimo di trasferimenti. Qualcuno può pagare una persona che non deve mai direttamente.",
      "modeDirect": "Regia",
      "modeDirectHint": "Paghi solo le persone che devi. I debiti tra la stessa coppia annullano.",
      "graph": {
        "aria": "Grafico del flusso di cassa",
        "settled": "Niente da mostrare - tutti sono sistemati.",
        "onlyOne": "{{name}} è l'unica persona con un equilibrio aperto."
      },
      "expenses": "Spese",
      "noExpenses": "Ancora nessuna spesa. Aggiungi il tuo primo!",
      "paidBy": "pagato da {{name}}",
      "youLent": "hai prestato {{amount}}",
      "youBorrowed": "hai preso in prestito {{amount}}",
      "selfPaid": "solo per te",
      "notInvolved": "non coinvolti",
      "breakdown": "Ripartizione",
      "deleteTitle": "Eliminare le spese?",
      "deleteConfirm": "Eliminare davvero la spesa \"{{description}}\"?",
      "deleteTooltip": "Cancella",
      "deleteAria": "Eliminare le spese",
      "editTooltip": "Modifica",
      "editAria": "Modifica delle spese",
      "recordPayment": "Pagamento record",
      "settleUp": "Settle up",
      "markPaid": "Marco a pagamento",
      "paymentSettlementHint": "Ho gia' trasferito questo.",
      "history": "Attività",
      "noActivity": "Ancora nessuna attività.",
      "transactionDate": "Data dell’operazione",
      "editTransactionDate": "Modifica data dell’operazione",
      "createdAt": "Data di creazione",
      "updatedAt": "Ultima modifica",
      "unknownDate": "Sconosciuta",
      "paymentTitle": "{{from}} ha pagato {{to}}",
      "paymentYouPaid": "Hai pagato {{name}}",
      "paymentYouReceived": "{{name}} ha pagato",
      "paymentDeleteTitle": "Eliminare il pagamento?",
      "paymentDeleteConfirm": "Eliminare davvero questo pagamento?",
      "paymentDeleteAria": "Cancella pagamento",
      "forTrip": "Per il viaggio: {{name}}",
      "forTripTooltip": "Questa spesa conta verso il budget del viaggio."
    },
    "payment": {
      "title": "Pagamento record",
      "subtitle": "Accedi a un trasferimento tra due membri.",
      "from": "Da",
      "to": "A",
      "amount": "Importo ({{currency}})",
      "note": "Nota (opzionale)",
      "notePlaceholder": "ad esempio bonifico bancario, PayPal, contanti",
      "date": "Data",
      "submit": "Salva pagamento",
      "submitting": "Salvare...",
      "errorInvalidAmount": "Si prega di inserire un importo valido.",
      "errorSameUser": "Sender e destinatario devono essere diversi."
    },
    "newExpense": {
      "back": "Torna al registro",
      "title": "Nuove spese",
      "editTitle": "Modifica delle spese",
      "description": "Designazione",
      "descriptionPlaceholder": "per esempio Pizza ieri sera",
      "amount": "Importo ({{currency}})",
      "paidBy": "Pagato da",
      "split": "Spalato",
      "modeEqual": "Parità",
      "modeExact": "Esatto",
      "sum": "Sum: {{amount}}",
      "matches": "partite",
      "difference": "Differenze {{amount}}",
      "errorInvalidAmount": "Si prega di inserire un importo valido.",
      "errorSumMismatch": "Sum of splits ({{sum}}) non corrisponde all'importo ({{amount}}).",
      "errorNoParticipants": "Almeno una persona deve partecipare.",
      "submit": "Salva",
      "submitting": "Salvare...",
      "trip": "Viaggio associato",
      "tripNone": "Nessun viaggio (spese generali di gruppo)",
      "tripHint": "Scegliere un viaggio per avere questo costo contare verso il budget di quel viaggio."
    }
  },
  "trips": {
    "list": {
      "title": "Scheda di viaggio",
      "subtitle": "Tutti i viaggi pianificati in questo gruppo.",
      "bannerTitle": "Viaggi multipli per gruppo",
      "bannerBody": "Crea un viaggio separato per ogni vacanza. Ogni viaggio ha i suoi link, itinerario, elenco di imballaggio e budget.",
      "newTrip": "Nuovo viaggio",
      "emptyTitle": "Nessun viaggio ancora",
      "emptyHint": "Aggiungi il tuo primo viaggio - ad esempio 'Lisbon in May'. È possibile riempire le destinazioni e le date più tardi.",
      "createFirst": "Crea il primo viaggio",
      "create": "Creare un viaggio",
      "nameLabel": "Nome del viaggio",
      "namePlaceholder": "ad esempio Lisbona in maggio",
      "datesHint": "Le date sono facoltative - è possibile modificarle successivamente nella scheda Info.",
      "deleted": "Viaggio cancellato.",
      "deleteTitle": "Eliminare il viaggio?",
      "deleteConfirm": "Eliminare '{{name}}' include tutti i suoi link, le voci di itinerario e gli articoli di imballaggio?",
      "delete": "Cancella il viaggio",
      "noDates": "Nessuna data impostata",
      "noDestinations": "Nessuna destinazione",
      "status": {
        "upcoming": "Prossimo",
        "ongoing": "In corso",
        "past": "Passato",
        "unscheduled": "Non programmato"
      }
    },
    "detail": {
      "backToList": "Tutti i viaggi",
      "infoNeeded": "Aggiungi la tua destinazione e le date qui prima."
    },
    "overview": {
      "backToGroup": "Torna al gruppo",
      "title": "Scheda di viaggio",
      "subtitle": "Collegamenti il gruppo sta considerando.",
      "add": "Aggiungi link",
      "addTitle": "Aggiungi un link",
      "newFolder": "Nuova cartella",
      "unsorted": "Non assortito",
      "url": "URL pagina",
      "noteOptional": "Nota (opzionale)",
      "notePlaceholder": "Cosa rende interessante questo?",
      "addNote": "Aggiungi una nota",
      "editNote": "Modifica la nota",
      "refresh": "Anteprima Refresh",
      "like": "#",
      "dislike": "Disturbo",
      "deleteTitle": "Rimuovere il link?",
      "deleteConfirm": "Rimuovere questo link dalla scheda di viaggio?",
      "addedBy": "Aggiunto da {{name}} su {{date}}",
      "empty": {
        "title": "Nessun link ancora",
        "description": "Incolla un Airbnb, Prenotazione o blog link - l'anteprima viene presa automaticamente."
      },
      "folder": {
        "label": "Cartella",
        "addTitle": "Nuova cartella",
        "name": "Nome della cartella",
        "namePlaceholder": "ad esempio Airbnbs, Voli, Ristoranti",
        "create": "Crea cartella",
        "rename": "Nome",
        "renameAria": "Rinomina la cartella",
        "delete": "Elimina la cartella",
        "deleteAria": "Elimina la cartella",
        "deleteTitle": "Eliminare la cartella?",
        "deleteConfirm": "Elimina la cartella \"{{name}}\"? I suoi collegamenti si spostano verso \"Unsorted\".",
        "empty": "Nessun link in questa cartella ancora.",
        "moveAria": "Spostarsi nella cartella",
        "expand": "Espandi la cartella",
        "collapse": "Cartella del collo",
        "addLink": "Aggiungi link a questa cartella",
        "addLinkAria": "Aggiungi link a \"{{name}}\""
      },
      "duplicateTitle": "Già a bordo?",
      "duplicateConfirm": "Questo link è già a bordo. Aggiunta di nuovo?",
      "duplicateAdd": "Aggiungere comunque",
      "duplicateHint": "Questo link è già a bordo.",
      "unfurlEmpty": "Nessuna anteprima caricata.",
      "retryUnfurl": "Anteprima del processo",
      "overrideManually": "Override manualmente",
      "overrideTitle": "Titolo (anteprima overrides)",
      "overrideTitlePlaceholder": "Titolo personalizzato",
      "overrideImage": "URL immagine (anteprima overrides)",
      "overrideHint": "Lasciare vuoto per tornare al valore auto-fetched.",
      "refreshDone": "Anteprima aggiornata.",
      "refreshEmpty": "Nessun nuovo contenuto trovato.",
      "widgets": {
        "openTab": "Aperto",
        "noDates": "Nessuna data",
        "noDestinations": "Nessuna destinazione",
        "links": {
          "empty": "Nessun link aggiunto.",
          "count_one": "Link {{count}} in totale",
          "count_other": "Collegamenti {{count}} in totale"
        },
        "itinerary": {
          "empty": "Ancora niente.",
          "count_one": "Ingresso {{count}} in totale",
          "count_other": "Entrate {{count}} in totale"
        },
        "packing": {
          "empty": "La lista di imballaggio è ancora vuota.",
          "progress": "{{done}} di {{total}} imballato",
          "allPacked": "Tutto pronto",
          "count_one": "{{count}} ancora da imballare",
          "count_other": "{{count}} ancora da imballare"
        },
        "budget": {
          "title": "Bilancio",
          "empty": "Nessun budget set - aggiungerne uno in Info.",
          "remaining": "{{amount}} sinistra",
          "over": "{{amount}} su budget"
        }
      }
    },
    "tabs": {
      "ariaLabel": "Sezioni di pianificazione del viaggio",
      "overview": "Panoramica",
      "links": "Collegamenti",
      "itinerary": "Itinerario",
      "packing": "Elenco di imballaggio",
      "info": "Info"
    },
    "info": {
      "bannerTitle": "La fondazione di questo viaggio",
      "bannerBody": "Impostare nome, date, destinazioni e budget per questo viaggio qui. Questi valori guidano il layout del giorno dell'itinerario e il widget di bilancio (collegato allo strumento Splitwise del gruppo).",
      "nameTitle": "Viaggio",
      "rename": "Nome",
      "renameHint": "Premere Invio per salvare il nuovo nome.",
      "renamed": "Trip rinominato.",
      "deleteTrip": "Cancella il viaggio",
      "deleteTitle": "Eliminare il viaggio?",
      "deleteConfirm": "Eliminare '{{name}}' include tutti i suoi link, le voci di itinerario e gli articoli di imballaggio?",
      "budgetFromAssigned": "Conta solo le spese che sono state esplicitamente assegnate a questo viaggio.",
      "datesTitle": "Date del viaggio",
      "startDate": "Arrivo",
      "endDate": "Partenza",
      "datesHint": "Facoltativo. Quando impostato, la lista di imballaggio ottiene un conto alla rovescia e l'itinerario si divide in giorni automaticamente.",
      "setupNudgeDates": "Aggiungere almeno una data qui, o aggiungere una destinazione qui sotto — quindi salvare — per cancellare il promemoria sulla scheda Info.",
      "setupNudgeDestinations": "Aggiungi almeno un posto qui, o impostare le date sopra — quindi salvare — per cancellare il promemoria sulla scheda Info.",
      "destinationsTitle": "Destinazioni",
      "addDestination": "Aggiungi destinazione",
      "destinationsEmpty": "Nessuna destinazione impostata.",
      "destinationsHint": "Coordinate sono facoltativi - senza di loro cerchiamo per nome in Google Maps / OSM.",
      "destinationName": "Luogo",
      "destinationNamePlaceholder": "ad esempio Lisbona",
      "lat": "Latta",
      "lng": "Ling.",
      "openInGoogleMaps": "Aprire in Google Maps",
      "openInOsm": "Aperto in OpenStreetMap",
      "budgetTitle": "Bilancio",
      "budgetLabel": "Bilancio di viaggio ({{currency}})",
      "budgetPlaceholder": "ad esempio 1500",
      "budgetEmptyHint": "Nessun budget. Una volta entrato uno, progresso vs. La spesa in senso di divisione si presenta qui.",
      "budgetSpent": "Spettacolo",
      "budgetRemaining": "Rimanere: {{amount}}",
      "budgetOverBy": "Oltre il budget di {{amount}}",
      "saved": "Salvata.",
      "lastSavedAt": "Ultimo salvato {{time}}",
      "autosaving": "Salvare...",
      "errorDates": "L'arrivo non deve essere dopo la partenza.",
      "errorBudget": "Il bilancio deve essere un numero positivo."
    },
    "packing": {
      "bannerTitle": "Elenco di controllo condiviso",
      "bannerBody": "Tutti nel gruppo vede la stessa lista e possono controllare gli articoli. Le categorie e gli assegnatori sono facoltativi - li usano per dividersi ad esempio 'Tent' e 'Food'.",
      "title": "Elenco di imballaggio",
      "add": "Aggiungi",
      "empty": "Ancora niente sulla lista.",
      "emptyHint": "Digitare gli elementi in - quantità, categoria e assegnatore sono facoltativi.",
      "progress": "{{done}}/{{total}} imballato ({{pct}}%)",
      "namePlaceholder": "ad es. Passaporto",
      "quantityPlaceholder": "Qty (opzionale)",
      "quantityShort": "Q",
      "categoryPlaceholder": "Categoria (opzionale)",
      "categoryShort": "Categoria",
      "categoryNone": "Non categorizzato",
      "assigneeNone": "Nessuno assegnato",
      "markPacked": "Mark come imballato",
      "markUnpacked": "Mark come non imballato",
      "deleteTitle": "Eliminare l'oggetto?",
      "deleteConfirm": "Rimuovere '{{name}}' dalla lista?",
      "catalog": {
        "open": "Suggerimenti",
        "close": "Nascondi suggerimenti",
        "title": "Sospetti abituali",
        "hint": "Toccare qualsiasi cosa per aggiungerlo alla lista. Gli articoli già aggiunti sono grigiati.",
        "alreadyAdded": "Già nella lista",
        "addedToast": "Aggiunto '{{name}}'",
        "addAll": "Aggiungi tutto ciò che manca",
        "categories": {
          "documents": "Documenti e denaro",
          "electronics": "Elettronica",
          "toiletries": "Servizi igienici",
          "health": "Salute e pronto soccorso",
          "clothing": "Abbigliamento",
          "outdoor": "Outdoor & camping",
          "beach": "Spiaggia e acqua",
          "winter": "Tempo freddo",
          "misc": "Varie"
        },
        "items": {
          "passport": "Passaporto",
          "idCard": "carta d'identità",
          "drivingLicense": "Patente di guida",
          "insuranceCard": "Assicurazione sanitaria",
          "vaccinationRecord": "Registro delle vaccinazioni",
          "tickets": "Biglietti",
          "bookingConfirmations": "Conferma prenotazione",
          "cash": "Contanti",
          "creditCard": "Carta di credito/debito",
          "emergencyContacts": "Contatti di emergenza",
          "phoneCharger": "Caricabatterie per telefono",
          "chargingCable": "Cavo di ricarica",
          "powerbank": "Banca di potere",
          "headphones": "Cuffie",
          "travelAdapter": "Adattatore di viaggio",
          "camera": "Macchina fotografica",
          "laptop": "Computer portatile",
          "laptopCharger": "Caricabatterie per computer portatile",
          "ereader": "E-reader",
          "toothbrush": "Spazzolino",
          "toothpaste": "Dentifricio",
          "shampoo": "Shampoo",
          "showerGel": "gel doccia",
          "deodorant": "Deodorante",
          "razor": "Rasoio",
          "towel": "Asciugamano",
          "brush": "Pennello/combente",
          "sunscreen": "Schermo solare",
          "periodProducts": "Tampons / pastiglie",
          "contactLenses": "Lenti a contatto e fluido",
          "painkillers": "Ispettori",
          "plasters": "Piante",
          "personalMeds": "Medicina personale",
          "insectRepellent": "repellente per insetti",
          "handSanitiser": "Scarico della mano",
          "socks": "Calzini",
          "underwear": "Biancheria intima",
          "tshirts": "T-shirt",
          "trousers": "Pantaloni",
          "sweater": "Maglione",
          "rainJacket": "Giacca antipioggia",
          "pyjamas": "Pigiama",
          "sneakers": "Scarpe da ginnastica",
          "flashlight": "Torcia / faro",
          "pocketKnife": "Coltello da tasca",
          "waterBottle": "Bottiglia di acqua",
          "lighter": "Più leggero",
          "trashBags": "Sacchetti di rifiuti",
          "swimwear": "Costumi da bagno",
          "flipflops": "Flip-flops",
          "beachTowel": "Asciugamano da spiaggia",
          "sunglasses": "Occhiali da sole",
          "hat": "Cappello / cappello",
          "winterJacket": "Giacca invernale",
          "gloves": "Guanti",
          "scarf": "Sciarpa",
          "beanie": "Beanie",
          "thermalLayer": "Strato termico",
          "sleepMask": "Maschera del sonno",
          "earplugs": "Earplugs",
          "toiletryBag": "Borsa da toilette",
          "reusableBag": "Borsa riutilizzabile",
          "book": "Prenota",
          "snacks": "Spuntini"
        }
      }
    },
    "itinerary": {
      "bannerTitle": "Programma giornaliero",
      "bannerBody": "Aggiungi attività, trasferimenti o prenotazioni al giorno - con o senza tempo. Gli eventi del calendario del gruppo vengono visualizzati automaticamente qui quando cadono all'interno del periodo di viaggio.",
      "emptyTitle": "Nessun itinerario ancora",
      "emptyHint": "Aggiungi attività, trasferimenti o prenotazioni - con o senza tempi. Suggerimento: gli eventi del calendario appaiono qui automaticamente.",
      "addFirst": "Aggiungi prima voce",
      "addForDay": "Aggiungi l'ingresso per questo giorno",
      "dayEmpty": "Non c'e' ancora niente in programma per questo giorno.",
      "add": "Salvare la voce",
      "allDay": "Tutto il giorno",
      "titlePlaceholder": "per esempio.",
      "locationPlaceholder": "Posizione (opzionale)",
      "notePlaceholder": "Note aggiuntive (opzionale)",
      "startTime": "Inizio",
      "endTime": "Fine",
      "noLink": "Nessun URL collegato",
      "deleteTitle": "Eliminare la voce?",
      "deleteConfirm": "Rimuovere '{{title}}' dall'itinerario?",
      "fromCalendar": "Dal calendario",
      "openInCalendar": "Aperto nel calendario",
      "sourceTrip": "Itinerario",
      "sourceCalendar": "Calendario"
    }
  },
  "calendar": {
    "overview": {
      "backToGroup": "Torna al gruppo",
      "title": "Calendario",
      "subtitle": "I prossimi eventi per questo gruppo.",
      "add": "Nuovo evento",
      "addTitle": "Nuovo evento",
      "editTitle": "Modifica evento",
      "eventTitle": "Titolo",
      "eventTitlePlaceholder": "per esempio cena da Luca",
      "start": "Inizia",
      "startDate": "Data di inizio",
      "startTime": "Inizio",
      "endOptional": "Fine (opzionale)",
      "endDate": "Data di fine",
      "endTime": "Tempo di chiusura",
      "allDay": "Tutto il giorno",
      "location": "Location",
      "locationPlaceholder": "ad esempio la casa di Luca, Berlino",
      "descriptionOptional": "Descrizione (opzionale)",
      "descriptionPlaceholder": "C'e' altro che la gente dovrebbe sapere?",
      "upcoming": "Prossimo",
      "noUpcoming": "Nessun evento imminente.",
      "past": "Passato",
      "pastToggle_one": "Mostra evento passato {{count}}",
      "pastToggle_other": "Mostra eventi passati {{count}}",
      "createdBy": "Aggiunto da {{name}}",
      "empty": {
        "title": "Nessun evento",
        "description": "Condividi la tua prossima cena, viaggio o prova con il gruppo."
      },
      "deleteTitle": "Eliminare l'evento?",
      "deleteConfirm": "Eliminare davvero l'evento \"{{title}}\"?",
      "errorInvalidStart": "Si prega di scegliere una data di inizio e l'ora validi.",
      "errorInvalidEnd": "Si prega di scegliere una data di fine e l'ora validi, o lasciare vuoto.",
      "errorEndBeforeStart": "La fine non deve essere prima dell'inizio.",
      "viewAgenda": "Ordine del giorno",
      "viewMonth": "Mese",
      "viewDay": "Giorno",
      "viewAria": "Disposizione del calendario",
      "prevDay": "Giorno precedente",
      "nextDay": "Il giorno dopo",
      "dayTitle": "Eventi a {{date}}",
      "dayEmpty": "Niente di programmato in questo giorno.",
      "hintPickDay": "Toccare un giorno per vedere o aggiungere eventi.",
      "fromTrip": "Dall'itinerario",
      "fromTripNamed": "Viaggio: {{name}}",
      "openInTrip": "Aprire in trip planner",
      "personalTitle": "Il mio calendario",
      "personalSubtitle": "Eventi privati, visibili solo a voi.",
      "togglePersonal": "I miei eventi privati",
      "toggleGroupEvents": "Eventi ai miei gruppi",
      "timeFormatLabel": "Formato del tempo",
      "timeFormat24": "24 ore",
      "timeFormat12": "12h",
      "personalBadge": "Privato",
      "fromGroup": "Da: {{name}}",
      "openInGroup": "Aperto nel calendario del gruppo"
    },
    "categories": {
      "title": "Categoria",
      "manage": "Gestire le categorie",
      "add": "Aggiungi categoria",
      "name": "Nome della categoria",
      "color": "Colore",
      "none": "Ancora nessuna categoria.",
      "unassigned": "Nessuna categoria",
      "filterAll": "Tutti ({{count}})",
      "uncategorized": "Non categorizzato ({{count}})",
      "deleteTitle": "Elimina categoria?",
      "deleteConfirm": "Rimuovi la categoria \"{{name}}\"? Gli eventi tengono i loro dati ma perdono la loro etichetta."
    },
    "grid": {
      "prevMonth": "Precedente mese",
      "nextMonth": "Il mese prossimo",
      "today": "Oggi",
      "pickDate": "Scegli un appuntamento"
    }
  },
  "shopping": {
    "lists": {
      "backToGroup": "Torna al gruppo",
      "title": "Elenco degli acquisti",
      "subtitle": "Scegli una lista o crea una nuova.",
      "newList": "Nuova lista",
      "nameLabel": "Nome elenco",
      "namePlaceholder": "per esempio.",
      "create": "Crea elenco",
      "createFirst": "Crea la prima lista",
      "emptyTitle": "Nessuna lista",
      "emptyHint": "Crea il tuo primo elenco - ad esempio 'Settilemente alimentari'. Puoi avere tutte le liste di cui hai bisogno.",
      "cardEmpty": "Nessun articolo",
      "cardOpen_one": "{{count}} open item",
      "cardOpen_other": "Articoli aperti {{count}}",
      "cardDone_one": "{{count}} fatto",
      "cardDone_other": "{{count}} fatto",
      "status": {
        "empty": "Vuoto",
        "active": "Attivo",
        "done": "Tutto finito"
      },
      "delete": "Cancella l'elenco",
      "deleteTitle": "Cancella l'elenco?",
      "deleteConfirm": "Eliminare '{{name}}' e tutti i suoi elementi? Se questa è la tua ultima lista, verrà creata una nuova vuota.",
      "deleted": "Elenco cancellato."
    },
    "personal": {
      "title": "Il mio shopping",
      "subtitle": "Le liste private si vedono solo, più la visualizzazione facoltativa delle liste di ogni gruppo.",
      "yourListsTitle": "Le tue liste",
      "groupListsTitle": "Elenco dei gruppi",
      "toggleGroupLists": "Mostra liste dai miei gruppi",
      "noGroupLists": "Nessuno dei vostri gruppi ha ancora una lista di shopping.",
      "emptyTitle": "Nessuna lista personale",
      "emptyHint": "Crea la tua prima lista privata - ad esempio 'Weekly groceries' o 'Hardware store'.",
      "backToLists": "Tutti i miei elenchi",
      "listSubtitle": "Elenco privato - visibile solo a voi."
    },
    "overview": {
      "backToGroup": "Torna al gruppo",
      "title": "Elenco degli acquisti",
      "subtitle": "Elenco di controllo condiviso per questo gruppo.",
      "item": "Articolo",
      "itemPlaceholder": "ad es. latte",
      "quantity": "Q",
      "quantityPlaceholder": "1",
      "noteOptional": "Nota (opzionale)",
      "add": "Aggiungi",
      "openTitle_one": "Per acquistare ({{count}})",
      "openTitle_other": "Per acquistare ({{count}})",
      "doneTitle_one": "Fatto ({{count}})",
      "doneTitle_other": "Fatto ({{count}})",
      "allDone": "Tutto fatto - ottimo lavoro!",
      "clearDone": "Libero fatto",
      "clearTitle": "Cancella articoli completati?",
      "clearConfirm_one": "Rimuovere {{count}} prodotto completato?",
      "clearConfirm_other": "Rimuovere gli articoli completati {{count}}?",
      "markDone": "Mark come comprato",
      "markOpen": "Mark come ancora necessario",
      "addedBy": "di {{name}}",
      "doneBy": "acquistato da {{name}}",
      "deleteTitle": "Eliminare l'oggetto?",
      "deleteConfirm": "Eliminare davvero \"{{name}}\"?",
      "backToLists": "Tutti gli elenchi",
      "renameTitle": "Rinomina l'elenco",
      "deleteList": "Cancella l'elenco",
      "empty": {
        "title": "Nessun articolo",
        "description": "Aggiungi la prima cosa di cui hai bisogno."
      },
      "catalog": {
        "categories": {
          "dairy": "Latticini e uova",
          "bakery": "Panificio",
          "fruitVeg": "Frutta e verdura",
          "meatFish": "Carni e pesci",
          "pantry": "Pantry",
          "frozen": "congelato",
          "drinks": "Bevande",
          "snacks": "Snack e dolci",
          "household": "Famiglie",
          "hygiene": "Igiene"
        },
        "items": {
          "milk": "Latte",
          "butter": "Butter",
          "cheese": "Formaggio",
          "yoghurt": "Yoghurt",
          "cream": "Crema",
          "quark": "Quark",
          "eggs": "Uova",
          "bread": "Pane",
          "rolls": "Rolls",
          "toast": "Toast",
          "flour": "Flour",
          "sugar": "Zucchero",
          "yeast": "Y",
          "tomatoes": "Pomodori",
          "onions": "Cipolle",
          "potatoes": "Patate",
          "carrots": "Carote",
          "cucumber": "Cetriolo",
          "pepper": "Peperoncino",
          "salad": "Salato",
          "garlic": "Aglio",
          "avocado": "Avocado",
          "mushrooms": "Funghi",
          "apples": "Mele",
          "bananas": "Bananas",
          "oranges": "Arance",
          "lemons": "Limoni",
          "grapes": "Uva",
          "berries": "Berry",
          "chicken": "Pollo",
          "mincedMeat": "Carne macinata",
          "ham": "Ham",
          "salmon": "Salmone",
          "tuna": "Tonno",
          "tofu": "Tofu",
          "pasta": "Pasta",
          "rice": "Riso",
          "tomatoSauce": "Salsa di pomodoro",
          "oliveOil": "Olio di oliva",
          "vinegar": "Aceto",
          "salt": "Sale",
          "blackPepper": "Pepe nero",
          "spices": "Spices",
          "cereals": "Cereali",
          "oats": "Avena",
          "peanutButter": "Burro di arachidi",
          "jam": "Jam",
          "honey": "Tesoro",
          "frozenVeg": "Ortaggi congelati",
          "frozenPizza": "Pizza congelata",
          "icecream": "Gelato",
          "water": "Acqua",
          "coffee": "Caffè",
          "tea": "Tea",
          "juice": "Succo",
          "plantMilk": "Latte vegetale",
          "beer": "Birra",
          "wine": "Vino",
          "chocolate": "Cioccolata",
          "chips": "Chips",
          "cookies": "Cookies",
          "nuts": "Nuts",
          "toiletPaper": "Carta igienica",
          "kitchenRoll": "Cucina rotolo",
          "dishSoap": "saponette",
          "laundryDetergent": "Detergente lavanderia",
          "trashBags": "Sacchetti di rifiuti",
          "spongesCloths": "Spugna e panni",
          "toothpaste": "Dentifricio",
          "shampoo": "Shampoo",
          "showerGel": "gel doccia",
          "soap": "Sapone",
          "deodorant": "Deodorante"
        }
      }
    }
  },
  "tasks": {
    "overview": {
      "backToGroup": "Torna al gruppo",
      "title": "Compiti",
      "subtitle": "Chi fa cosa, quando.",
      "add": "Nuovo compito",
      "filterAria": "Filtro di attività",
      "filterAll": "Tutti",
      "filterMine": "Mio",
      "filterUnassigned": "Non firmata",
      "titleField": "Attività",
      "titlePlaceholder": "ad esempio svuotare la lavastoviglie",
      "descriptionOptional": "Dettagli (opzionale)",
      "descriptionPlaceholder": "C'e' altro da sapere?",
      "assignee": "Assegnato a",
      "unassigned": "Nessuno",
      "dueDate": "Due",
      "priority": "Priorità",
      "priorityLow": "Basso",
      "priorityNormal": "Normale",
      "priorityHigh": "Alto",
      "openTitle_one": "Da fare ({{count}})",
      "openTitle_other": "Da fare ({{count}})",
      "doneTitle_one": "Fatto ({{count}})",
      "doneTitle_other": "Fatto ({{count}})",
      "allDone": "Tutto fatto - ottimo lavoro!",
      "noneInFilter": "Nessun compito corrisponde a questo filtro.",
      "clearDone": "Libero fatto",
      "clearTitle": "Cancellare i compiti completati?",
      "clearConfirm_one": "Rimuovere l'attività completata {{count}}?",
      "clearConfirm_other": "Rimuovere {{count}} compiti completati?",
      "markDone": "Mark come fatto",
      "markOpen": "Mark come ancora da fare",
      "addedBy": "aggiunto da {{name}}",
      "doneBy": "fatto da {{name}}",
      "deleteTitle": "Eliminare il compito?",
      "deleteConfirm": "Eliminare davvero \"{{title}}\"?",
      "dueToday": "Due oggi",
      "dueTomorrow": "Due domani",
      "dueInDays_one": "Due in {{count}} giorno",
      "dueInDays_other": "Due in {{count}} giorni",
      "dueOverdue_one": "Overdue di {{count}} giorno",
      "dueOverdue_other": "Overdue di {{count}} giorni",
      "empty": {
        "title": "Nessun compito ancora",
        "description": "Aggiungere il primo lavoro o commissioni - e assegnarlo a qualcuno."
      }
    },
    "personal": {
      "title": "I miei compiti",
      "subtitle": "I tuoi todos privati più tutto ciò che ti viene assegnato in gruppi.",
      "yourTasksTitle": "I miei compiti",
      "assignedInGroups": "Assegnato in gruppi",
      "toggleOverlay": "Mostra compiti di gruppo assegnati a me",
      "noAssignedTasks": "Non ti e' stato assegnato niente.",
      "openInGroup": "Aperto in gruppo",
      "emptyTitle": "Nessun compito personale",
      "emptyHint": "Cattura qualcosa che devi fare. I compiti privati non hanno assegni, sono solo tuoi."
    }
  },
  "games": {
    "title": "Giochi",
    "subtitle": "Girare la ruota o eseguire un torneo",
    "backToGroup": "Torna al gruppo",
    "tabs": {
      "wheel": "Ruota",
      "tournaments": "Tornei"
    },
    "wheel": {
      "title": "Ruota fortunata",
      "spin": "Girare la ruota",
      "spinning": "Spinning...",
      "spinAgain": "Gira di nuovo",
      "winner": "Vincitore: {{name}}",
      "empty": "Aggiungere almeno due persone per girare.",
      "reset": "Cancella tutto",
      "removeWinner": "Rimuovi il vincitore",
      "autoRemove": "Rimuovere il vincitore prima del prossimo giro"
    },
    "picker": {
      "guestPlaceholder": "Nome ospite",
      "addGuest": "Aggiungi",
      "addAllMembers": "Aggiungi tutti i membri",
      "allAdded": "Tutti i membri aggiunti"
    },
    "participants": {
      "title": "Partecipanti",
      "count_one": "partecipante {{count}}",
      "count_other": "Partecipanti {{count}}",
      "guest": "ospite",
      "remove": "Rimuovi",
      "empty": "Non ci sono ancora partecipanti."
    },
    "tournaments": {
      "title": "Tornei",
      "newTournament": "Nuovo torneo",
      "emptyTitle": "Nessun torneo ancora",
      "emptyHint": "Crea uno per iniziare a pianificare le partite.",
      "create": "Creare",
      "nameLabel": "Nome",
      "namePlaceholder": "ad esempio la notte della FIFA",
      "formatLabel": "Formato",
      "formatPoints": "Punti",
      "formatPointsHint": "Ognuno gioca a tutti, classificato in un tavolo.",
      "formatElimination": "Knockout",
      "formatEliminationHint": "Singola eliminazione - perdere e sei fuori.",
      "teamsLabel": "Squadre di formazione",
      "teamSizeLabel": "Persone per squadra",
      "teamSizeHint": "Il numero di squadre è risolto da questo; gli avanzi sono diffusi in modo che alcune squadre siano una più grande. È possibile regolare le squadre a mano dopo.",
      "teamsLaterHint": "Si deciderà sulle squadre nel prossimo passo, aggiungendo le persone.",
      "deleteTitle": "Eliminare il torneo?",
      "deleteConfirm": "Eliminare davvero \"{{name}}\"?",
      "deleted": "Torneo cancellato"
    },
    "status": {
      "setup": "Impostazione",
      "active": "Correre",
      "completed": "Finito"
    },
    "format": {
      "points": "Punti",
      "elimination": "Knockout"
    },
    "detail": {
      "backToGames": "Torna ai giochi",
      "startTournament": "Iniziare il torneo",
      "starting": "Inizio...",
      "needTwo": "Aggiungere almeno due viscere per iniziare.",
      "entrantsReady_one": "{{count}} entrante pronto",
      "entrantsReady_other": "{{count}} pronto",
      "teamModeOn": "Squadre",
      "started": "Il torneo è iniziato!"
    },
    "teams": {
      "title": "Squadre",
      "modeHint": "Tutti giocano da soli. Su: mettere le persone in squadre che si giocano a vicenda.",
      "randomize": "Randomize",
      "randomizing": "Randomizing...",
      "addTeam": "Aggiungi il team",
      "removeTeam": "Rimuovi il team",
      "bench": "Non assegnato",
      "benchEmpty": "Tutti sono in squadra.",
      "empty": "Ancora nessuna squadra. Randomina o aggiungine uno.",
      "moveHint": "Tocca una persona, poi una squadra per spostarli.",
      "moveSelectedHint": "Spostare \"{{name}}\" - toccare una squadra o la panca.",
      "moveHere": "Muovetevi!",
      "moveToBench": "Spostarsi in panchina",
      "playerCount_one": "Giocatore {{count}}",
      "playerCount_other": "Giocatori {{count}}",
      "teamEmpty": "Vuoto"
    },
    "standings": {
      "title": "Tabella",
      "rank": "#",
      "entrant": "Entrata",
      "played": "P",
      "won": "#",
      "drawn": "D",
      "lost": "L",
      "points": "Pts"
    },
    "matches": {
      "title": "Corrispondenza",
      "round": "{{n}}",
      "tbd": "TBD",
      "bye": "Ciao.",
      "resultSaved": "Risultato salvato",
      "winHint": "Tocca il vincitore",
      "draw": "Mark come estrazione",
      "drawShort": "Tie"
    },
    "bracket": {
      "final": "Finale",
      "champion": "Campione: {{name}}"
    }
  },
  "invite": {
    "joiningTitle": "Unisciti al gruppo...",
    "joiningSubtitle": "Utilizzo del codice invito {{code}}",
    "backToDashboard": "Torna a gruppi"
  },
  "admin": {
    "title": "Amministrazione utente",
    "subtitle": "Approvare nuove registrazioni, concedere diritti di amministratore, rimuovere i conti.",
    "backToDashboard": "< Dashboard",
    "notAdmin": "Accesso di amministrazione richiesto.",
    "empty": "Nessun utente.",
    "registered": "Registrato {{date}}",
    "approvedAt": "approvato {{date}}",
    "approve": "Approvo",
    "promote": "Fare l'amministratore",
    "demote": "Rimuovi amministratore",
    "delete": "Cancella utente",
    "deleteTitle": "Elimina utente?",
    "deleteConfirm": "Eliminare davvero questo utente? Questo funziona solo se non possiedono ancora gruppi o spese.",
    "badgeAdmin": "Amministrazioni",
    "badgePending": "Finanziamenti",
    "searchPlaceholder": "Cerca per nome o e-mail...",
    "searchClear": "Ricerca chiara",
    "filterAll": "Tutti",
    "filterPending": "Finanziamenti",
    "filterApproved": "Approvazione",
    "filterAdmin": "Amministrazioni",
    "noResults": "Nessun utente corrisponde ai tuoi filtri."
  }
};

export default it;
