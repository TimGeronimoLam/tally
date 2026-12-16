import type { Messages } from './en.ts'

export const it: Messages = {
  locale: 'it',
  name: 'Italiano',

  ordinal: (n) => `${n}º`,

  common: {
    cancel: 'Annulla',
    save: 'Salva',
    notNow: 'Non ora',
    back: 'Indietro',
    dismiss: 'Chiudi',
    delete: 'Elimina',
    edit: 'Modifica',
    loading: 'Caricamento…',
    refreshing: 'Aggiornamento…',
    somethingWentWrong: 'Qualcosa è andato storto',
    you: 'Tu',
    newButton: 'Nuova',
  },

  tabs: {
    log: 'Registro',
    stats: 'Statistiche',
    challenges: 'Sfide',
    achievements: 'Traguardi',
    account: 'Account',
  },

  units: {
    reps: 'rip.',
    sec: 's',
    min: 'min',
    km: 'km',
    kg: 'kg',
  },

  defaultExercises: {
    pushups: 'Piegamenti',
    squats: 'Squat',
    pullups: 'Trazioni',
    plank: 'Plank',
  },

  guide: {
    steps: 'Passaggi',
    counts: 'Cosa conta',
    tips: 'Consigli di tecnica',
    easier: 'Troppo difficile?',
    done: 'Ho capito',
    exercises: {
      pushups: {
        title: 'Come fare i piegamenti',
        summary: 'Petto, spalle e tricipiti, con il core che ti tiene dritto.',
        steps: [
          "Appoggia le mani a terra, un po' più larghe delle spalle.",
          'Porta i piedi indietro finché il corpo forma una linea dritta dalla testa ai talloni.',
          'Piega i gomiti e abbassa il petto fino a un pugno da terra. I gomiti vanno indietro a circa 45°, non di lato.',
          'Spingi via il pavimento fino a tornare a braccia tese.',
        ],
        counts:
          'Una ripetizione: petto a un pugno da terra, poi di nuovo braccia tese.',
        tips: [
          'Contrai addominali e glutei così i fianchi non cedono e non salgono.',
          'Guarda il pavimento poco davanti alle mani per tenere il collo in linea.',
          'Inspira scendendo, espira salendo.',
        ],
        easier:
          'Appoggia le ginocchia a terra, o le mani su una panca o contro un muro.',
      },
      squats: {
        title: 'Come fare lo squat',
        summary: 'Cosce e glutei, con schiena e core che ti tengono dritto.',
        steps: [
          'In piedi con i piedi alla larghezza delle spalle, punte leggermente in fuori.',
          'Spingi i fianchi indietro e piega le ginocchia, come per sederti su una sedia dietro di te.',
          'Scendi finché le cosce sono parallele al pavimento, petto in alto e talloni a terra.',
          'Spingi con tutto il piede per tornare dritto in piedi.',
        ],
        counts:
          'Una ripetizione: cosce almeno parallele al pavimento, poi di nuovo in piedi.',
        tips: [
          "Le ginocchia seguono la direzione delle punte dei piedi, senza cedere verso l'interno.",
          'Tieni il peso al centro del piede così i talloni restano a terra.',
          'Allunga le braccia in avanti se ti aiuta a stare in equilibrio.',
        ],
        easier: 'Siediti su una sedia o una panca e rialzati.',
      },
      pullups: {
        title: 'Come fare le trazioni',
        summary: 'Schiena, spalle e braccia: sollevi tutto il tuo peso.',
        steps: [
          "Afferra la sbarra con i palmi rivolti in avanti, mani un po' più larghe delle spalle.",
          'Resta appeso a braccia tese e abbassa le spalle, lontano dalle orecchie.',
          'Tira i gomiti verso le costole finché il mento supera la sbarra.',
          'Scendi lentamente fino a tornare a braccia tese.',
        ],
        counts: 'Una ripetizione: da braccia tese a mento sopra la sbarra.',
        tips: [
          'Niente slanci o calci: gambe ferme e addominali contratti.',
          'Porta il petto verso la sbarra, non il mento.',
          'Anche scendere lentamente costruisce forza, quindi non lasciarti cadere.',
        ],
        easier:
          'Aggancia un elastico alla sbarra per alleggerirti, oppure salta su e scendi lentamente.',
      },
      plank: {
        title: 'Come fare il plank',
        summary:
          'Tutto il core, in tenuta: addominali, schiena, spalle e glutei.',
        steps: [
          'Appoggia gli avambracci a terra, gomiti proprio sotto le spalle.',
          'Porta i piedi indietro, punte a terra.',
          'Solleva il corpo in una linea dritta dalla testa ai talloni.',
          'Tieni la posizione: addominali e glutei contratti, e continua a respirare.',
        ],
        counts:
          'Il tempo conta finché il corpo resta dritto. Fermati quando i fianchi iniziano a cedere.',
        tips: [
          'Tieni i fianchi in linea: né cadenti né alzati verso il soffitto.',
          'Spingi il pavimento con gli avambracci così la parte alta della schiena non affonda.',
          'Guarda il pavimento tra le mani per tenere il collo lungo.',
        ],
        easier:
          'Appoggia le ginocchia, mantenendo una linea dritta dalla testa alle ginocchia.',
      },
    },
  },

  log: {
    title: 'Registro',
    addExerciseHint: 'Aggiungi un esercizio per iniziare.',
    today: 'Oggi',
    logButton: 'Registra',
    undo: 'Annulla',
    logged: (amount, unit) => `${amount} ${unit} registrate`,
    amountLabel: (name, unit) => (unit ? `${unit} ${name}` : name),
    achievementUnlocked: (title) => `Traguardo sbloccato: ${title}`,
    tapAgainToEdit: 'Tocca di nuovo per modificare',
    addExercise: 'Aggiungi esercizio',
    keypadDelete: 'Cancella',
  },

  exerciseSheet: {
    newTitle: 'Nuovo esercizio',
    editTitle: 'Modifica esercizio',
    name: 'Nome',
    namePlaceholder: 'es. Burpees',
    unit: 'Unità',
    archive: 'Archivia',
    archived: (name) => `${name} archiviato`,
  },

  entries: {
    delete: (amount, unit, time) => `Elimina ${amount} ${unit} delle ${time}`,
    undo: (amount, unit, time) =>
      `Annulla l'eliminazione di ${amount} ${unit} delle ${time}`,
    deleted: (amount, unit) => `${amount} ${unit} eliminate`,
    couldNotDelete: 'Impossibile eliminare. Riprova.',
    couldNotUndo: 'Impossibile annullare. Riprova.',
    empty: 'Niente registrato in questo giorno.',
    show: 'Mostra registrazioni',
  },

  stats: {
    title: 'Statistiche',
    since: (month) => `Da ${month}`,
    exercise: 'Esercizio',
    all: 'Tutti',
    total: 'totale',
    today: 'Oggi',
    yesterday: 'Ieri',
    currentStreak: 'Serie attuale',
    longest: 'Più lunga',
    days: 'giorni',
    thisWeek: 'Questa settimana',
    allTime: 'Totale',
    bestDay: 'Giorno migliore',
    dailyAvg: 'Media giornaliera',
    perDay: 'Al giorno',
    perMonth: 'Al mese',
    range: 'Periodo',
    rangeWeek: 'Settimana',
    rangeMonth: 'Mese',
    rangeYear: 'Anno',
    earlier: 'Prima',
    later: 'Dopo',
    perDayChart: (unit, period) => `${unit} al giorno, ${period}`,
    perMonthChart: (unit, period) => `${unit} al mese, ${period}`,
    cellLabel: (date, total, unit) => `${date}: ${total} ${unit}`,
    heatmapHint: 'Tocca un giorno per vedere il totale',
    less: 'Meno',
    more: 'Più',
  },

  achievements: {
    title: 'Traguardi',
    meta: (unlocked, total) => `${unlocked} di ${total}`,
    locked: '(bloccato)',
    sections: {
      milestones: 'Tappe',
      streaks: 'Serie',
      consistency: 'Costanza',
      social: 'Social',
    },
    reps: {
      title: (total) => `${total} rip.`,
      description: (total) => `Registra ${total} in totale`,
      progress: (sofar) => `${sofar} finora`,
    },
    time: {
      title: (hours) => (hours === 1 ? '1 ora' : `${hours} ore`),
      description: (hours) =>
        `Registra ${hours} h di esercizi a tempo, come lo stretching`,
      progress: (minutes, hours) =>
        minutes < 60 ? `${minutes} min finora` : `${hours} h finora`,
    },
    streak: {
      title: (days) => `Serie di ${days} giorni`,
      description: (days) => `Registra per ${days} giorni di fila`,
      progress: (best) => `${best} al massimo`,
    },
    fullMonth: {
      title: 'Mese pieno',
      description: 'Registra ogni giorno di un mese',
    },
    earlyBird: {
      title: 'Mattiniero',
      description: '10 registrazioni prima delle 7',
      progress: (n) => `${n} di 10 prima delle 7`,
    },
    variety: {
      title: 'Varietà',
      description: 'Segui 5 esercizi',
      progress: (n) => `${n} di 5 esercizi`,
    },
    firstChallenge: {
      title: 'Prima sfida',
      description: 'Unisciti a una sfida',
    },
    challengeWon: { title: 'Sfida vinta', description: 'Arriva primo' },
    host: { title: 'Organizzatore', description: 'Crea una sfida' },
    firstLog: {
      title: 'Prima registrazione',
      description: 'Registra la tua prima serie',
    },
    bigDay: {
      title: (total) => `${total} in un giorno`,
      description: (total) => `Registra ${total} in un solo giorno`,
      progress: (best) => `${best} nel giorno migliore`,
    },
    bigSet: {
      title: (amount) => `Serie da ${amount}`,
      description: (amount) => `Registra ${amount} in una volta`,
      progress: (best) => `${best} nella serie più grande`,
    },
    comeback: {
      title: 'Ritorno',
      description: 'Ricomincia dopo un mese di pausa',
    },
    nightOwl: {
      title: 'Nottambulo',
      description: '10 registrazioni dopo le 22',
      progress: (n) => `${n} di 10 dopo le 22`,
    },
    weekends: {
      title: 'Guerriero del weekend',
      description: 'Registra in 10 giorni di weekend',
      progress: (n) => `${n} di 10 giorni di weekend`,
    },
    collector: {
      title: 'Collezionista',
      description: 'Segui 10 esercizi',
      progress: (n) => `${n} di 10 esercizi`,
    },
    activeDays: {
      title: (days) => `${days} giorni attivi`,
      description: (days) => `Registra in ${days} giorni diversi`,
      progress: (n, days) => `${n} di ${days} giorni`,
    },
    busyDay: {
      title: 'Giornata piena',
      description: '10 serie in un giorno',
      progress: (best) => `${best} serie al massimo`,
    },
    oneYear: {
      title: 'Un anno',
      description: 'Registra un anno dopo la tua prima voce',
    },
    challenges: {
      title: (n) => `${n} sfide`,
      description: (n) => `Unisciti a ${n} sfide`,
      progress: (sofar, n) => `${sofar} di ${n} sfide`,
    },
    hosted: {
      title: 'Organizzatore abituale',
      description: 'Crea 3 sfide',
      progress: (n) => `${n} di 3 create`,
    },
    wins: {
      title: 'Campione',
      description: 'Vinci 3 sfide',
      progress: (n) => `${n} di 3 vinte`,
    },
  },

  challenges: {
    title: 'Sfide',
    codeLabel: 'Codice sfida',
    codePlaceholder: 'Inserisci un codice, es. 7K2QXY',
    join: 'Unisciti',
    codeFormat: 'I codici hanno 6 lettere o cifre',
    notConfigured:
      'Le sfide richiedono il server Tally, non configurato in questa versione.',
    active: 'In corso',
    past: 'Passate',
    noneActive:
      'Nessuna sfida in corso. Creane una con Nuova o inserisci sopra il codice di un amico.',
    publicSection: 'Pubbliche',
    nonePublic:
      'Nessuna sfida pubblica al momento. Attiva Pubblica quando ne crei una per mostrarla qui.',
    won: 'Vinta',
    placing: (rank, members) => `${rank} di ${members}`,
    more: (n) => `altri ${n}`,
    progressToGoal: "Progresso verso l'obiettivo",
    reached: 'Obiettivo raggiunto',
    missed: 'Obiettivo mancato',
    team: 'Squadra',
    teamProgress: 'Progresso della squadra',
    today: (delta) => `+${delta} oggi`,
    youSuffix: '(tu)',
    goalType: { most_reps: 'Più rip.', first_to: 'Primo a', team: 'Insieme' },
    subtitle: {
      mostReps: 'Più rip.',
      firstTo: (goal) => `Primo a ${goal}`,
      team: (goal) => `Insieme a ${goal}`,
      ended: (date) => `terminata il ${date}`,
      starts: (date) => `inizia il ${date}`,
      people: (n) => `${n} ${n === 1 ? 'persona' : 'persone'}`,
      daysLeft: (n) => `${n === 1 ? 'manca 1 giorno' : `mancano ${n} giorni`}`,
    },
  },

  challengeDetail: {
    title: 'Sfida',
    backLabel: 'Torna alle sfide',
    notOnList: 'Questa sfida non è nella tua lista.',
    share: 'Condividi sfida',
    shareTitle: (name) => `Unisciti a ${name} su Tally`,
    shareText: (name, code) =>
      `Unisciti alla mia sfida «${name}» con il codice ${code}`,
    linkCopied: 'Link copiato',
    couldNotShare: 'Impossibile condividere',
    firstToWins: (goal) => `Vince chi arriva primo a ${goal}`,
    teamGoal: (goal) => `Insieme fino a ${goal}`,
    mostRepsWins: 'Vince chi fa più rip.',
    ended: 'Terminata',
    startsIn: 'Inizia tra',
    daysLeft: 'Giorni rimasti',
    yourUnit: (unit) => `Le tue ${unit}`,
    toGoal: "All'obiettivo",
    lead: 'Vantaggio',
    toFirst: 'Al 1º',
    leaderboard: 'Classifica',
    contributions: 'Contributi',
    teamPerDay: (n, unit) => `Ancora ${n} ${unit} al giorno`,
    teamReached: 'Obiettivo raggiunto insieme',
    host: 'Organizzatore',
    endNow: 'Termina la sfida ora',
    deleteChallenge: 'Elimina sfida',
    logExercise: (exercise) => `Registra ${exercise}`,
    endTitle: 'Terminare la sfida ora?',
    endMessage: (name) =>
      `«${name}» si chiude subito per tutti. I totali attuali diventano la classifica finale. Non si può annullare.`,
    ending: 'Chiusura…',
    endConfirm: 'Termina sfida',
    endedToast: 'Sfida terminata. La classifica finale è pronta.',
    couldNotEnd: 'Impossibile terminare',
    deleteTitle: 'Eliminare la sfida?',
    deleteMessage: (name, members) =>
      `«${name}» e la sua classifica vengono rimosse per ${members === 1 ? "l'unico membro" : `tutti i ${members} membri`}. Ognuno conserva le rip. registrate. Non si può annullare.`,
    deleting: 'Eliminazione…',
    deletedToast: 'Sfida eliminata',
    couldNotDelete: 'Impossibile eliminare',
    editChallenge: 'Modifica sfida',
    leaveChallenge: 'Lascia la sfida',
    leaveTitle: 'Lasciare la sfida?',
    leaveMessage: (name, code) =>
      `Esci dalla classifica di «${name}». Le tue rip. registrate restano tue. Per tornare, unisciti di nuovo con il codice ${code}.`,
    leaving: 'Uscita…',
    leftToast: 'Hai lasciato la sfida',
    couldNotLeave: 'Impossibile uscire',
    inviteCode: 'Codice invito',
    copy: 'Copia',
    shareLink: 'Condividi link',
    codeCopied: 'Codice copiato',
    couldNotCopy: 'Impossibile copiare',
  },

  memberStats: {
    title: 'Membro',
    backLabel: 'Torna alla sfida',
    notInChallenge: 'Questa persona non è più nella sfida.',
    total: (unit) => `Totale ${unit}`,
    finalStreak: 'Serie finale',
    activeDays: 'Giorni attivi',
    ofDays: (n) => `su ${n}`,
    startsOn: (date) =>
      `La sfida inizia il ${date}. Le statistiche compariranno da allora.`,
  },

  newChallenge: {
    title: 'Nuova sfida',
    exercise: 'Esercizio',
    createExercise: (name) => `+ Crea ${name}`,
    name: 'Nome',
    namePlaceholder: 'es. Piegamenti di ottobre',
    defaultTitle: (month, exercise) => `${exercise} di ${month}`,
    goal: 'Obiettivo',
    goalType: 'Tipo di obiettivo',
    target: (unit) => `Traguardo (${unit})`,
    targetPlaceholder: 'es. 1000',
    teamTarget: (unit) => `Obiettivo comune (${unit})`,
    teamHint: 'Tutto ciò che registrano i membri conta per un unico totale.',
    duration: 'Durata',
    durations: {
      '3d': '3 giorni',
      '1w': '1 settimana',
      '1m': '1 mese',
      custom: 'Personalizzata',
    },
    starts: 'Inizio',
    ends: 'Fine',
    customHint: "Dall'inizio del primo giorno alla fine dell'ultimo.",
    customInvalid:
      "Scegli una data di fine da oggi in poi, successiva all'inizio.",
    yourName: 'Il tuo nome in classifica',
    namePlaceholderPerson: 'es. Tim',
    creating: 'Creazione…',
    create: 'Crea sfida',
    createdToast: 'Sfida creata. Condividi il codice!',
    couldNotCreate: 'Impossibile creare',
    public: 'Pubblica',
    publicHint: 'Compare in Sfide: chiunque può trovarla e partecipare.',
    keepChallengesHint:
      "Aggiungi un'email in Account per conservare le sfide se cambi telefono",
  },

  editChallenge: {
    title: 'Modifica sfida',
    backLabel: 'Torna alla sfida',
    appliesToEveryone: 'Le modifiche valgono per tutti',
    save: 'Salva modifiche',
    saving: 'Salvataggio…',
    savedToast: 'Sfida aggiornata',
    couldNotSave: 'Impossibile salvare',
    notEditable:
      "Solo l'organizzatore può modificare una sfida, e solo prima che finisca.",
  },

  join: {
    lookingUp: (code) => `Cerco ${code}…`,
    notFound: 'Nessuna sfida trovata',
    noMatch: (code) =>
      `Nulla corrisponde al codice ${code}. Verificalo con chi te l'ha mandato.`,
    backToChallenges: 'Torna alle sfide',
    haveOnHomeScreen: 'Hai Tally nella schermata Home?',
    openedInBrowser: (code) =>
      `Questo link si è aperto nel browser. Apri l'app, vai in Sfide e inserisci lì il codice ${code}.`,
    copyCode: 'Copia codice',
    updateName: 'Aggiorna il tuo nome',
    joinTitle: 'Unisciti alla sfida',
    everySetCounts: (exercise) =>
      `Ogni serie di ${exercise} registrata su questo telefono conta.`,
    nameLabel: 'Nome in classifica',
    joining: 'Iscrizione…',
    joinButton: 'Unisciti alla sfida',
    youreIn: (name) => `Ci sei: ${name}`,
    couldNotJoin: 'Impossibile unirsi',
    switchingPhones: 'Cambierai telefono più avanti?',
    signInToKeep:
      'Accedi per conservare il tuo posto e sincronizzare le tue rip.',
    signIn: 'Accedi',
  },

  account: {
    title: 'Account',
    appearance: 'Aspetto',
    theme: 'Tema',
    themes: { system: 'Sistema', light: 'Chiaro', dark: 'Scuro' },
    language: 'Lingua',
    languageSystem: 'Sistema',
    languageSystemDetail: (name) => `Sistema (${name})`,
    exercises: 'Esercizi',
    addExercise: 'Aggiungi esercizio',
    archived: 'Archiviati',
    restore: 'Ripristina',
    data: 'Dati',
    exportJson: 'Esporta JSON',
    entries: (n) => `${n} voci`,
    import: 'Importa',
    imported: (n) => `${n} voci importate`,
    importFailed: 'Importazione non riuscita',
    deleteAll: 'Elimina tutti i dati',
    deleteAllTitle: 'Eliminare tutti i dati?',
    deleteAllMessage:
      'Tutti gli esercizi e le voci su questo dispositivo verranno rimossi. Non si può annullare. Esporta prima se vuoi una copia.',
    deleteEverything: 'Elimina tutto',
    allDeleted: 'Tutti i dati eliminati',
    deleteAccount: 'Elimina account',
    deletingAccount: 'Eliminazione account…',
    deleteAccountTitle: "Eliminare l'account?",
    deleteAccountMessage: (email) =>
      `Il tuo account (${email}) e tutto ciò che contiene vengono eliminati per sempre: le tue serie, la tua foto, il tuo posto nelle sfide e le sfide che organizzi, per tutti i partecipanti. Anche questo telefono viene svuotato. Non si può annullare. Esporta prima se vuoi una copia.`,
    accountDeleted: 'Account eliminato',
    accountNotDeleted: 'Account non eliminato',
    lastError: 'Ultimo errore',
    clear: 'Cancella',
    about: 'Informazioni',
    requestFeature: 'Suggerisci una funzione',
    featureDescription:
      'Cosa renderebbe Tally migliore per te? La tua idea arriva direttamente allo sviluppatore.',
    featureIdea: 'La tua idea',
    featurePlaceholder: 'Ad esempio: un timer di recupero tra le serie',
    featureEmail: 'Email per una risposta (facoltativa)',
    featureSend: 'Invia',
    featureSent: 'Grazie! La tua idea è in arrivo.',
    featureFailed: 'Invio non riuscito. Controlla la connessione e riprova.',
  },

  sync: {
    syncing: 'Sincronizzazione…',
    failed: (error) => `Sincronizzazione fallita: ${error}`,
    lastSynced: (time) => `Ultima sincronizzazione ${time}`,
    waitingFirst: 'In attesa della prima sincronizzazione',
    syncNow: 'Sincronizza ora',
    signOut: 'Esci',
    signedOut: 'Disconnesso',
    signOutTitle: 'Uscire?',
    signOutMessage:
      'Le tue serie restano nel tuo account e spariscono da questo telefono. Accedi di nuovo per riaverle.',
    signOutUnsynced:
      'Le tue ultime serie non sono ancora salvate. Controlla la connessione e riprova.',
    localOnly: 'Solo locale',
    localOnlyBody:
      'I tuoi dati sono su questo dispositivo. Accedi per salvarli e sincronizzarli tra telefoni.',
    notConfiguredBody:
      'I tuoi dati sono su questo dispositivo. La sincronizzazione non è configurata in questa versione.',
    signInWithEmail: 'Accedi con email',
    yourName: 'Il tuo nome',
    addYourName: 'Aggiungi il tuo nome',
    nameOnLeaderboards: 'Nome in classifica',
    shownOnLeaderboards: 'Mostrato nelle classifiche delle sfide',
    shownToOthers: 'Mostrato agli altri nelle classifiche delle sfide.',
    name: 'Nome',
    nameLength: (max) => `Da 1 a ${max} caratteri`,
    signIn: 'Accedi',
    signInDescription:
      "Ti inviamo un codice monouso via email. Nessuna password; l'account viene creato al primo accesso.",
    sendCode: 'Invia codice',
    sending: 'Invio…',
    email: 'Email',
    emailInvalid: 'Inserisci un indirizzo email valido',
    enterCode: 'Inserisci il codice',
    codeSent: (email) =>
      `Abbiamo inviato un codice a ${email}. Inseriscilo qui.`,
    code: 'Codice',
    signingIn: 'Accesso…',
    wholeCode: "Inserisci il codice completo dell'email",
    codeWrong: 'Codice errato o scaduto. Richiedine uno nuovo.',
    signedInAs: (email) => `Accesso effettuato come ${email}`,
    photo: 'Foto profilo',
    addPhoto: 'Aggiungi foto',
    changePhoto: 'Cambia foto',
    choosePhoto: 'Scegli foto',
    removePhoto: 'Rimuovi foto',
    photoShownTo:
      'Appare accanto al tuo nome nelle classifiche. Tutti nelle tue sfide possono vederla, anche in quelle pubbliche.',
    photoSaved: 'Foto salvata',
    photoRemoved: 'Foto rimossa',
    photoUnreadable: "Impossibile aprire l'immagine. Provane un'altra.",
    photoNeedsSignIn: "Accedi con l'email per aggiungere una foto.",
    photoNotSaved: 'Foto non salvata',
    saving: 'Salvataggio…',
  },

  reminders: {
    title: 'Notifiche',
    daily: 'Promemoria giornaliero',
    time: 'Ora',
    installFirst: 'Prima installa Tally',
    unsupported: 'Non supportato qui',
    denied: 'Bloccato nelle impostazioni',
    notAllowed: 'Consenti le notifiche per ricevere un promemoria',
    enabled: (time) => `Promemoria alle ${time}`,
    disabled: 'Promemoria disattivato',
    pushTitle: "È l'ora di una serie",
    pushBody: 'Oggi non hai ancora registrato nulla. Basta una serie veloce.',
    overtaken: 'Quando qualcuno ti supera',
    overtakenOn: 'Ti avviseremo quando qualcuno ti supera',
    overtakenOff: 'Avvisi delle sfide disattivati',
    passedBody: (name, place) =>
      `${name} ti ha appena superato. Ora sei ${place}.`,
    passedBodyAnonymous: (place) =>
      `Qualcuno ti ha appena superato. Ora sei ${place}.`,
  },

  install: {
    title: 'Aggiungi Tally alla schermata Home',
    iosBefore: 'Tocca',
    iosAfter:
      'Condividi, poi «Aggiungi alla schermata Home». Si apre a schermo intero e funziona offline.',
    prompt: "Si apre a schermo intero come un'app e funziona offline.",
    install: 'Installa',
    gotIt: 'Ok',
  },

  changelog: {
    title: 'Novità',
    whatsNew: 'Novità',
    version: (v: string) => `Versione ${v}`,
    /** Tag on the release this build is. */
    current: 'Attuale',
    /** Log-screen notice after an update. */
    updated: (v: string) => `Tally è passato alla ${v}`,
    /** Per version, newest first; one sentence per change, as the user sees it. */
    notes: {
      '1.6.1': [
        'Tocca qualcuno nella classifica di una sfida per vedere la sua foto in grande, sopra le sue statistiche.',
        'Le foto profilo che carichi da ora in poi sono molto più nitide.',
      ],
      '1.6.0': [
        'Foto profilo: aggiungine una in Account. Appare accanto al tuo nome nelle classifiche delle sfide.',
        'Elimina il tuo account in Account → Dati. Le tue serie, la tua foto e le tue sfide se ne vanno con esso.',
        'Suggerisci una funzione in Account → Informazioni. La tua idea arriva direttamente allo sviluppatore.',
      ],
      '1.5.0': [
        '31 badge dei traguardi: 19 nuovi in tutte e quattro le sezioni.',
        'Una notifica quando qualcuno ti supera in una sfida. Si attiva in Account → Notifiche.',
        'Il grafico delle statistiche segue il calendario: settimane da lunedì a domenica, mesi dal 1°, anni da gennaio.',
        'Numeri di versione e questa pagina delle novità. Dopo un aggiornamento, la schermata Registro la segnala una volta.',
      ],
      '1.4.0': [
        'Sfide pubbliche: un host può rendere una sfida visibile a tutti, e la scheda Sfide mostra quelle aperte a cui unirsi.',
        'Obiettivi di squadra: una sfida può fissare un totale condiviso da raggiungere insieme.',
        'I caricamenti in background che falliscono riprovano in silenzio invece di mostrare un errore.',
      ],
      '1.3.0': [
        'Tocca un membro nella classifica di una sfida per vedere le sue statistiche, giorno per giorno.',
      ],
      '1.2.0': [
        'Le statistiche risalgono tutta la tua cronologia, con barre uniformi.',
        'L’«oggi» di una sfida inizia a mezzanotte, ora locale, come nelle statistiche.',
      ],
      '1.1.1': ['Accedere di nuovo non raddoppia più le voci.'],
      '1.1.0': [
        'Sei lingue in più: tedesco, francese, spagnolo, italiano, olandese e portoghese. L’app segue il telefono; Account → Lingua la cambia.',
        'Un promemoria quotidiano per registrare le ripetizioni (Account → Notifiche).',
        'Più sensazione di app nativa: transizioni tra schermate, vibrazione, trascina per aggiornare nelle sfide.',
        'I membri possono lasciare una sfida; gli host possono modificarla.',
        'Gli esercizi inclusi seguono la lingua dell’app.',
        'Una pressione lunga sul tastierino conta comunque, e la pagina non rimbalza più.',
      ],
      '1.0.0': [
        'Registra una serie con un tocco e un numero. Funziona offline.',
        'Statistiche: heatmap, serie e grafico a barre.',
        'Traguardi.',
        'Accedi con un codice via e-mail per sincronizzare tra telefoni.',
        'Sfide con gli amici: codici di invito, classifiche, date personalizzate.',
        'Tema chiaro e scuro, installazione nella schermata Home, esportazione e importazione.',
      ],
    },
  },

  offline:
    'Offline · puoi continuare a registrare, la sincronizzazione riprende al ritorno della rete',

  errorBoundary: {
    title: 'Qualcosa è andato storto',
    body: 'I tuoi dati sono ancora su questo telefono. Di solito basta ricaricare.',
    reload: 'Ricarica',
  },

  errors: {
    needServer: 'Le sfide richiedono il server Tally',
    couldNotSignIn: 'Impossibile accedere',
    otherAccountData:
      'Questo telefono contiene serie di un altro account. Accedi con quella email o elimina tutti i dati in Account.',
    captchaFailed: 'Impossibile confermare che sei una persona. Riprova.',
    localDataNotReady: 'I dati locali non erano pronti in tempo. Riprova.',
    couldNotCreateChallenge: 'Impossibile creare la sfida',
    codeCollision: 'Impossibile creare la sfida: collisione di codice',
    couldNotLookUp: 'Impossibile trovare la sfida',
    couldNotJoin: 'Impossibile unirsi',
    couldNotEnd: 'Impossibile terminare la sfida',
    couldNotDelete: 'Impossibile eliminare la sfida',
    couldNotLeave: 'Impossibile lasciare la sfida',
    couldNotUpdate: 'Impossibile aggiornare la sfida',
    couldNotLoadChallenges: 'Impossibile caricare le sfide',
    couldNotLoadPublicChallenges: 'Impossibile caricare le sfide pubbliche',
    couldNotLoadLeaderboard: 'Impossibile caricare la classifica',
    couldNotLoadMemberStats: 'Impossibile caricare le statistiche',
    syncNotConfigured:
      'La sincronizzazione non è configurata in questa versione',
    notExportFile: 'Non è un file di esportazione Tally',
  },
}
