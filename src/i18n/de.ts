import type { Messages } from './en.ts'

export const de: Messages = {
  locale: 'de',
  name: 'Deutsch',

  ordinal: (n) => `${n}.`,

  common: {
    cancel: 'Abbrechen',
    save: 'Speichern',
    notNow: 'Später',
    back: 'Zurück',
    dismiss: 'Schließen',
    delete: 'Löschen',
    edit: 'Bearbeiten',
    loading: 'Lädt…',
    refreshing: 'Wird aktualisiert…',
    somethingWentWrong: 'Etwas ist schiefgelaufen',
    you: 'Du',
    newButton: 'Neu',
  },

  tabs: {
    log: 'Loggen',
    stats: 'Statistik',
    challenges: 'Challenges',
    achievements: 'Erfolge',
    account: 'Konto',
  },

  units: {
    reps: 'Wdh.',
    sec: 'Sek.',
    min: 'Min.',
    m: 'm',
    km: 'km',
    kg: 'kg',
  },

  defaultExercises: {
    pushups: 'Liegestütze',
    squats: 'Kniebeugen',
    pullups: 'Klimmzüge',
    plank: 'Plank',
  },

  guide: {
    steps: 'Schritte',
    counts: 'Was zählt',
    tips: 'Tipps zur Ausführung',
    easier: 'Zu schwer?',
    done: 'Alles klar',
    exercises: {
      pushups: {
        title: 'So gehen Liegestütze',
        summary:
          'Brust, Schultern und Trizeps, dein Rumpf hält dich dabei gerade.',
        steps: [
          'Setz die Hände etwas weiter als schulterbreit auf den Boden.',
          'Geh mit den Füßen nach hinten, bis dein Körper eine gerade Linie von Kopf bis Ferse bildet.',
          'Beug die Ellbogen und senk die Brust, bis sie eine Faust über dem Boden ist. Die Ellbogen zeigen schräg nach hinten (etwa 45°), nicht zur Seite.',
          'Drück dich vom Boden weg, bis die Arme wieder gestreckt sind.',
        ],
        counts:
          'Eine Wiederholung: Brust runter bis eine Faust über dem Boden, dann Arme wieder gestreckt.',
        tips: [
          'Spann Bauch und Po an, damit die Hüfte weder durchhängt noch nach oben geht.',
          'Schau auf den Boden kurz vor deinen Händen, so bleibt der Nacken gerade.',
          'Beim Senken einatmen, beim Hochdrücken ausatmen.',
        ],
        easier:
          'Knie auf den Boden, oder die Hände auf eine Bank oder an die Wand.',
      },
      squats: {
        title: 'So gehen Kniebeugen',
        summary: 'Oberschenkel und Po, Rücken und Rumpf halten dich aufrecht.',
        steps: [
          'Stell dich schulterbreit hin, die Fußspitzen leicht nach außen.',
          'Schieb die Hüfte nach hinten und beug die Knie, als würdest du dich auf einen Stuhl hinter dir setzen.',
          'Geh runter, bis die Oberschenkel waagerecht sind, Brust raus, Fersen am Boden.',
          'Drück dich über den ganzen Fuß wieder in den Stand.',
        ],
        counts:
          'Eine Wiederholung: Oberschenkel mindestens waagerecht, dann aufrecht stehen.',
        tips: [
          'Die Knie zeigen in dieselbe Richtung wie die Zehen und knicken nicht nach innen.',
          'Das Gewicht bleibt über der Fußmitte, damit die Fersen unten bleiben.',
          'Streck die Arme nach vorn, wenn es dir beim Gleichgewicht hilft.',
        ],
        easier: 'Setz dich auf einen Stuhl oder eine Bank und steh wieder auf.',
      },
      pullups: {
        title: 'So gehen Klimmzüge',
        summary:
          'Rücken, Schultern und Arme: Du ziehst dein ganzes Körpergewicht.',
        steps: [
          'Greif die Stange im Obergriff, die Hände etwas weiter als schulterbreit.',
          'Häng mit gestreckten Armen und zieh die Schultern nach unten, weg von den Ohren.',
          'Zieh die Ellbogen Richtung Rippen, bis das Kinn über der Stange ist.',
          'Lass dich langsam ab, bis die Arme wieder gestreckt sind.',
        ],
        counts:
          'Eine Wiederholung: von gestreckten Armen bis das Kinn über der Stange ist.',
        tips: [
          'Nicht schwingen oder strampeln: Beine ruhig, Bauch fest.',
          'Zieh die Brust zur Stange, nicht das Kinn.',
          'Langsames Ablassen baut auch Kraft auf, also nicht einfach fallen lassen.',
        ],
        easier:
          'Häng ein Widerstandsband über die Stange, das dich trägt, oder spring hoch und lass dich langsam ab.',
      },
      plank: {
        title: 'So geht der Plank',
        summary:
          'Der ganze Rumpf, ruhig gehalten: Bauch, Rücken, Schultern und Po.',
        steps: [
          'Leg die Unterarme auf den Boden, die Ellbogen genau unter den Schultern.',
          'Geh mit den Füßen nach hinten, die Zehen auf dem Boden.',
          'Heb den Körper zu einer geraden Linie von Kopf bis Ferse.',
          'Halten: Bauch und Po anspannen und weiteratmen.',
        ],
        counts:
          'Die Zeit zählt, solange dein Körper eine gerade Linie bildet. Hör auf, wenn die Hüfte durchhängt.',
        tips: [
          'Die Hüfte bleibt auf einer Linie: nicht durchhängen, nicht nach oben schieben.',
          'Drück die Unterarme in den Boden, damit der obere Rücken nicht einsinkt.',
          'Schau zwischen deine Hände, so bleibt der Nacken lang.',
        ],
        easier: 'Leg die Knie ab und halt die Linie von Kopf bis Knie gerade.',
      },
    },
  },

  log: {
    title: 'Loggen',
    addExerciseHint: 'Füge eine Übung hinzu, um loszulegen.',
    today: 'Heute',
    logButton: 'Loggen',
    undo: 'Rückgängig',
    logged: (amount, unit) => `${amount} ${unit} geloggt`,
    amountLabel: (name, unit) => (unit ? `${unit} ${name}` : name),
    achievementUnlocked: (title) => `Erfolg freigeschaltet: ${title}`,
    tapAgainToEdit: 'Nochmal tippen zum Bearbeiten',
    addExercise: 'Übung hinzufügen',
    keypadDelete: 'Löschen',
  },

  exerciseSheet: {
    newTitle: 'Neue Übung',
    editTitle: 'Übung bearbeiten',
    name: 'Name',
    namePlaceholder: 'z. B. Burpees',
    unit: 'Einheit',
    archive: 'Archivieren',
    archived: (name) => `${name} archiviert`,
  },

  entries: {
    delete: (amount, unit, time) => `${amount} ${unit} um ${time} löschen`,
    undo: (amount, unit, time) =>
      `Löschen von ${amount} ${unit} um ${time} rückgängig machen`,
    deleted: (amount, unit) => `${amount} ${unit} gelöscht`,
    couldNotDelete: 'Löschen fehlgeschlagen. Bitte erneut versuchen.',
    couldNotUndo: 'Rückgängig machen fehlgeschlagen. Bitte erneut versuchen.',
    restored: (amount, unit) => `${amount} ${unit} wiederhergestellt`,
    empty: 'An diesem Tag nichts geloggt.',
    show: 'Einträge anzeigen',
  },

  stats: {
    title: 'Statistik',
    since: (month) => `Seit ${month}`,
    exercise: 'Übung',
    all: 'Alle',
    total: 'gesamt',
    today: 'Heute',
    yesterday: 'Gestern',
    currentStreak: 'Aktuelle Streak',
    longest: 'Längste',
    days: 'Tage',
    thisWeek: 'Diese Woche',
    allTime: 'Insgesamt',
    bestDay: 'Bester Tag',
    dailyAvg: 'Ø pro Tag',
    perDay: 'Pro Tag',
    perMonth: 'Pro Monat',
    range: 'Zeitraum',
    rangeWeek: 'Woche',
    rangeMonth: 'Monat',
    rangeYear: 'Jahr',
    earlier: 'Früher',
    later: 'Später',
    perDayChart: (unit, period) => `${unit} pro Tag, ${period}`,
    perMonthChart: (unit, period) => `${unit} pro Monat, ${period}`,
    cellLabel: (date, total, unit) => `${date}: ${total} ${unit}`,
    heatmapHint: 'Tippe auf einen Tag für die Summe',
    less: 'Weniger',
    more: 'Mehr',
  },

  achievements: {
    title: 'Erfolge',
    meta: (unlocked, total) => `${unlocked} von ${total}`,
    locked: '(gesperrt)',
    sections: {
      milestones: 'Meilensteine',
      streaks: 'Streaks',
      consistency: 'Beständigkeit',
      social: 'Gemeinsam',
    },
    reps: {
      title: (total) => `${total} Wdh.`,
      description: (total) => `Insgesamt ${total} loggen`,
      progress: (sofar) => `${sofar} bisher`,
    },
    time: {
      title: (hours) => (hours === 1 ? '1 Stunde' : `${hours} Stunden`),
      description: (hours) =>
        `${hours} Std. Übungen in Sekunden oder Minuten loggen`,
      progress: (minutes, hours) =>
        minutes < 60 ? `${minutes} Min. bisher` : `${hours} Std. bisher`,
    },
    streak: {
      title: (days) => `${days}-Tage-Streak`,
      description: (days) => `${days} Tage in Folge loggen`,
      progress: (best) => `${best} bisher am besten`,
    },
    fullMonth: {
      title: 'Voller Monat',
      description: 'An jedem Tag eines Monats loggen',
    },
    earlyBird: {
      title: 'Frühaufsteher',
      description: '10 Einträge vor 7 Uhr',
      progress: (n) => `${n} von 10 vor 7 Uhr`,
    },
    variety: {
      title: 'Vielfalt',
      description: '5 Übungen erfassen',
      progress: (n) => `${n} von 5 Übungen`,
    },
    firstChallenge: {
      title: 'Erste Challenge',
      description: 'Einer Challenge beitreten',
    },
    challengeWon: {
      title: 'Challenge gewonnen',
      description: 'Als Erster ins Ziel',
    },
    host: { title: 'Gastgeber', description: 'Eine Challenge starten' },
    firstLog: {
      title: 'Erster Eintrag',
      description: 'Deinen ersten Satz loggen',
    },
    bigDay: {
      title: (total) => `${total} an einem Tag`,
      description: (total) => `${total} an einem einzigen Tag loggen`,
      progress: (best) => `${best} bester Tag bisher`,
    },
    bigSet: {
      title: (amount) => `Satz von ${amount}`,
      description: (amount) => `${amount} auf einmal loggen`,
      progress: (best) => `${best} größter Satz bisher`,
    },
    comeback: {
      title: 'Comeback',
      description: 'Nach einem Monat Pause wieder loggen',
    },
    nightOwl: {
      title: 'Nachteule',
      description: '10 Einträge nach 22 Uhr',
      progress: (n) => `${n} von 10 nach 22 Uhr`,
    },
    weekends: {
      title: 'Wochenendkämpfer',
      description: 'An 10 Wochenendtagen loggen',
      progress: (n) => `${n} von 10 Wochenendtagen`,
    },
    collector: {
      title: 'Sammler',
      description: '10 Übungen erfassen',
      progress: (n) => `${n} von 10 Übungen`,
    },
    activeDays: {
      title: (days) => `${days} aktive Tage`,
      description: (days) => `An ${days} verschiedenen Tagen loggen`,
      progress: (n, days) => `${n} von ${days} Tagen`,
    },
    busyDay: {
      title: 'Voller Tag',
      description: '10 Sätze an einem Tag',
      progress: (best) => `${best} Sätze bisher am besten`,
    },
    oneYear: {
      title: 'Ein Jahr',
      description: 'Ein Jahr nach deinem ersten Eintrag loggen',
    },
    challenges: {
      title: (n) => `${n} Challenges`,
      description: (n) => `${n} Challenges beitreten`,
      progress: (sofar, n) => `${sofar} von ${n} beigetreten`,
    },
    hosted: {
      title: 'Stammgastgeber',
      description: '3 Challenges starten',
      progress: (n) => `${n} von 3 gestartet`,
    },
    wins: {
      title: 'Champion',
      description: '3 Challenges gewinnen',
      progress: (n) => `${n} von 3 gewonnen`,
    },
  },

  challenges: {
    title: 'Challenges',
    codeLabel: 'Challenge-Code',
    codePlaceholder: 'Code eingeben, z. B. 7K2QXY',
    join: 'Beitreten',
    codeFormat: 'Codes haben 6 Buchstaben oder Ziffern',
    notConfigured:
      'Challenges brauchen den Tally-Server, der in diesem Build nicht eingerichtet ist.',
    active: 'Aktiv',
    past: 'Vergangen',
    noneActive:
      'Keine aktiven Challenges. Starte eine mit „Neu“ oder gib oben den Code eines Freundes ein.',
    publicSection: 'Öffentlich',
    nonePublic:
      'Gerade keine öffentlichen Challenges. Schalte beim Erstellen „Öffentlich“ ein, um deine hier zu zeigen.',
    won: 'Gewonnen',
    placing: (rank, members) => `${rank} von ${members}`,
    more: (n) => `${n} weitere`,
    progressToGoal: 'Fortschritt zum Ziel',
    reached: 'Ziel erreicht',
    missed: 'Ziel verpasst',
    team: 'Team',
    teamProgress: 'Fortschritt des Teams',
    today: (delta) => `+${delta} heute`,
    youSuffix: '(du)',
    goalType: {
      most_reps: 'Meiste Wdh.',
      first_to: 'Wer zuerst',
      team: 'Gemeinsam',
    },
    subtitle: {
      mostReps: 'Meiste Wdh.',
      firstTo: (goal) => `Zuerst bei ${goal}`,
      team: (goal) => `Gemeinsam auf ${goal}`,
      ended: (date) => `beendet am ${date}`,
      starts: (date) => `startet am ${date}`,
      people: (n) => `${n} ${n === 1 ? 'Person' : 'Personen'}`,
      daysLeft: (n) => `noch ${n} ${n === 1 ? 'Tag' : 'Tage'}`,
    },
  },

  challengeDetail: {
    title: 'Challenge',
    backLabel: 'Zurück zu Challenges',
    notOnList: 'Diese Challenge steht nicht auf deiner Liste.',
    share: 'Challenge teilen',
    shareTitle: (name) => `Mach mit bei ${name} auf Tally`,
    shareText: (name, code) =>
      `Mach mit bei meiner Challenge „${name}“ mit dem Code ${code}`,
    linkCopied: 'Link kopiert',
    couldNotShare: 'Teilen nicht möglich',
    firstToWins: (goal) => `Wer zuerst ${goal} erreicht, gewinnt`,
    teamGoal: (goal) => `Gemeinsam auf ${goal}`,
    mostRepsWins: 'Die meisten Wdh. gewinnen',
    ended: 'Beendet',
    startsIn: 'Startet in',
    daysLeft: 'Tage übrig',
    yourUnit: (unit) => `Deine ${unit}`,
    toGoal: 'Bis zum Ziel',
    lead: 'Vorsprung',
    toFirst: 'Bis Platz 1',
    leaderboard: 'Rangliste',
    contributions: 'Beiträge',
    teamPerDay: (n, unit) => `Noch ${n} ${unit} pro Tag nötig`,
    teamReached: 'Gemeinsam geschafft',
    host: 'Gastgeber',
    endNow: 'Challenge jetzt beenden',
    deleteChallenge: 'Challenge löschen',
    logExercise: (exercise) => `${exercise} loggen`,
    endTitle: 'Challenge jetzt beenden?',
    endMessage: (name) =>
      `„${name}“ wird sofort für alle geschlossen. Die bisherigen Summen werden zum Endstand. Das lässt sich nicht rückgängig machen.`,
    ending: 'Wird beendet…',
    endConfirm: 'Challenge beenden',
    endedToast: 'Challenge beendet. Der Endstand steht.',
    couldNotEnd: 'Beenden nicht möglich',
    deleteTitle: 'Challenge löschen?',
    deleteMessage: (name, members) =>
      `„${name}“ und die Rangliste werden für ${members === 1 ? 'das einzige Mitglied' : `alle ${members} Mitglieder`} entfernt. Geloggte Wdh. bleiben bei allen erhalten. Das lässt sich nicht rückgängig machen.`,
    deleting: 'Wird gelöscht…',
    deletedToast: 'Challenge gelöscht',
    couldNotDelete: 'Löschen nicht möglich',
    editChallenge: 'Challenge bearbeiten',
    leaveChallenge: 'Challenge verlassen',
    leaveTitle: 'Challenge verlassen?',
    leaveMessage: (name, code) =>
      `Du verschwindest aus der Rangliste von „${name}“. Deine geloggten Wdh. bleiben dir. Zurück kommst du mit dem Code ${code}.`,
    leaving: 'Wird verlassen…',
    leftToast: 'Du hast die Challenge verlassen',
    couldNotLeave: 'Verlassen nicht möglich',
    inviteCode: 'Einladungscode',
    copy: 'Kopieren',
    shareLink: 'Link teilen',
    codeCopied: 'Code kopiert',
    couldNotCopy: 'Kopieren nicht möglich',
  },

  memberStats: {
    title: 'Mitglied',
    backLabel: 'Zurück zur Challenge',
    notInChallenge: 'Diese Person ist nicht mehr in der Challenge.',
    total: (unit) => `${unit} gesamt`,
    finalStreak: 'Streak am Ende',
    activeDays: 'Aktive Tage',
    ofDays: (n) => `von ${n}`,
    startsOn: (date) =>
      `Die Challenge startet am ${date}. Ab dann siehst du hier die Statistik.`,
  },

  newChallenge: {
    title: 'Neue Challenge',
    exercise: 'Übung',
    createExercise: (name) => `+ ${name} anlegen`,
    name: 'Name',
    namePlaceholder: 'z. B. Oktober-Liegestütze',
    defaultTitle: (month, exercise) => `${exercise} im ${month}`,
    goal: 'Ziel',
    goalType: 'Zielart',
    target: (unit) => `Zielwert (${unit})`,
    targetPlaceholder: 'z. B. 1000',
    teamTarget: (unit) => `Gemeinsames Ziel (${unit})`,
    teamHint: 'Alles, was die Mitglieder loggen, zählt zusammen.',
    duration: 'Dauer',
    durations: {
      '3d': '3 Tage',
      '1w': '1 Woche',
      '1m': '1 Monat',
      custom: 'Eigene',
    },
    starts: 'Beginn',
    ends: 'Ende',
    customHint: 'Läuft vom Beginn des ersten Tages bis zum Ende des letzten.',
    customInvalid:
      'Wähle ein Enddatum, das heute oder später und nach dem Beginn liegt.',
    yourName: 'Dein Name auf der Rangliste',
    namePlaceholderPerson: 'z. B. Tim',
    creating: 'Wird erstellt…',
    create: 'Challenge erstellen',
    createdToast: 'Challenge erstellt. Teile den Code!',
    couldNotCreate: 'Erstellen nicht möglich',
    public: 'Öffentlich',
    publicHint:
      'Erscheint unter Challenges, sodass jeder sie finden und beitreten kann.',
    keepChallengesHint:
      'Hinterlege unter Konto eine E-Mail, damit deine Challenges beim Handywechsel erhalten bleiben',
  },

  editChallenge: {
    title: 'Challenge bearbeiten',
    backLabel: 'Zurück zur Challenge',
    appliesToEveryone: 'Änderungen gelten für alle',
    save: 'Änderungen speichern',
    saving: 'Wird gespeichert…',
    savedToast: 'Challenge aktualisiert',
    couldNotSave: 'Speichern nicht möglich',
    notEditable:
      'Nur der Gastgeber kann eine Challenge bearbeiten, und nur bevor sie endet.',
  },

  join: {
    lookingUp: (code) => `Suche ${code}…`,
    notFound: 'Keine Challenge gefunden',
    noMatch: (code) =>
      `Zum Code ${code} passt nichts. Frag nach, wer ihn geteilt hat.`,
    backToChallenges: 'Zurück zu Challenges',
    haveOnHomeScreen: 'Hast du Tally auf dem Homescreen?',
    openedInBrowser: (code) =>
      `Dieser Link hat sich im Browser geöffnet. Öffne die App, geh zu Challenges und gib dort den Code ${code} ein.`,
    copyCode: 'Code kopieren',
    updateName: 'Namen ändern',
    joinTitle: 'Challenge beitreten',
    everySetCounts: (exercise) =>
      `Jeder ${exercise}-Satz, den du auf diesem Handy loggst, zählt dafür.`,
    nameLabel: 'Name auf der Rangliste',
    joining: 'Trete bei…',
    joinButton: 'Challenge beitreten',
    youreIn: (name) => `Du bist dabei: ${name}`,
    couldNotJoin: 'Beitreten nicht möglich',
    switchingPhones: 'Wechselst du später das Handy?',
    signInToKeep:
      'Melde dich an, um deinen Platz zu behalten und deine Wdh. zu synchronisieren.',
    signIn: 'Anmelden',
  },

  account: {
    title: 'Konto',
    appearance: 'Darstellung',
    theme: 'Design',
    themes: { system: 'System', light: 'Hell', dark: 'Dunkel' },
    language: 'Sprache',
    languageSystem: 'System',
    languageSystemDetail: (name) => `System (${name})`,
    exercises: 'Übungen',
    addExercise: 'Übung hinzufügen',
    archived: 'Archiviert',
    restore: 'Wiederherstellen',
    data: 'Daten',
    exportJson: 'JSON exportieren',
    entries: (n) => `${n} Einträge`,
    import: 'Importieren',
    imported: (n) => `${n} Einträge importiert`,
    importFailed: 'Import fehlgeschlagen',
    deleteAll: 'Alle Daten löschen',
    deleteAllTitle: 'Alle Daten löschen?',
    deleteAllMessage:
      'Alle Übungen und Einträge auf diesem Gerät werden entfernt. Das lässt sich nicht rückgängig machen. Exportiere vorher, wenn du eine Kopie willst.',
    deleteEverything: 'Alles löschen',
    allDeleted: 'Alle Daten gelöscht',
    deleteAccount: 'Konto löschen',
    deletingAccount: 'Konto wird gelöscht…',
    deleteAccountTitle: 'Konto löschen?',
    deleteAccountMessage: (email) =>
      `Dein Konto (${email}) und alles darin wird endgültig gelöscht: deine Einträge, dein Foto, deine Plätze in Challenges und die Challenges, die du leitest, für alle darin. Auch dieses Handy wird geleert. Das lässt sich nicht rückgängig machen. Exportiere vorher, wenn du eine Kopie willst.`,
    accountDeleted: 'Konto gelöscht',
    accountNotDeleted: 'Konto nicht gelöscht',
    lastError: 'Letzter Fehler',
    clear: 'Löschen',
    about: 'Über',
    requestFeature: 'Funktion vorschlagen',
    featureDescription:
      'Was würde Tally für dich besser machen? Deine Idee geht direkt an den Entwickler.',
    featureIdea: 'Deine Idee',
    featurePlaceholder: 'Zum Beispiel: ein Pausentimer zwischen den Sätzen',
    featureEmail: 'E-Mail für eine Antwort (optional)',
    featureSend: 'Senden',
    featureSent: 'Danke! Deine Idee ist unterwegs.',
    featureFailed:
      'Senden fehlgeschlagen. Prüfe deine Verbindung und versuche es noch einmal.',
  },

  sync: {
    syncing: 'Synchronisiert…',
    failed: (error) => `Sync fehlgeschlagen: ${error}`,
    lastSynced: (time) => `Zuletzt synchronisiert ${time}`,
    waitingFirst: 'Warte auf ersten Sync',
    syncNow: 'Jetzt synchronisieren',
    signOut: 'Abmelden',
    signedOut: 'Abgemeldet',
    signOutTitle: 'Abmelden?',
    signOutMessage:
      'Deine Sätze bleiben in deinem Konto und verschwinden von diesem Handy. Melde dich wieder an, um sie zurückzubekommen.',
    signOutUnsynced:
      'Deine neuesten Sätze sind noch nicht gesichert. Prüf deine Verbindung und versuch es noch einmal.',
    localOnly: 'Nur lokal',
    localOnlyBody:
      'Deine Daten liegen auf diesem Gerät. Melde dich an, um sie zu sichern und zwischen Handys zu synchronisieren.',
    notConfiguredBody:
      'Deine Daten liegen auf diesem Gerät. Sync ist in diesem Build nicht eingerichtet.',
    signInWithEmail: 'Mit E-Mail anmelden',
    yourName: 'Dein Name',
    addYourName: 'Namen hinzufügen',
    nameOnLeaderboards: 'Name auf Ranglisten',
    shownOnLeaderboards: 'Wird auf Challenge-Ranglisten gezeigt',
    shownToOthers: 'Wird anderen auf Challenge-Ranglisten gezeigt.',
    name: 'Name',
    nameLength: (max) => `1 bis ${max} Zeichen`,
    signIn: 'Anmelden',
    signInDescription:
      'Wir schicken dir einen Einmalcode per E-Mail. Kein Passwort nötig; dein Konto wird beim ersten Mal angelegt.',
    sendCode: 'Code senden',
    sending: 'Wird gesendet…',
    email: 'E-Mail',
    emailInvalid: 'Gib eine gültige E-Mail-Adresse ein',
    enterCode: 'Code eingeben',
    codeSent: (email) =>
      `Wir haben einen Code an ${email} geschickt. Gib ihn hier ein.`,
    code: 'Code',
    signingIn: 'Anmeldung…',
    wholeCode: 'Gib den vollständigen Code aus der E-Mail ein',
    codeWrong: 'Der Code ist falsch oder abgelaufen. Fordere einen neuen an.',
    signedInAs: (email) => `Angemeldet als ${email}`,
    photo: 'Profilbild',
    addPhoto: 'Foto hinzufügen',
    changePhoto: 'Foto ändern',
    choosePhoto: 'Foto auswählen',
    removePhoto: 'Foto entfernen',
    photoShownTo:
      'Wird neben deinem Namen in Ranglisten gezeigt. Alle in deinen Challenges sehen es, auch in öffentlichen.',
    photoSaved: 'Foto gespeichert',
    photoRemoved: 'Foto entfernt',
    photoUnreadable:
      'Dieses Bild lässt sich nicht öffnen. Versuch ein anderes.',
    photoNeedsSignIn: 'Melde dich mit E-Mail an, um ein Foto hinzuzufügen.',
    photoNotSaved: 'Foto nicht gespeichert',
    saving: 'Wird gespeichert…',
  },

  reminders: {
    title: 'Mitteilungen',
    daily: 'Tägliche Erinnerung',
    time: 'Uhrzeit',
    installFirst: 'Erst Tally installieren',
    unsupported: 'Hier nicht unterstützt',
    denied: 'In den Systemeinstellungen blockiert',
    notAllowed: 'Erlaube Mitteilungen, um erinnert zu werden',
    enabled: (time) => `Erinnerung um ${time}`,
    disabled: 'Erinnerung aus',
    pushTitle: 'Zeit für einen Satz',
    pushBody: 'Heute noch nichts geloggt. Ein kurzer Satz zählt schon.',
    overtaken: 'Wenn dich jemand überholt',
    overtakenOn: 'Du erfährst, wenn dich jemand überholt',
    overtakenOff: 'Challenge-Mitteilungen aus',
    passedBody: (name, place) =>
      `${name} hat dich gerade überholt. Du bist jetzt ${place}.`,
    passedBodyAnonymous: (place) =>
      `Jemand hat dich gerade überholt. Du bist jetzt ${place}.`,
  },

  install: {
    title: 'Tally zum Homescreen hinzufügen',
    iosBefore: 'Tippe auf',
    iosAfter:
      'Teilen, dann „Zum Home-Bildschirm“. Öffnet im Vollbild und funktioniert offline.',
    prompt: 'Öffnet im Vollbild wie eine App und funktioniert offline.',
    install: 'Installieren',
    gotIt: 'Verstanden',
  },

  changelog: {
    title: 'Neu in Tally',
    whatsNew: 'Was ist neu',
    version: (v: string) => `Version ${v}`,
    /** Tag on the release this build is. */
    current: 'Aktuell',
    /** Log-screen notice after an update. */
    updated: (v: string) => `Tally ist jetzt Version ${v}`,
    /** Per version, newest first; one sentence per change, as the user sees it. */
    notes: {
      '1.7.0': [
        'Einträge löschen: Tippe auf „Heute“ im Bildschirm Loggen oder auf die Tagessumme unter Statistik.',
        'Plank und andere Übungen in Sekunden oder Minuten bekommen eigene Abzeichen für 1, 10 und 100 Stunden und zählen nicht mehr zu den Wiederholungs-Abzeichen.',
        'Neue Einheit: Meter (m).',
      ],
      '1.6.1': [
        'Tippe in einer Challenge-Rangliste auf jemanden, um sein Foto groß über seinen Statistiken zu sehen.',
        'Profilfotos, die du ab jetzt hochlädst, sind viel schärfer.',
      ],
      '1.6.0': [
        'Profilfotos: Füge eins unter Konto hinzu. Es erscheint neben deinem Namen in Challenge-Ranglisten.',
        'Lösche dein Konto unter Konto → Daten. Deine Sätze, dein Foto und deine Challenges gehen mit.',
        'Schlag unter Konto → Über eine Funktion vor. Deine Idee geht direkt an den Entwickler.',
      ],
      '1.5.0': [
        '31 Erfolgs-Abzeichen: 19 neue in allen vier Bereichen.',
        'Eine Push-Mitteilung, wenn dich jemand in einer Challenge überholt. Einschalten unter Konto → Mitteilungen.',
        'Die Statistik folgt dem Kalender: Wochen von Montag bis Sonntag, Monate ab dem 1., Jahre ab Januar.',
        'Versionsnummern und diese Seite. Nach einem Update weist der Loggen-Bildschirm einmal hierher.',
      ],
      '1.4.0': [
        'Öffentliche Challenges: Ein Host kann eine Challenge für alle sichtbar machen; der Challenges-Tab zeigt offene zum Mitmachen.',
        'Teamziele: Eine Challenge kann ein gemeinsames Ziel setzen, das alle zusammen erreichen.',
        'Fehlgeschlagene Ladevorgänge im Hintergrund werden still wiederholt, statt einen Fehler zu zeigen.',
      ],
      '1.3.0': [
        'Tippe in der Rangliste einer Challenge auf ein Mitglied, um seine Statistik dazu Tag für Tag zu sehen.',
      ],
      '1.2.0': [
        'Die Statistik reicht durch deinen ganzen Verlauf zurück, mit gleichmäßigen Balken.',
        'Das „Heute“ einer Challenge beginnt um Mitternacht Ortszeit, wie in der Statistik.',
      ],
      '1.1.1': ['Erneutes Anmelden verdoppelt keine Einträge mehr.'],
      '1.1.0': [
        'Sechs weitere Sprachen: Deutsch, Französisch, Spanisch, Italienisch, Niederländisch und Portugiesisch. Die App folgt deinem Handy; Konto → Sprache überschreibt das.',
        'Eine tägliche Push-Erinnerung, deine Reps zu loggen (Konto → Mitteilungen).',
        'Mehr App-Gefühl: Übergänge zwischen Bildschirmen, Haptik, Ziehen zum Aktualisieren bei Challenges.',
        'Mitglieder können eine Challenge verlassen; Hosts können sie bearbeiten.',
        'Mitgelieferte Übungen folgen der App-Sprache.',
        'Ein langer Druck auf dem Ziffernblock zählt trotzdem, und die Seite federt nicht mehr.',
      ],
      '1.0.0': [
        'Einen Satz mit einem Tipp und einer Zahl loggen. Funktioniert offline.',
        'Statistik: Heatmap, Serien und ein Balkendiagramm.',
        'Erfolge.',
        'Anmelden mit einem Code per E-Mail, um zwischen Handys zu synchronisieren.',
        'Challenges mit Freunden: Einladungscodes, Ranglisten, eigene Zeiträume.',
        'Heller und dunkler Modus, Installation auf dem Homescreen, Export und Import.',
      ],
    },
  },

  offline:
    'Offline · Loggen geht weiter, Sync läuft weiter, sobald du wieder online bist',

  errorBoundary: {
    title: 'Etwas ist schiefgelaufen',
    body: 'Deine Daten sind noch auf diesem Handy. Neu laden hilft meistens.',
    reload: 'Neu laden',
  },

  errors: {
    needServer: 'Challenges brauchen den Tally-Server',
    couldNotSignIn: 'Anmeldung nicht möglich',
    otherAccountData:
      'Auf diesem Handy liegen Sätze eines anderen Kontos. Melde dich mit dieser E-Mail an oder lösche unter Konto alle Daten.',
    captchaFailed:
      'Die Prüfung, ob du ein Mensch bist, ist fehlgeschlagen. Bitte versuch es noch einmal.',
    localDataNotReady:
      'Die lokalen Daten waren nicht rechtzeitig bereit. Bitte versuch es noch einmal.',
    couldNotCreateChallenge: 'Challenge konnte nicht erstellt werden',
    codeCollision: 'Challenge konnte nicht erstellt werden: Code-Kollision',
    couldNotLookUp: 'Challenge konnte nicht gefunden werden',
    couldNotJoin: 'Beitreten nicht möglich',
    couldNotEnd: 'Challenge konnte nicht beendet werden',
    couldNotDelete: 'Challenge konnte nicht gelöscht werden',
    couldNotLeave: 'Challenge konnte nicht verlassen werden',
    couldNotUpdate: 'Challenge konnte nicht aktualisiert werden',
    couldNotLoadChallenges: 'Challenges konnten nicht geladen werden',
    couldNotLoadPublicChallenges:
      'Öffentliche Challenges konnten nicht geladen werden',
    couldNotLoadLeaderboard: 'Rangliste konnte nicht geladen werden',
    couldNotLoadMemberStats: 'Statistik konnte nicht geladen werden',
    syncNotConfigured: 'Sync ist in diesem Build nicht eingerichtet',
    notExportFile: 'Keine Tally-Exportdatei',
  },
}
