import type { Messages } from './en.ts'

export const nl: Messages = {
  locale: 'nl',
  name: 'Nederlands',

  ordinal: (n) => `${n}e`,

  common: {
    cancel: 'Annuleren',
    save: 'Opslaan',
    notNow: 'Niet nu',
    back: 'Terug',
    dismiss: 'Sluiten',
    delete: 'Verwijderen',
    edit: 'Bewerken',
    loading: 'Laden…',
    refreshing: 'Vernieuwen…',
    somethingWentWrong: 'Er ging iets mis',
    you: 'Jij',
    newButton: 'Nieuw',
  },

  tabs: {
    log: 'Loggen',
    stats: 'Statistieken',
    challenges: 'Challenges',
    achievements: 'Prestaties',
    account: 'Account',
  },

  units: {
    reps: 'reps',
    sec: 'sec',
    min: 'min',
    m: 'm',
    km: 'km',
    kg: 'kg',
  },

  defaultExercises: {
    pushups: 'Push-ups',
    squats: 'Squats',
    pullups: 'Pull-ups',
    plank: 'Plank',
  },

  guide: {
    steps: 'Stappen',
    counts: 'Wat telt',
    tips: 'Tips voor je houding',
    easier: 'Te zwaar?',
    done: 'Begrepen',
    exercises: {
      pushups: {
        title: 'Zo doe je push-ups',
        summary: 'Borst, schouders en triceps, terwijl je romp je recht houdt.',
        steps: [
          'Zet je handen iets breder dan je schouders op de grond.',
          'Zet je voeten naar achteren tot je lichaam één rechte lijn is van hoofd tot hielen.',
          'Buig je ellebogen en laat je borst zakken tot een vuist boven de grond. Je ellebogen wijzen schuin naar achteren (ongeveer 45°), niet opzij.',
          'Duw de grond weg tot je armen weer gestrekt zijn.',
        ],
        counts:
          'Eén herhaling: borst tot een vuist boven de grond, dan armen weer gestrekt.',
        tips: [
          'Span je buik en billen aan, zodat je heupen niet doorzakken en niet omhoog gaan.',
          'Kijk naar de grond net voor je handen, zo blijft je nek in lijn.',
          'Adem in op weg naar beneden, adem uit op weg omhoog.',
        ],
        easier:
          'Zet je knieën op de grond, of je handen op een bank of tegen een muur.',
      },
      squats: {
        title: 'Zo doe je squats',
        summary:
          'Bovenbenen en billen, terwijl je rug en romp je rechtop houden.',
        steps: [
          'Sta met je voeten op schouderbreedte, tenen iets naar buiten.',
          'Duw je heupen naar achteren en buig je knieën, alsof je op een stoel achter je gaat zitten.',
          'Zak tot je bovenbenen horizontaal zijn, borst omhoog en hielen op de grond.',
          'Duw met je hele voet weer omhoog tot je rechtop staat.',
        ],
        counts:
          'Eén herhaling: bovenbenen minstens horizontaal, dan weer rechtop staan.',
        tips: [
          'Je knieën wijzen dezelfde kant op als je tenen en knikken niet naar binnen.',
          'Houd je gewicht boven het midden van je voeten, zodat je hielen op de grond blijven.',
          'Strek je armen naar voren als dat helpt met je evenwicht.',
        ],
        easier: 'Ga op een stoel of bank zitten en sta weer op.',
      },
      pullups: {
        title: 'Zo doe je pull-ups',
        summary:
          'Rug, schouders en armen: je trekt je hele lichaamsgewicht op.',
        steps: [
          'Pak de stang met je handpalmen van je af, handen iets breder dan je schouders.',
          'Hang met gestrekte armen en trek je schouders omlaag, weg van je oren.',
          'Trek je ellebogen naar je ribben tot je kin boven de stang is.',
          'Laat je langzaam zakken tot je armen weer gestrekt zijn.',
        ],
        counts: 'Eén herhaling: van gestrekte armen tot je kin boven de stang.',
        tips: [
          'Niet zwaaien of trappen: benen stil, buik aangespannen.',
          'Trek je borst naar de stang, niet je kin.',
          'Langzaam zakken bouwt ook kracht op, dus laat je niet vallen.',
        ],
        easier:
          'Hang een weerstandsband over de stang die je wat gewicht afneemt, of spring omhoog en laat je langzaam zakken.',
      },
      plank: {
        title: 'Zo houd je een plank',
        summary: 'Je hele romp, stil gehouden: buik, rug, schouders en billen.',
        steps: [
          'Leg je onderarmen op de grond, ellebogen recht onder je schouders.',
          'Zet je voeten naar achteren, tenen op de grond.',
          'Til je lichaam op tot één rechte lijn van hoofd tot hielen.',
          'Vasthouden: buik en billen aanspannen en blijven ademen.',
        ],
        counts:
          'De tijd telt zolang je lichaam recht blijft. Stop als je heupen gaan doorzakken.',
        tips: [
          'Houd je heupen in lijn: niet doorgezakt, niet omhoog naar het plafond.',
          'Duw de grond weg met je onderarmen, zodat je bovenrug niet inzakt.',
          'Kijk naar de grond tussen je handen, zo blijft je nek lang.',
        ],
        easier:
          'Leg je knieën op de grond en houd een rechte lijn van hoofd tot knieën.',
      },
    },
  },

  log: {
    title: 'Loggen',
    addExerciseHint: 'Voeg een oefening toe om te beginnen.',
    today: 'Vandaag',
    logButton: 'Loggen',
    undo: 'Ongedaan maken',
    logged: (amount, unit) => `${amount} ${unit} gelogd`,
    amountLabel: (name, unit) => (unit ? `${unit} ${name}` : name),
    achievementUnlocked: (title) => `Prestatie behaald: ${title}`,
    tapAgainToEdit: 'Tik nogmaals om te bewerken',
    addExercise: 'Oefening toevoegen',
    keypadDelete: 'Wissen',
  },

  exerciseSheet: {
    newTitle: 'Nieuwe oefening',
    editTitle: 'Oefening bewerken',
    name: 'Naam',
    namePlaceholder: 'bijv. Burpees',
    unit: 'Eenheid',
    archive: 'Archiveren',
    archived: (name) => `${name} gearchiveerd`,
  },

  entries: {
    delete: (amount, unit, time) => `${amount} ${unit} om ${time} verwijderen`,
    undo: (amount, unit, time) =>
      `Verwijderen van ${amount} ${unit} om ${time} ongedaan maken`,
    deleted: (amount, unit) => `${amount} ${unit} verwijderd`,
    couldNotDelete: 'Verwijderen mislukt. Probeer het opnieuw.',
    couldNotUndo: 'Ongedaan maken mislukt. Probeer het opnieuw.',
    restored: (amount, unit) => `${amount} ${unit} hersteld`,
    empty: 'Niets gelogd op deze dag.',
    show: 'Logs tonen',
  },

  stats: {
    title: 'Statistieken',
    since: (month) => `Sinds ${month}`,
    exercise: 'Oefening',
    all: 'Alle',
    total: 'totaal',
    today: 'Vandaag',
    yesterday: 'Gisteren',
    currentStreak: 'Huidige reeks',
    longest: 'Langste',
    days: 'dagen',
    thisWeek: 'Deze week',
    allTime: 'Totaal',
    bestDay: 'Beste dag',
    dailyAvg: 'Gem. per dag',
    perDay: 'Per dag',
    perMonth: 'Per maand',
    range: 'Periode',
    rangeWeek: 'Week',
    rangeMonth: 'Maand',
    rangeYear: 'Jaar',
    earlier: 'Eerder',
    later: 'Later',
    perDayChart: (unit, period) => `${unit} per dag, ${period}`,
    perMonthChart: (unit, period) => `${unit} per maand, ${period}`,
    cellLabel: (date, total, unit) => `${date}: ${total} ${unit}`,
    heatmapHint: 'Tik op een dag voor het totaal',
    less: 'Minder',
    more: 'Meer',
  },

  achievements: {
    title: 'Prestaties',
    meta: (unlocked, total) => `${unlocked} van ${total}`,
    locked: '(vergrendeld)',
    sections: {
      milestones: 'Mijlpalen',
      streaks: 'Reeksen',
      consistency: 'Regelmaat',
      social: 'Samen',
    },
    reps: {
      title: (total) => `${total} reps`,
      description: (total) => `Log in totaal ${total}`,
      progress: (sofar) => `${sofar} tot nu toe`,
    },
    time: {
      title: (hours) => (hours === 1 ? '1 uur' : `${hours} uur`),
      description: (hours) =>
        `Log ${hours} uur aan oefeningen op tijd, zoals stretchen`,
      progress: (minutes, hours) =>
        minutes < 60 ? `${minutes} min tot nu toe` : `${hours} uur tot nu toe`,
    },
    streak: {
      title: (days) => `Reeks van ${days} dagen`,
      description: (days) => `Log ${days} dagen op rij`,
      progress: (best) => `${best} is je beste`,
    },
    fullMonth: {
      title: 'Volle maand',
      description: 'Log elke dag van een maand',
    },
    earlyBird: {
      title: 'Vroege vogel',
      description: '10 keer loggen voor 7 uur',
      progress: (n) => `${n} van 10 voor 7 uur`,
    },
    variety: {
      title: 'Variatie',
      description: 'Houd 5 oefeningen bij',
      progress: (n) => `${n} van 5 oefeningen`,
    },
    firstChallenge: {
      title: 'Eerste challenge',
      description: 'Doe mee aan een challenge',
    },
    challengeWon: {
      title: 'Challenge gewonnen',
      description: 'Eindig als eerste',
    },
    host: { title: 'Host', description: 'Start een challenge' },
    firstLog: { title: 'Eerste log', description: 'Log je eerste set' },
    bigDay: {
      title: (total) => `${total} op één dag`,
      description: (total) => `Log ${total} op één dag`,
      progress: (best) => `${best} is je beste dag`,
    },
    bigSet: {
      title: (amount) => `Set van ${amount}`,
      description: (amount) => `Log ${amount} in één keer`,
      progress: (best) => `${best} is je grootste set`,
    },
    comeback: {
      title: 'Comeback',
      description: 'Log weer na een maand pauze',
    },
    nightOwl: {
      title: 'Nachtbraker',
      description: '10 keer loggen na 22 uur',
      progress: (n) => `${n} van 10 na 22 uur`,
    },
    weekends: {
      title: 'Weekendstrijder',
      description: 'Log op 10 weekenddagen',
      progress: (n) => `${n} van 10 weekenddagen`,
    },
    collector: {
      title: 'Verzamelaar',
      description: 'Houd 10 oefeningen bij',
      progress: (n) => `${n} van 10 oefeningen`,
    },
    activeDays: {
      title: (days) => `${days} actieve dagen`,
      description: (days) => `Log op ${days} verschillende dagen`,
      progress: (n, days) => `${n} van ${days} dagen`,
    },
    busyDay: {
      title: 'Drukke dag',
      description: '10 sets op één dag',
      progress: (best) => `${best} sets is je beste`,
    },
    oneYear: {
      title: 'Eén jaar',
      description: 'Log een jaar na je eerste invoer',
    },
    challenges: {
      title: (n) => `${n} challenges`,
      description: (n) => `Doe mee aan ${n} challenges`,
      progress: (sofar, n) => `${sofar} van ${n} challenges`,
    },
    hosted: {
      title: 'Vaste host',
      description: 'Start 3 challenges',
      progress: (n) => `${n} van 3 gestart`,
    },
    wins: {
      title: 'Kampioen',
      description: 'Win 3 challenges',
      progress: (n) => `${n} van 3 gewonnen`,
    },
  },

  challenges: {
    title: 'Challenges',
    codeLabel: 'Challengecode',
    codePlaceholder: 'Voer een code in, bijv. 7K2QXY',
    join: 'Meedoen',
    codeFormat: 'Codes bestaan uit 6 letters of cijfers',
    notConfigured:
      'Challenges hebben de Tally-server nodig, die in deze build niet is ingesteld.',
    active: 'Actief',
    past: 'Afgelopen',
    noneActive:
      'Geen actieve challenges. Start er een met Nieuw of voer hierboven de code van een vriend in.',
    publicSection: 'Openbaar',
    nonePublic:
      'Er zijn nu geen openbare challenges. Zet Openbaar aan als je er een maakt om hem hier te tonen.',
    won: 'Gewonnen',
    placing: (rank, members) => `${rank} van ${members}`,
    more: (n) => `nog ${n}`,
    progressToGoal: 'Voortgang naar doel',
    reached: 'Doel gehaald',
    missed: 'Doel gemist',
    team: 'Team',
    teamProgress: 'Voortgang van het team',
    today: (delta) => `+${delta} vandaag`,
    youSuffix: '(jij)',
    goalType: {
      most_reps: 'Meeste reps',
      first_to: 'Eerste bij',
      team: 'Samen',
    },
    subtitle: {
      mostReps: 'Meeste reps',
      firstTo: (goal) => `Eerste bij ${goal}`,
      team: (goal) => `Samen naar ${goal}`,
      ended: (date) => `afgelopen op ${date}`,
      starts: (date) => `start op ${date}`,
      people: (n) => `${n} ${n === 1 ? 'persoon' : 'personen'}`,
      daysLeft: (n) => `nog ${n} ${n === 1 ? 'dag' : 'dagen'}`,
    },
  },

  challengeDetail: {
    title: 'Challenge',
    backLabel: 'Terug naar challenges',
    notOnList: 'Deze challenge staat niet in je lijst.',
    share: 'Challenge delen',
    shareTitle: (name) => `Doe mee met ${name} op Tally`,
    shareText: (name, code) =>
      `Doe mee met mijn challenge "${name}" met code ${code}`,
    linkCopied: 'Link gekopieerd',
    couldNotShare: 'Delen mislukt',
    firstToWins: (goal) => `Wie eerst ${goal} haalt, wint`,
    teamGoal: (goal) => `Samen naar ${goal}`,
    mostRepsWins: 'Meeste reps wint',
    ended: 'Afgelopen',
    startsIn: 'Start over',
    daysLeft: 'Dagen te gaan',
    yourUnit: (unit) => `Jouw ${unit}`,
    toGoal: 'Tot doel',
    lead: 'Voorsprong',
    toFirst: 'Tot 1e',
    leaderboard: 'Ranglijst',
    contributions: 'Bijdragen',
    teamPerDay: (n, unit) => `Nog ${n} ${unit} per dag nodig`,
    teamReached: 'Samen gehaald',
    host: 'Host',
    endNow: 'Challenge nu beëindigen',
    deleteChallenge: 'Challenge verwijderen',
    logExercise: (exercise) => `${exercise} loggen`,
    endTitle: 'Challenge nu beëindigen?',
    endMessage: (name) =>
      `"${name}" sluit meteen voor iedereen. De huidige totalen worden de eindstand. Dit kan niet ongedaan worden gemaakt.`,
    ending: 'Beëindigen…',
    endConfirm: 'Challenge beëindigen',
    endedToast: 'Challenge beëindigd. De eindstand staat vast.',
    couldNotEnd: 'Beëindigen mislukt',
    deleteTitle: 'Challenge verwijderen?',
    deleteMessage: (name, members) =>
      `"${name}" en de ranglijst worden verwijderd voor ${members === 1 ? 'het enige lid' : `alle ${members} leden`}. Iedereen houdt zijn gelogde reps. Dit kan niet ongedaan worden gemaakt.`,
    deleting: 'Verwijderen…',
    deletedToast: 'Challenge verwijderd',
    couldNotDelete: 'Verwijderen mislukt',
    editChallenge: 'Challenge bewerken',
    leaveChallenge: 'Challenge verlaten',
    leaveTitle: 'Challenge verlaten?',
    leaveMessage: (name, code) =>
      `Je verdwijnt van de ranglijst van "${name}". Je gelogde reps blijven van jou. Terugkomen kan met de code ${code}.`,
    leaving: 'Verlaten…',
    leftToast: 'Je hebt de challenge verlaten',
    couldNotLeave: 'Verlaten mislukt',
    inviteCode: 'Uitnodigingscode',
    copy: 'Kopiëren',
    shareLink: 'Link delen',
    codeCopied: 'Code gekopieerd',
    couldNotCopy: 'Kopiëren mislukt',
  },

  memberStats: {
    title: 'Deelnemer',
    backLabel: 'Terug naar challenge',
    notInChallenge: 'Deze deelnemer doet niet meer mee aan de challenge.',
    total: (unit) => `Totaal ${unit}`,
    finalStreak: 'Eindreeks',
    activeDays: 'Actieve dagen',
    ofDays: (n) => `van ${n}`,
    startsOn: (date) =>
      `De challenge begint op ${date}. Daarna verschijnen hier de statistieken.`,
  },

  newChallenge: {
    title: 'Nieuwe challenge',
    exercise: 'Oefening',
    createExercise: (name) => `+ ${name} aanmaken`,
    name: 'Naam',
    namePlaceholder: 'bijv. Push-ups in oktober',
    defaultTitle: (month, exercise) => `${exercise} in ${month}`,
    goal: 'Doel',
    goalType: 'Type doel',
    target: (unit) => `Doel (${unit})`,
    targetPlaceholder: 'bijv. 1000',
    teamTarget: (unit) => `Gezamenlijk doel (${unit})`,
    teamHint: 'Alles wat de leden loggen telt op tot één totaal.',
    duration: 'Duur',
    durations: {
      '3d': '3 dagen',
      '1w': '1 week',
      '1m': '1 maand',
      custom: 'Zelf kiezen',
    },
    starts: 'Start',
    ends: 'Einde',
    customHint:
      'Loopt van het begin van de eerste dag tot het einde van de laatste.',
    customInvalid: 'Kies een einddatum van vandaag of later, na de start.',
    yourName: 'Je naam op de ranglijst',
    namePlaceholderPerson: 'bijv. Tim',
    creating: 'Aanmaken…',
    create: 'Challenge aanmaken',
    createdToast: 'Challenge aangemaakt. Deel de code!',
    couldNotCreate: 'Aanmaken mislukt',
    public: 'Openbaar',
    publicHint:
      'Staat bij Challenges, zodat iedereen hem kan vinden en meedoen.',
    keepChallengesHint:
      'Voeg bij Account een e-mailadres toe om je challenges te bewaren als je van telefoon wisselt',
  },

  editChallenge: {
    title: 'Challenge bewerken',
    backLabel: 'Terug naar challenge',
    appliesToEveryone: 'Wijzigingen gelden voor iedereen',
    save: 'Wijzigingen opslaan',
    saving: 'Opslaan…',
    savedToast: 'Challenge bijgewerkt',
    couldNotSave: 'Opslaan mislukt',
    notEditable:
      'Alleen de host kan een challenge bewerken, en alleen voordat die afloopt.',
  },

  join: {
    lookingUp: (code) => `${code} opzoeken…`,
    notFound: 'Geen challenge gevonden',
    noMatch: (code) =>
      `Niets komt overeen met code ${code}. Check hem bij degene die hem deelde.`,
    backToChallenges: 'Terug naar challenges',
    haveOnHomeScreen: 'Staat Tally op je beginscherm?',
    openedInBrowser: (code) =>
      `Deze link opende in de browser. Open de app, ga naar Challenges en voer daar code ${code} in.`,
    copyCode: 'Code kopiëren',
    updateName: 'Je naam wijzigen',
    joinTitle: 'Meedoen aan de challenge',
    everySetCounts: (exercise) =>
      `Elke set ${exercise} die je op deze telefoon logt, telt mee.`,
    nameLabel: 'Naam op de ranglijst',
    joining: 'Meedoen…',
    joinButton: 'Meedoen',
    youreIn: (name) => `Je doet mee: ${name}`,
    couldNotJoin: 'Meedoen mislukt',
    switchingPhones: 'Wissel je later van telefoon?',
    signInToKeep: 'Log in om je plek te houden en je reps te synchroniseren.',
    signIn: 'Inloggen',
  },

  account: {
    title: 'Account',
    appearance: 'Weergave',
    theme: 'Thema',
    themes: { system: 'Systeem', light: 'Licht', dark: 'Donker' },
    language: 'Taal',
    languageSystem: 'Systeem',
    languageSystemDetail: (name) => `Systeem (${name})`,
    exercises: 'Oefeningen',
    addExercise: 'Oefening toevoegen',
    archived: 'Gearchiveerd',
    restore: 'Herstellen',
    data: 'Gegevens',
    exportJson: 'JSON exporteren',
    entries: (n) => `${n} logs`,
    import: 'Importeren',
    imported: (n) => `${n} logs geïmporteerd`,
    importFailed: 'Importeren mislukt',
    deleteAll: 'Alle gegevens verwijderen',
    deleteAllTitle: 'Alle gegevens verwijderen?',
    deleteAllMessage:
      'Alle oefeningen en logs op dit apparaat worden verwijderd. Dit kan niet ongedaan worden gemaakt. Exporteer eerst als je een kopie wilt.',
    deleteEverything: 'Alles verwijderen',
    allDeleted: 'Alle gegevens verwijderd',
    deleteAccount: 'Account verwijderen',
    deletingAccount: 'Account wordt verwijderd…',
    deleteAccountTitle: 'Je account verwijderen?',
    deleteAccountMessage: (email) =>
      `Je account (${email}) en alles erin wordt definitief verwijderd: je logs, je foto, je plek in challenges en de challenges die je host, voor iedereen erin. Deze telefoon wordt ook leeggemaakt. Dit kan niet ongedaan worden gemaakt. Exporteer eerst als je een kopie wilt.`,
    accountDeleted: 'Account verwijderd',
    accountNotDeleted: 'Account niet verwijderd',
    lastError: 'Laatste fout',
    clear: 'Wissen',
    about: 'Over',
    requestFeature: 'Functie voorstellen',
    featureDescription:
      'Wat zou Tally beter maken voor jou? Je idee gaat rechtstreeks naar de ontwikkelaar.',
    featureIdea: 'Je idee',
    featurePlaceholder: 'Bijvoorbeeld: een rusttimer tussen sets',
    featureEmail: 'E-mail voor een antwoord (optioneel)',
    featureSend: 'Versturen',
    featureSent: 'Bedankt! Je idee is onderweg.',
    featureFailed:
      'Versturen mislukt. Controleer je verbinding en probeer het opnieuw.',
  },

  sync: {
    syncing: 'Synchroniseren…',
    failed: (error) => `Synchronisatie mislukt: ${error}`,
    lastSynced: (time) => `Laatst gesynchroniseerd ${time}`,
    waitingFirst: 'Wacht op eerste synchronisatie',
    syncNow: 'Nu synchroniseren',
    signOut: 'Uitloggen',
    signedOut: 'Uitgelogd',
    signOutTitle: 'Uitloggen?',
    signOutMessage:
      'Je sets blijven in je account en verdwijnen van deze telefoon. Log opnieuw in om ze terug te krijgen.',
    signOutUnsynced:
      'Je laatste sets zijn nog niet opgeslagen. Controleer je verbinding en probeer het opnieuw.',
    localOnly: 'Alleen lokaal',
    localOnlyBody:
      'Je gegevens staan op dit apparaat. Log in om een back-up te maken en tussen telefoons te synchroniseren.',
    notConfiguredBody:
      'Je gegevens staan op dit apparaat. Synchronisatie is in deze build niet ingesteld.',
    signInWithEmail: 'Inloggen met e-mail',
    yourName: 'Je naam',
    addYourName: 'Voeg je naam toe',
    nameOnLeaderboards: 'Naam op ranglijsten',
    shownOnLeaderboards: 'Zichtbaar op challenge-ranglijsten',
    shownToOthers: 'Anderen zien dit op challenge-ranglijsten.',
    name: 'Naam',
    nameLength: (max) => `Gebruik 1 tot ${max} tekens`,
    signIn: 'Inloggen',
    signInDescription:
      'We mailen je een eenmalige code. Geen wachtwoord nodig; je account wordt de eerste keer aangemaakt.',
    sendCode: 'Code versturen',
    sending: 'Versturen…',
    email: 'E-mail',
    emailInvalid: 'Voer een geldig e-mailadres in',
    enterCode: 'Voer je code in',
    codeSent: (email) =>
      `We hebben een code naar ${email} gestuurd. Voer hem hier in.`,
    code: 'Code',
    signingIn: 'Inloggen…',
    wholeCode: 'Voer de volledige code uit de e-mail in',
    codeWrong: 'Die code klopt niet of is verlopen. Vraag een nieuwe aan.',
    signedInAs: (email) => `Ingelogd als ${email}`,
    photo: 'Profielfoto',
    addPhoto: 'Foto toevoegen',
    changePhoto: 'Foto wijzigen',
    choosePhoto: 'Foto kiezen',
    removePhoto: 'Foto verwijderen',
    photoShownTo:
      'Staat naast je naam in ranglijsten. Iedereen in je challenges ziet hem, ook in openbare.',
    photoSaved: 'Foto opgeslagen',
    photoRemoved: 'Foto verwijderd',
    photoUnreadable:
      'Deze afbeelding kan niet worden geopend. Probeer een andere.',
    photoNeedsSignIn: 'Log in met e-mail om een foto toe te voegen.',
    photoNotSaved: 'Foto niet opgeslagen',
    saving: 'Opslaan…',
  },

  reminders: {
    title: 'Meldingen',
    daily: 'Dagelijkse herinnering',
    time: 'Tijd',
    installFirst: 'Installeer Tally eerst',
    unsupported: 'Hier niet ondersteund',
    denied: 'Geblokkeerd in systeeminstellingen',
    notAllowed: 'Sta meldingen toe om een herinnering te krijgen',
    enabled: (time) => `Herinnering om ${time}`,
    disabled: 'Herinnering uit',
    pushTitle: 'Tijd voor een set',
    pushBody: 'Vandaag nog niets gelogd. Eén snelle set telt al.',
    overtaken: 'Als iemand je inhaalt',
    overtakenOn: 'Je hoort het als iemand je inhaalt',
    overtakenOff: 'Challengemeldingen uit',
    passedBody: (name, place) =>
      `${name} heeft je net ingehaald. Je staat nu ${place}.`,
    passedBodyAnonymous: (place) =>
      `Iemand heeft je net ingehaald. Je staat nu ${place}.`,
  },

  install: {
    title: 'Zet Tally op je beginscherm',
    iosBefore: 'Tik op',
    iosAfter:
      'Deel, dan "Zet op beginscherm". Opent schermvullend en werkt offline.',
    prompt: 'Opent schermvullend als een app en werkt offline.',
    install: 'Installeren',
    gotIt: 'Begrepen',
  },

  changelog: {
    title: 'Nieuw in Tally',
    whatsNew: 'Wat is nieuw',
    version: (v: string) => `Versie ${v}`,
    /** Tag on the release this build is. */
    current: 'Huidig',
    /** Log-screen notice after an update. */
    updated: (v: string) => `Tally is nu versie ${v}`,
    /** Per version, newest first; one sentence per change, as the user sees it. */
    notes: {
      '1.7.0': [
        'Verwijder een log: tik op Vandaag in het scherm Loggen, of op het totaal van een dag bij Statistieken.',
        'Plank en andere oefeningen in seconden of minuten krijgen eigen badges voor 1, 10 en 100 uur, en tellen niet meer mee voor de herhalingsbadges.',
        'Nieuwe eenheid: meter (m).',
      ],
      '1.6.1': [
        'Tik op iemand in een challenge-ranglijst om diens foto groot boven de statistieken te zien.',
        "Profielfoto's die je vanaf nu uploadt, zijn veel scherper.",
      ],
      '1.6.0': [
        "Profielfoto's: voeg er een toe onder Account. Hij staat naast je naam in challenge-ranglijsten.",
        'Verwijder je account onder Account → Gegevens. Je sets, foto en challenges gaan mee.',
        'Stel een functie voor onder Account → Over. Je idee gaat rechtstreeks naar de ontwikkelaar.',
      ],
      '1.5.0': [
        '31 prestatiebadges: 19 nieuwe in alle vier de secties.',
        'Een melding wanneer iemand je inhaalt in een challenge. Zet aan onder Account → Meldingen.',
        'De statistiekgrafiek volgt de kalender: weken van maandag tot zondag, maanden vanaf de 1e, jaren vanaf januari.',
        'Versienummers en deze pagina. Na een update wijst het Loggen-scherm er één keer naar.',
      ],
      '1.4.0': [
        'Openbare challenges: een host kan een challenge voor iedereen zichtbaar maken, en het tabblad Challenges toont open challenges om aan mee te doen.',
        'Teamdoelen: een challenge kan één gezamenlijk totaal stellen om samen te halen.',
        'Mislukte achtergrondladingen proberen het stil opnieuw in plaats van een fout te tonen.',
      ],
      '1.3.0': [
        'Tik op een deelnemer in het klassement van een challenge om diens statistieken dag voor dag te zien.',
      ],
      '1.2.0': [
        'Statistieken gaan terug door je hele geschiedenis, met gelijkmatige balken.',
        'De “vandaag” van een challenge begint om middernacht lokale tijd, net als de statistieken.',
      ],
      '1.1.1': ['Opnieuw inloggen verdubbelt geen invoer meer.'],
      '1.1.0': [
        'Zes talen erbij: Duits, Frans, Spaans, Italiaans, Nederlands en Portugees. De app volgt je telefoon; Account → Taal past het aan.',
        'Een dagelijkse herinnering om je reps te loggen (Account → Meldingen).',
        'Meer app-gevoel: overgangen tussen schermen, trillingen, trekken om te vernieuwen bij challenges.',
        'Deelnemers kunnen een challenge verlaten; hosts kunnen er een bewerken.',
        'Meegeleverde oefeningen volgen de app-taal.',
        'Lang drukken op het toetsenblok telt nog steeds, en de pagina veert niet meer.',
      ],
      '1.0.0': [
        'Log een set met één tik en één getal. Werkt offline.',
        'Statistieken: heatmap, reeksen en een staafdiagram.',
        'Prestaties.',
        'Log in met een code per e-mail om tussen telefoons te synchroniseren.',
        'Challenges met vrienden: uitnodigingscodes, klassementen, eigen data.',
        'Lichte en donkere modus, installatie op het beginscherm, exporteren en importeren.',
      ],
    },
  },

  offline:
    'Offline · loggen werkt gewoon, synchronisatie gaat verder zodra je weer online bent',

  errorBoundary: {
    title: 'Er ging iets mis',
    body: 'Je gegevens staan nog op deze telefoon. Opnieuw laden lost het meestal op.',
    reload: 'Opnieuw laden',
  },

  errors: {
    needServer: 'Challenges hebben de Tally-server nodig',
    couldNotSignIn: 'Inloggen mislukt',
    otherAccountData:
      'Deze telefoon bevat sets van een ander account. Log in met dat e-mailadres of verwijder alle gegevens onder Account.',
    captchaFailed:
      'Kon niet bevestigen dat je een mens bent. Probeer het opnieuw.',
    localDataNotReady:
      'De lokale gegevens waren niet op tijd klaar. Probeer het opnieuw.',
    couldNotCreateChallenge: 'Challenge aanmaken mislukt',
    codeCollision: 'Challenge aanmaken mislukt: codebotsing',
    couldNotLookUp: 'Challenge opzoeken mislukt',
    couldNotJoin: 'Meedoen mislukt',
    couldNotEnd: 'Challenge beëindigen mislukt',
    couldNotDelete: 'Challenge verwijderen mislukt',
    couldNotLeave: 'Challenge verlaten mislukt',
    couldNotUpdate: 'Challenge bijwerken mislukt',
    couldNotLoadChallenges: 'Challenges laden mislukt',
    couldNotLoadPublicChallenges: 'Openbare challenges laden mislukt',
    couldNotLoadLeaderboard: 'Ranglijst laden mislukt',
    couldNotLoadMemberStats: 'Statistieken laden mislukt',
    syncNotConfigured: 'Synchronisatie is in deze build niet ingesteld',
    notExportFile: 'Geen Tally-exportbestand',
  },
}
