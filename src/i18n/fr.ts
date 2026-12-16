import type { Messages } from './en.ts'

export const fr: Messages = {
  locale: 'fr',
  name: 'Français',

  ordinal: (n) => (n === 1 ? '1er' : `${n}e`),

  common: {
    cancel: 'Annuler',
    save: 'Enregistrer',
    notNow: 'Plus tard',
    back: 'Retour',
    dismiss: 'Fermer',
    delete: 'Supprimer',
    edit: 'Modifier',
    loading: 'Chargement…',
    refreshing: 'Actualisation…',
    somethingWentWrong: 'Une erreur est survenue',
    you: 'Toi',
    newButton: 'Nouveau',
  },

  tabs: {
    log: 'Journal',
    stats: 'Stats',
    challenges: 'Défis',
    achievements: 'Succès',
    account: 'Compte',
  },

  units: {
    reps: 'réps',
    sec: 's',
    min: 'min',
    m: 'm',
    km: 'km',
    kg: 'kg',
  },

  defaultExercises: {
    pushups: 'Pompes',
    squats: 'Squats',
    pullups: 'Tractions',
    plank: 'Planche',
  },

  guide: {
    steps: 'Étapes',
    counts: 'Ce qui compte',
    tips: 'Conseils de forme',
    easier: 'Trop dur ?',
    done: "C'est noté",
    exercises: {
      pushups: {
        title: 'Bien faire des pompes',
        summary:
          'Pectoraux, épaules et triceps, avec la sangle abdominale qui te garde droit.',
        steps: [
          'Pose les mains au sol, un peu plus écartées que les épaules.',
          "Recule les pieds jusqu'à ce que ton corps forme une ligne droite de la tête aux talons.",
          "Plie les coudes et descends la poitrine jusqu'à un poing du sol. Les coudes partent vers l'arrière à environ 45°, pas sur les côtés.",
          "Repousse le sol jusqu'à avoir les bras tendus.",
        ],
        counts:
          'Une répétition : poitrine à un poing du sol, puis bras de nouveau tendus.',
        tips: [
          "Serre abdos et fessiers pour que les hanches ne s'affaissent pas et ne remontent pas.",
          "Regarde le sol juste devant tes mains pour garder la nuque dans l'alignement.",
          'Inspire en descendant, expire en remontant.',
        ],
        easier:
          'Pose les genoux au sol, ou les mains sur un banc ou contre un mur.',
      },
      squats: {
        title: 'Bien faire des squats',
        summary:
          'Cuisses et fessiers, avec le dos et la sangle abdominale qui te gardent droit.',
        steps: [
          "Tiens-toi debout, pieds écartés à la largeur des épaules, pointes légèrement vers l'extérieur.",
          "Pousse les hanches vers l'arrière et plie les genoux, comme pour t'asseoir sur une chaise derrière toi.",
          "Descends jusqu'à ce que les cuisses soient parallèles au sol, buste droit, talons au sol.",
          'Pousse sur tout le pied pour te relever bien droit.',
        ],
        counts:
          'Une répétition : cuisses au moins parallèles au sol, puis debout bien droit.',
        tips: [
          "Les genoux suivent la direction des orteils, sans rentrer vers l'intérieur.",
          'Garde ton poids au milieu des pieds pour que les talons restent au sol.',
          "Tends les bras devant toi si ça t'aide à garder l'équilibre.",
        ],
        easier: 'Assieds-toi sur une chaise ou un banc et relève-toi.',
      },
      pullups: {
        title: 'Bien faire des tractions',
        summary: 'Dos, épaules et bras : tu tires tout le poids de ton corps.',
        steps: [
          'Attrape la barre en pronation, mains un peu plus écartées que les épaules.',
          'Suspends-toi bras tendus et abaisse les épaules, loin des oreilles.',
          "Tire les coudes vers les côtes jusqu'à ce que le menton passe au-dessus de la barre.",
          "Redescends lentement jusqu'à avoir les bras tendus.",
        ],
        counts:
          'Une répétition : des bras tendus au menton au-dessus de la barre.',
        tips: [
          'Pas de balancement ni de coups de jambes : jambes immobiles, abdos serrés.',
          'Monte la poitrine vers la barre, pas le menton.',
          'Redescendre lentement renforce aussi, alors ne te laisse pas tomber.',
        ],
        easier:
          "Passe un élastique de musculation sur la barre pour t'alléger, ou saute en haut et redescends lentement.",
      },
      plank: {
        title: 'Bien tenir la planche',
        summary:
          'Toute la sangle abdominale, en statique : abdos, dos, épaules et fessiers.',
        steps: [
          'Pose les avant-bras au sol, les coudes juste sous les épaules.',
          'Recule les pieds, orteils au sol.',
          'Soulève le corps pour former une ligne droite de la tête aux talons.',
          'Tiens la position : abdos et fessiers serrés, et continue de respirer.',
        ],
        counts:
          "Le temps compte tant que ton corps reste bien droit. Arrête quand les hanches commencent à s'affaisser.",
        tips: [
          'Garde les hanches alignées : ni affaissées, ni remontées vers le plafond.',
          "Repousse le sol avec les avant-bras pour que le haut du dos ne s'enfonce pas.",
          'Regarde le sol entre tes mains pour garder la nuque longue.',
        ],
        easier:
          'Pose les genoux au sol en gardant une ligne droite de la tête aux genoux.',
      },
    },
  },

  log: {
    title: 'Journal',
    addExerciseHint: 'Ajoute un exercice pour commencer.',
    today: "Aujourd'hui",
    logButton: 'Enregistrer',
    undo: 'Annuler',
    logged: (amount, unit) => `${amount} ${unit} enregistrées`,
    amountLabel: (name, unit) => (unit ? `${unit} ${name}` : name),
    achievementUnlocked: (title) => `Succès débloqué : ${title}`,
    tapAgainToEdit: 'Touche à nouveau pour modifier',
    addExercise: 'Ajouter un exercice',
    keypadDelete: 'Effacer',
  },

  exerciseSheet: {
    newTitle: 'Nouvel exercice',
    editTitle: "Modifier l'exercice",
    name: 'Nom',
    namePlaceholder: 'ex. Burpees',
    unit: 'Unité',
    archive: 'Archiver',
    archived: (name) => `${name} archivé`,
  },

  entries: {
    delete: (amount, unit, time) => `Supprimer ${amount} ${unit} à ${time}`,
    undo: (amount, unit, time) =>
      `Annuler la suppression de ${amount} ${unit} à ${time}`,
    deleted: (amount, unit) => `${amount} ${unit} supprimées`,
    couldNotDelete: 'Suppression impossible. Réessayez.',
    couldNotUndo: 'Annulation impossible. Réessayez.',
    restored: (amount, unit) => `${amount} ${unit} restaurées`,
    empty: 'Rien enregistré ce jour-là.',
    show: 'Voir les entrées',
  },

  stats: {
    title: 'Stats',
    since: (month) => `Depuis ${month}`,
    exercise: 'Exercice',
    all: 'Tous',
    total: 'total',
    today: "Aujourd'hui",
    yesterday: 'Hier',
    currentStreak: 'Série en cours',
    longest: 'Plus longue',
    days: 'jours',
    thisWeek: 'Cette semaine',
    allTime: 'Au total',
    bestDay: 'Meilleur jour',
    dailyAvg: 'Moy. par jour',
    perDay: 'Par jour',
    perMonth: 'Par mois',
    range: 'Période',
    rangeWeek: 'Semaine',
    rangeMonth: 'Mois',
    rangeYear: 'Année',
    earlier: 'Plus tôt',
    later: 'Plus tard',
    perDayChart: (unit, period) => `${unit} par jour, ${period}`,
    perMonthChart: (unit, period) => `${unit} par mois, ${period}`,
    cellLabel: (date, total, unit) => `${date} : ${total} ${unit}`,
    heatmapHint: 'Touche un jour pour voir son total',
    less: 'Moins',
    more: 'Plus',
  },

  achievements: {
    title: 'Succès',
    meta: (unlocked, total) => `${unlocked} sur ${total}`,
    locked: '(verrouillé)',
    sections: {
      milestones: 'Jalons',
      streaks: 'Séries',
      consistency: 'Régularité',
      social: 'Social',
    },
    reps: {
      title: (total) => `${total} réps`,
      description: (total) => `Enregistrer ${total} au total`,
      progress: (sofar) => `${sofar} pour l'instant`,
    },
    time: {
      title: (hours) => (hours === 1 ? '1 heure' : `${hours} heures`),
      description: (hours) =>
        `Enregistrer ${hours} h d'exercices chronométrés, comme les étirements`,
      progress: (minutes, hours) =>
        minutes < 60
          ? `${minutes} min pour l'instant`
          : `${hours} h pour l'instant`,
    },
    streak: {
      title: (days) => `Série de ${days} jours`,
      description: (days) => `Enregistrer ${days} jours d'affilée`,
      progress: (best) => `${best} au mieux`,
    },
    fullMonth: {
      title: 'Mois complet',
      description: "Enregistrer chaque jour d'un mois",
    },
    earlyBird: {
      title: 'Lève-tôt',
      description: '10 entrées avant 7 h',
      progress: (n) => `${n} sur 10 avant 7 h`,
    },
    variety: {
      title: 'Variété',
      description: 'Suivre 5 exercices',
      progress: (n) => `${n} exercices sur 5`,
    },
    firstChallenge: {
      title: 'Premier défi',
      description: 'Rejoindre un défi',
    },
    challengeWon: { title: 'Défi gagné', description: 'Finir premier' },
    host: { title: 'Hôte', description: 'Lancer un défi' },
    firstLog: {
      title: 'Première entrée',
      description: 'Enregistrer votre première série',
    },
    bigDay: {
      title: (total) => `${total} en un jour`,
      description: (total) => `Enregistrer ${total} en une seule journée`,
      progress: (best) => `${best} votre meilleur jour`,
    },
    bigSet: {
      title: (amount) => `Série de ${amount}`,
      description: (amount) => `Enregistrer ${amount} d'un coup`,
      progress: (best) => `${best} votre plus grande série`,
    },
    comeback: {
      title: 'Retour',
      description: "Reprendre après un mois d'arrêt",
    },
    nightOwl: {
      title: 'Oiseau de nuit',
      description: '10 entrées après 22 h',
      progress: (n) => `${n} sur 10 après 22 h`,
    },
    weekends: {
      title: 'Guerrier du week-end',
      description: 'Enregistrer 10 jours de week-end',
      progress: (n) => `${n} jours de week-end sur 10`,
    },
    collector: {
      title: 'Collectionneur',
      description: 'Suivre 10 exercices',
      progress: (n) => `${n} exercices sur 10`,
    },
    activeDays: {
      title: (days) => `${days} jours actifs`,
      description: (days) => `Enregistrer ${days} jours différents`,
      progress: (n, days) => `${n} jours sur ${days}`,
    },
    busyDay: {
      title: 'Grosse journée',
      description: '10 séries en un jour',
      progress: (best) => `${best} séries au mieux`,
    },
    oneYear: {
      title: 'Un an',
      description: 'Enregistrer un an après votre première entrée',
    },
    challenges: {
      title: (n) => `${n} défis`,
      description: (n) => `Rejoindre ${n} défis`,
      progress: (sofar, n) => `${sofar} défis sur ${n}`,
    },
    hosted: {
      title: 'Hôte régulier',
      description: 'Lancer 3 défis',
      progress: (n) => `${n} lancés sur 3`,
    },
    wins: {
      title: 'Champion',
      description: 'Gagner 3 défis',
      progress: (n) => `${n} gagnés sur 3`,
    },
  },

  challenges: {
    title: 'Défis',
    codeLabel: 'Code du défi',
    codePlaceholder: 'Entre un code, ex. 7K2QXY',
    join: 'Rejoindre',
    codeFormat: 'Un code fait 6 lettres ou chiffres',
    notConfigured:
      "Les défis ont besoin du serveur Tally, qui n'est pas configuré dans cette version.",
    active: 'En cours',
    past: 'Terminés',
    noneActive:
      "Aucun défi en cours. Lance-en un avec Nouveau, ou entre le code d'un ami ci-dessus.",
    publicSection: 'Publics',
    nonePublic:
      "Aucun défi public pour l'instant. Active Public en créant le tien pour l'afficher ici.",
    won: 'Gagné',
    placing: (rank, members) => `${rank} sur ${members}`,
    more: (n) => `${n} de plus`,
    progressToGoal: "Progression vers l'objectif",
    reached: 'Objectif atteint',
    missed: 'Objectif manqué',
    team: 'Équipe',
    teamProgress: "Progression de l'équipe",
    today: (delta) => `+${delta} aujourd'hui`,
    youSuffix: '(toi)',
    goalType: {
      most_reps: 'Le plus de réps',
      first_to: 'Premier à',
      team: 'Ensemble',
    },
    subtitle: {
      mostReps: 'Le plus de réps',
      firstTo: (goal) => `Premier à ${goal}`,
      team: (goal) => `Ensemble vers ${goal}`,
      ended: (date) => `terminé le ${date}`,
      starts: (date) => `commence le ${date}`,
      people: (n) => `${n} ${n > 1 ? 'personnes' : 'personne'}`,
      daysLeft: (n) => `${n} ${n > 1 ? 'jours restants' : 'jour restant'}`,
    },
  },

  challengeDetail: {
    title: 'Défi',
    backLabel: 'Retour aux défis',
    notOnList: "Ce défi n'est pas dans ta liste.",
    share: 'Partager le défi',
    shareTitle: (name) => `Rejoins ${name} sur Tally`,
    shareText: (name, code) =>
      `Rejoins mon défi « ${name} » avec le code ${code}`,
    linkCopied: 'Lien copié',
    couldNotShare: 'Partage impossible',
    firstToWins: (goal) => `Le premier à ${goal} gagne`,
    teamGoal: (goal) => `Ensemble jusqu'à ${goal}`,
    mostRepsWins: 'Le plus de réps gagne',
    ended: 'Terminé',
    startsIn: 'Commence dans',
    daysLeft: 'Jours restants',
    yourUnit: (unit) => `Tes ${unit}`,
    toGoal: "Jusqu'à l'objectif",
    lead: 'Avance',
    toFirst: "Jusqu'au 1er",
    leaderboard: 'Classement',
    contributions: 'Contributions',
    teamPerDay: (n, unit) => `Encore ${n} ${unit} par jour`,
    teamReached: 'Objectif atteint ensemble',
    host: 'Hôte',
    endNow: 'Terminer le défi maintenant',
    deleteChallenge: 'Supprimer le défi',
    logExercise: (exercise) => `Enregistrer ${exercise}`,
    endTitle: 'Terminer le défi maintenant ?',
    endMessage: (name) =>
      `« ${name} » se ferme tout de suite pour tout le monde. Les totaux actuels deviennent le classement final. Cette action est irréversible.`,
    ending: 'Fin en cours…',
    endConfirm: 'Terminer le défi',
    endedToast: 'Défi terminé. Le classement final est là.',
    couldNotEnd: 'Impossible de terminer',
    deleteTitle: 'Supprimer le défi ?',
    deleteMessage: (name, members) =>
      `« ${name} » et son classement sont supprimés pour ${members > 1 ? `les ${members} membres` : 'son seul membre'}. Chacun garde ses réps enregistrées. Cette action est irréversible.`,
    deleting: 'Suppression…',
    deletedToast: 'Défi supprimé',
    couldNotDelete: 'Suppression impossible',
    editChallenge: 'Modifier le défi',
    leaveChallenge: 'Quitter le défi',
    leaveTitle: 'Quitter le défi ?',
    leaveMessage: (name, code) =>
      `Tu disparais du classement de « ${name} ». Tes réps enregistrées restent à toi. Pour revenir, rejoins-le avec le code ${code}.`,
    leaving: 'Départ…',
    leftToast: 'Tu as quitté le défi',
    couldNotLeave: 'Impossible de quitter',
    inviteCode: "Code d'invitation",
    copy: 'Copier',
    shareLink: 'Partager le lien',
    codeCopied: 'Code copié',
    couldNotCopy: 'Copie impossible',
  },

  memberStats: {
    title: 'Membre',
    backLabel: 'Retour au défi',
    notInChallenge: 'Cette personne ne participe plus au défi.',
    total: (unit) => `Total ${unit}`,
    finalStreak: 'Série finale',
    activeDays: 'Jours actifs',
    ofDays: (n) => `sur ${n}`,
    startsOn: (date) =>
      `Le défi commence le ${date}. Les stats apparaîtront à ce moment-là.`,
  },

  newChallenge: {
    title: 'Nouveau défi',
    exercise: 'Exercice',
    createExercise: (name) => `+ Créer ${name}`,
    name: 'Nom',
    namePlaceholder: "ex. Pompes d'octobre",
    defaultTitle: (month, exercise) => `${exercise} de ${month}`,
    goal: 'Objectif',
    goalType: "Type d'objectif",
    target: (unit) => `Cible (${unit})`,
    targetPlaceholder: 'ex. 1000',
    teamTarget: (unit) => `Objectif commun (${unit})`,
    teamHint: 'Tout ce que les membres enregistrent compte pour un seul total.',
    duration: 'Durée',
    durations: {
      '3d': '3 jours',
      '1w': '1 semaine',
      '1m': '1 mois',
      custom: 'Perso',
    },
    starts: 'Début',
    ends: 'Fin',
    customHint: 'Du début du premier jour à la fin du dernier.',
    customInvalid:
      "Choisis une date de fin aujourd'hui ou plus tard, après le début.",
    yourName: 'Ton nom au classement',
    namePlaceholderPerson: 'ex. Tim',
    creating: 'Création…',
    create: 'Créer le défi',
    createdToast: 'Défi créé. Partage le code !',
    couldNotCreate: 'Création impossible',
    public: 'Public',
    publicHint:
      'Affiché dans Défis : tout le monde peut le trouver et le rejoindre.',
    keepChallengesHint:
      'Ajoute un e-mail dans Compte pour garder tes défis si tu changes de téléphone',
  },

  editChallenge: {
    title: 'Modifier le défi',
    backLabel: 'Retour au défi',
    appliesToEveryone: "Les changements s'appliquent à tous",
    save: 'Enregistrer',
    saving: 'Enregistrement…',
    savedToast: 'Défi mis à jour',
    couldNotSave: "Impossible d'enregistrer",
    notEditable:
      "Seul l'hôte peut modifier un défi, et seulement avant qu'il se termine.",
  },

  join: {
    lookingUp: (code) => `Recherche de ${code}…`,
    notFound: 'Aucun défi trouvé',
    noMatch: (code) =>
      `Rien ne correspond au code ${code}. Vérifie-le avec la personne qui l'a partagé.`,
    backToChallenges: 'Retour aux défis',
    haveOnHomeScreen: "Tally est sur ton écran d'accueil ?",
    openedInBrowser: (code) =>
      `Ce lien s'est ouvert dans le navigateur. Ouvre l'app, va dans Défis et entre le code ${code} là-bas.`,
    copyCode: 'Copier le code',
    updateName: 'Modifier ton nom',
    joinTitle: 'Rejoindre le défi',
    everySetCounts: (exercise) =>
      `Chaque série de ${exercise} enregistrée sur ce téléphone compte.`,
    nameLabel: 'Nom au classement',
    joining: 'Inscription…',
    joinButton: 'Rejoindre le défi',
    youreIn: (name) => `C'est parti : ${name}`,
    couldNotJoin: 'Impossible de rejoindre',
    switchingPhones: 'Tu changes de téléphone plus tard ?',
    signInToKeep: 'Connecte-toi pour garder ta place et synchroniser tes réps.',
    signIn: 'Se connecter',
  },

  account: {
    title: 'Compte',
    appearance: 'Apparence',
    theme: 'Thème',
    themes: { system: 'Système', light: 'Clair', dark: 'Sombre' },
    language: 'Langue',
    languageSystem: 'Système',
    languageSystemDetail: (name) => `Système (${name})`,
    exercises: 'Exercices',
    addExercise: 'Ajouter un exercice',
    archived: 'Archivés',
    restore: 'Restaurer',
    data: 'Données',
    exportJson: 'Exporter en JSON',
    entries: (n) => `${n} entrées`,
    import: 'Importer',
    imported: (n) => `${n} entrées importées`,
    importFailed: "Échec de l'import",
    deleteAll: 'Supprimer toutes les données',
    deleteAllTitle: 'Supprimer toutes les données ?',
    deleteAllMessage:
      "Tous les exercices et entrées de cet appareil seront supprimés. Cette action est irréversible. Exporte d'abord si tu veux une copie.",
    deleteEverything: 'Tout supprimer',
    allDeleted: 'Toutes les données ont été supprimées',
    deleteAccount: 'Supprimer le compte',
    deletingAccount: 'Suppression du compte…',
    deleteAccountTitle: 'Supprimer ton compte ?',
    deleteAccountMessage: (email) =>
      `Ton compte (${email}) et tout ce qu'il contient sont supprimés définitivement : tes séries, ta photo, ta place dans les défis et les défis que tu organises, pour tous leurs membres. Ce téléphone est aussi vidé. Cette action est irréversible. Exporte d'abord si tu veux une copie.`,
    accountDeleted: 'Compte supprimé',
    accountNotDeleted: 'Compte non supprimé',
    lastError: 'Dernière erreur',
    clear: 'Effacer',
    about: 'À propos',
    requestFeature: 'Proposer une fonctionnalité',
    featureDescription:
      "Qu'est-ce qui rendrait Tally meilleur pour toi ? Ton idée arrive directement chez le développeur.",
    featureIdea: 'Ton idée',
    featurePlaceholder: 'Par exemple : un minuteur de repos entre les séries',
    featureEmail: 'E-mail pour une réponse (facultatif)',
    featureSend: 'Envoyer',
    featureSent: 'Merci ! Ton idée est en route.',
    featureFailed: 'Envoi impossible. Vérifie ta connexion et réessaie.',
  },

  sync: {
    syncing: 'Synchronisation…',
    failed: (error) => `Échec de la synchro : ${error}`,
    lastSynced: (time) => `Dernière synchro à ${time}`,
    waitingFirst: 'En attente de la première synchro',
    syncNow: 'Synchroniser',
    signOut: 'Se déconnecter',
    signedOut: 'Déconnecté',
    signOutTitle: 'Se déconnecter ?',
    signOutMessage:
      'Tes séries restent dans ton compte et quittent ce téléphone. Reconnecte-toi pour les retrouver.',
    signOutUnsynced:
      'Tes dernières séries ne sont pas encore sauvegardées. Vérifie ta connexion, puis réessaie.',
    localOnly: 'Local uniquement',
    localOnlyBody:
      'Tes données restent sur cet appareil. Connecte-toi pour les sauvegarder et les synchroniser entre téléphones.',
    notConfiguredBody:
      "Tes données restent sur cet appareil. La synchro n'est pas configurée dans cette version.",
    signInWithEmail: 'Se connecter par e-mail',
    yourName: 'Ton nom',
    addYourName: 'Ajouter ton nom',
    nameOnLeaderboards: 'Nom au classement',
    shownOnLeaderboards: 'Affiché au classement des défis',
    shownToOthers: 'Visible par les autres au classement des défis.',
    name: 'Nom',
    nameLength: (max) => `De 1 à ${max} caractères`,
    signIn: 'Se connecter',
    signInDescription:
      "On t'envoie un code à usage unique par e-mail. Pas de mot de passe ; ton compte est créé à la première connexion.",
    sendCode: 'Envoyer le code',
    sending: 'Envoi…',
    email: 'E-mail',
    emailInvalid: 'Entre une adresse e-mail valide',
    enterCode: 'Entre ton code',
    codeSent: (email) => `Code envoyé à ${email}. Entre-le ici.`,
    code: 'Code',
    signingIn: 'Connexion…',
    wholeCode: 'Entre le code complet reçu par e-mail',
    codeWrong: 'Ce code est faux ou a expiré. Demandes-en un nouveau.',
    signedInAs: (email) => `Connecté en tant que ${email}`,
    photo: 'Photo de profil',
    addPhoto: 'Ajouter une photo',
    changePhoto: 'Changer la photo',
    choosePhoto: 'Choisir une photo',
    removePhoto: 'Supprimer la photo',
    photoShownTo:
      'Affichée à côté de ton nom dans les classements. Tous les membres de tes défis la voient, y compris dans les défis publics.',
    photoSaved: 'Photo enregistrée',
    photoRemoved: 'Photo supprimée',
    photoUnreadable: "Impossible d'ouvrir cette image. Essaie-en une autre.",
    photoNeedsSignIn: 'Connecte-toi par e-mail pour ajouter une photo.',
    photoNotSaved: 'Photo non enregistrée',
    saving: 'Enregistrement…',
  },

  reminders: {
    title: 'Notifications',
    daily: 'Rappel quotidien',
    time: 'Heure',
    installFirst: "Installe d'abord Tally",
    unsupported: 'Non pris en charge ici',
    denied: 'Bloqué dans les réglages',
    notAllowed: 'Autorise les notifications pour recevoir un rappel',
    enabled: (time) => `Rappel à ${time}`,
    disabled: 'Rappel désactivé',
    pushTitle: "C'est l'heure d'une série",
    pushBody: "Rien d'enregistré aujourd'hui. Une petite série suffit.",
    overtaken: "Quand quelqu'un te dépasse",
    overtakenOn: "On te prévient quand quelqu'un te dépasse",
    overtakenOff: 'Alertes de défi désactivées',
    passedBody: (name, place) =>
      `${name} vient de te dépasser. Tu es ${place} maintenant.`,
    passedBodyAnonymous: (place) =>
      `Quelqu'un vient de te dépasser. Tu es ${place} maintenant.`,
  },

  install: {
    title: "Ajouter Tally à l'écran d'accueil",
    iosBefore: 'Touche',
    iosAfter:
      "Partager, puis « Sur l'écran d'accueil ». S'ouvre en plein écran et marche hors ligne.",
    prompt: "S'ouvre en plein écran comme une app et marche hors ligne.",
    install: 'Installer',
    gotIt: 'Compris',
  },

  changelog: {
    title: 'Nouveautés',
    whatsNew: 'Nouveautés',
    version: (v: string) => `Version ${v}`,
    /** Tag on the release this build is. */
    current: 'Actuelle',
    /** Log-screen notice after an update. */
    updated: (v: string) => `Tally passe en version ${v}`,
    /** Per version, newest first; one sentence per change, as the user sees it. */
    notes: {
      '1.7.0': [
        "Supprime une entrée : touche Aujourd'hui dans l'écran Journal, ou le total d'un jour dans Stats.",
        'Les étirements, la planche et les autres exercices chronométrés ont leurs propres badges pour 1, 10 et 100 heures, et ne comptent plus pour les badges de répétitions.',
        'Nouvelle unité : mètres (m).',
      ],
      '1.6.1': [
        "Touche quelqu'un dans le classement d'un défi pour voir sa photo en grand, en haut de ses statistiques.",
        'Les photos de profil que tu ajoutes désormais sont bien plus nettes.',
      ],
      '1.6.0': [
        "Photos de profil : ajoute la tienne dans Compte. Elle s'affiche à côté de ton nom dans les classements des défis.",
        'Supprime ton compte dans Compte → Données. Tes séries, ta photo et tes défis partent avec.',
        'Propose une fonctionnalité dans Compte → À propos. Ton idée arrive directement chez le développeur.',
      ],
      '1.5.0': [
        '31 badges de succès : 19 nouveaux dans les quatre sections.',
        'Une notification quand quelqu’un te dépasse dans un défi. À activer dans Compte → Notifications.',
        'Le graphique des stats suit le calendrier : semaines du lundi au dimanche, mois à partir du 1er, années à partir de janvier.',
        'Des numéros de version et cette page Nouveautés. Après une mise à jour, l’écran Journal y renvoie une fois.',
      ],
      '1.4.0': [
        'Défis publics : un hôte peut rendre un défi visible par tous, et l’onglet Défis montre ceux à rejoindre.',
        'Objectifs d’équipe : un défi peut fixer un total commun à atteindre ensemble.',
        'Les chargements en arrière-plan qui échouent réessaient discrètement au lieu d’afficher une erreur.',
      ],
      '1.3.0': [
        'Touche un membre dans le classement d’un défi pour voir ses stats, jour par jour.',
      ],
      '1.2.0': [
        'Les stats remontent tout ton historique, avec des barres régulières.',
        'L’« aujourd’hui » d’un défi commence à minuit, heure locale, comme les stats.',
      ],
      '1.1.1': ['Se reconnecter ne double plus les entrées.'],
      '1.1.0': [
        'Six langues de plus : allemand, français, espagnol, italien, néerlandais et portugais. L’app suit ton téléphone ; Compte → Langue permet de choisir.',
        'Un rappel quotidien pour noter tes reps (Compte → Notifications).',
        'Plus proche d’une app native : transitions entre écrans, vibrations, tirer pour actualiser les défis.',
        'Les membres peuvent quitter un défi ; les hôtes peuvent le modifier.',
        'Les exercices fournis suivent la langue de l’app.',
        'Un appui long sur le pavé compte quand même, et la page ne rebondit plus.',
      ],
      '1.0.0': [
        'Note une série en un geste et un nombre. Fonctionne hors ligne.',
        'Stats : heatmap, séries et graphique en barres.',
        'Succès.',
        'Connexion par code reçu par e-mail pour synchroniser entre téléphones.',
        'Défis entre amis : codes d’invitation, classements, dates au choix.',
        'Mode clair et sombre, installation sur l’écran d’accueil, export et import.',
      ],
    },
  },

  offline:
    "Hors ligne · l'enregistrement continue, la synchro reprend au retour du réseau",

  errorBoundary: {
    title: 'Une erreur est survenue',
    body: 'Tes données sont toujours sur ce téléphone. Recharger règle généralement le problème.',
    reload: 'Recharger',
  },

  errors: {
    needServer: 'Les défis ont besoin du serveur Tally',
    couldNotSignIn: 'Connexion impossible',
    otherAccountData:
      "Ce téléphone contient des séries d'un autre compte. Connecte-toi avec cet e-mail, ou supprime toutes les données dans Compte.",
    captchaFailed:
      "Impossible de confirmer que tu n'es pas un robot. Réessaie.",
    localDataNotReady:
      "Les données locales n'étaient pas prêtes à temps. Réessaie.",
    couldNotCreateChallenge: 'Impossible de créer le défi',
    codeCollision: 'Impossible de créer le défi : collision de code',
    couldNotLookUp: 'Impossible de trouver le défi',
    couldNotJoin: 'Impossible de rejoindre',
    couldNotEnd: 'Impossible de terminer le défi',
    couldNotDelete: 'Impossible de supprimer le défi',
    couldNotLeave: 'Impossible de quitter le défi',
    couldNotUpdate: 'Impossible de mettre à jour le défi',
    couldNotLoadChallenges: 'Impossible de charger les défis',
    couldNotLoadPublicChallenges: 'Impossible de charger les défis publics',
    couldNotLoadLeaderboard: 'Impossible de charger le classement',
    couldNotLoadMemberStats: 'Impossible de charger les stats',
    syncNotConfigured: "La synchro n'est pas configurée dans cette version",
    notExportFile: "Ce n'est pas un fichier d'export Tally",
  },
}
