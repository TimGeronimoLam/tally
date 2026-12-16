import type { Messages } from './en.ts'

export const es: Messages = {
  locale: 'es',
  name: 'Español',

  ordinal: (n) => `${n}.º`,

  common: {
    cancel: 'Cancelar',
    save: 'Guardar',
    notNow: 'Ahora no',
    back: 'Atrás',
    dismiss: 'Cerrar',
    delete: 'Eliminar',
    edit: 'Editar',
    loading: 'Cargando…',
    refreshing: 'Actualizando…',
    somethingWentWrong: 'Algo salió mal',
    you: 'Tú',
    newButton: 'Nuevo',
  },

  tabs: {
    log: 'Registro',
    stats: 'Datos',
    challenges: 'Retos',
    achievements: 'Logros',
    account: 'Cuenta',
  },

  units: {
    reps: 'reps',
    sec: 's',
    min: 'min',
    m: 'm',
    km: 'km',
    kg: 'kg',
  },

  defaultExercises: {
    pushups: 'Flexiones',
    squats: 'Sentadillas',
    pullups: 'Dominadas',
    plank: 'Plancha',
  },

  guide: {
    steps: 'Pasos',
    counts: 'Qué cuenta',
    tips: 'Consejos de técnica',
    easier: '¿Demasiado difícil?',
    done: 'Entendido',
    exercises: {
      pushups: {
        title: 'Cómo hacer flexiones',
        summary: 'Pecho, hombros y tríceps, con el core manteniéndote recto.',
        steps: [
          'Apoya las manos en el suelo, algo más abiertas que los hombros.',
          'Lleva los pies atrás hasta que tu cuerpo forme una línea recta de la cabeza a los talones.',
          'Dobla los codos y baja el pecho hasta un puño del suelo. Los codos van hacia atrás, a unos 45°, no hacia los lados.',
          'Empuja el suelo hasta volver a estirar los brazos.',
        ],
        counts:
          'Una repetición: pecho a un puño del suelo y brazos estirados de nuevo.',
        tips: [
          'Aprieta abdomen y glúteos para que la cadera no se hunda ni se levante.',
          'Mira al suelo un poco por delante de las manos para mantener el cuello alineado.',
          'Inspira al bajar y espira al subir.',
        ],
        easier:
          'Apoya las rodillas en el suelo, o las manos en un banco o contra una pared.',
      },
      squats: {
        title: 'Cómo hacer sentadillas',
        summary:
          'Muslos y glúteos, con la espalda y el core manteniéndote erguido.',
        steps: [
          'Ponte de pie con los pies a la anchura de los hombros y las puntas un poco hacia fuera.',
          'Lleva la cadera atrás y dobla las rodillas, como si te sentaras en una silla detrás de ti.',
          'Baja hasta que los muslos queden paralelos al suelo, con el pecho arriba y los talones apoyados.',
          'Empuja con todo el pie para volver a ponerte bien recto.',
        ],
        counts:
          'Una repetición: muslos al menos paralelos al suelo y de vuelta de pie.',
        tips: [
          'Las rodillas apuntan hacia donde apuntan los pies, sin irse hacia dentro.',
          'Mantén el peso en el centro del pie para que los talones no se levanten.',
          'Estira los brazos hacia delante si te ayuda a mantener el equilibrio.',
        ],
        easier: 'Siéntate en una silla o un banco y vuelve a levantarte.',
      },
      pullups: {
        title: 'Cómo hacer dominadas',
        summary: 'Espalda, hombros y brazos: tiras de todo tu peso.',
        steps: [
          'Agarra la barra con las palmas hacia delante, las manos algo más abiertas que los hombros.',
          'Cuélgate con los brazos estirados y baja los hombros, lejos de las orejas.',
          'Tira de los codos hacia las costillas hasta que la barbilla pase la barra.',
          'Baja despacio hasta estirar los brazos.',
        ],
        counts:
          'Una repetición: de brazos estirados a barbilla por encima de la barra.',
        tips: [
          'Sin balancearte ni patalear: piernas quietas y abdomen firme.',
          'Sube con el pecho hacia la barra, no con la barbilla.',
          'Bajar despacio también da fuerza, así que no te dejes caer.',
        ],
        easier:
          'Pasa una banda elástica por la barra para que te ayude, o salta arriba y baja despacio.',
      },
      plank: {
        title: 'Cómo hacer la plancha',
        summary:
          'Todo el core, en estático: abdomen, espalda, hombros y glúteos.',
        steps: [
          'Apoya los antebrazos en el suelo, con los codos justo debajo de los hombros.',
          'Lleva los pies atrás, apoyando las puntas.',
          'Eleva el cuerpo hasta formar una línea recta de la cabeza a los talones.',
          'Aguanta: aprieta abdomen y glúteos y sigue respirando.',
        ],
        counts:
          'El tiempo cuenta mientras tu cuerpo siga recto. Para cuando la cadera empiece a hundirse.',
        tips: [
          'Mantén la cadera alineada: ni hundida ni levantada hacia el techo.',
          'Empuja el suelo con los antebrazos para que la parte alta de la espalda no se hunda.',
          'Mira al suelo entre las manos para mantener el cuello largo.',
        ],
        easier:
          'Apoya las rodillas, manteniendo una línea recta de la cabeza a las rodillas.',
      },
    },
  },

  log: {
    title: 'Registro',
    addExerciseHint: 'Añade un ejercicio para empezar.',
    today: 'Hoy',
    logButton: 'Registrar',
    undo: 'Deshacer',
    logged: (amount, unit) => `${amount} ${unit} registradas`,
    amountLabel: (name, unit) => (unit ? `${unit} ${name}` : name),
    achievementUnlocked: (title) => `Logro desbloqueado: ${title}`,
    tapAgainToEdit: 'Toca otra vez para editar',
    addExercise: 'Añadir ejercicio',
    keypadDelete: 'Borrar',
  },

  exerciseSheet: {
    newTitle: 'Nuevo ejercicio',
    editTitle: 'Editar ejercicio',
    name: 'Nombre',
    namePlaceholder: 'p. ej. Burpees',
    unit: 'Unidad',
    archive: 'Archivar',
    archived: (name) => `${name} archivado`,
  },

  entries: {
    delete: (amount, unit, time) => `Eliminar ${amount} ${unit} a las ${time}`,
    undo: (amount, unit, time) =>
      `Deshacer la eliminación de ${amount} ${unit} a las ${time}`,
    deleted: (amount, unit) => `${amount} ${unit} eliminadas`,
    couldNotDelete: 'No se pudo eliminar. Inténtalo de nuevo.',
    couldNotUndo: 'No se pudo deshacer. Inténtalo de nuevo.',
    restored: (amount, unit) => `${amount} ${unit} restauradas`,
    empty: 'Nada registrado este día.',
    show: 'Ver registros',
  },

  stats: {
    title: 'Datos',
    since: (month) => `Desde ${month}`,
    exercise: 'Ejercicio',
    all: 'Todos',
    total: 'total',
    today: 'Hoy',
    yesterday: 'Ayer',
    currentStreak: 'Racha actual',
    longest: 'Más larga',
    days: 'días',
    thisWeek: 'Esta semana',
    allTime: 'Total',
    bestDay: 'Mejor día',
    dailyAvg: 'Media diaria',
    perDay: 'Por día',
    perMonth: 'Por mes',
    range: 'Periodo',
    rangeWeek: 'Semana',
    rangeMonth: 'Mes',
    rangeYear: 'Año',
    earlier: 'Antes',
    later: 'Después',
    perDayChart: (unit, period) => `${unit} por día, ${period}`,
    perMonthChart: (unit, period) => `${unit} por mes, ${period}`,
    cellLabel: (date, total, unit) => `${date}: ${total} ${unit}`,
    heatmapHint: 'Toca un día para ver su total',
    less: 'Menos',
    more: 'Más',
  },

  achievements: {
    title: 'Logros',
    meta: (unlocked, total) => `${unlocked} de ${total}`,
    locked: '(bloqueado)',
    sections: {
      milestones: 'Hitos',
      streaks: 'Rachas',
      consistency: 'Constancia',
      social: 'Social',
    },
    reps: {
      title: (total) => `${total} reps`,
      description: (total) => `Registrar ${total} en total`,
      progress: (sofar) => `${sofar} hasta ahora`,
    },
    time: {
      title: (hours) => (hours === 1 ? '1 hora' : `${hours} horas`),
      description: (hours) =>
        `Registrar ${hours} h de ejercicios por tiempo, como estiramientos`,
      progress: (minutes, hours) =>
        minutes < 60 ? `${minutes} min hasta ahora` : `${hours} h hasta ahora`,
    },
    streak: {
      title: (days) => `Racha de ${days} días`,
      description: (days) => `Registrar ${days} días seguidos`,
      progress: (best) => `${best} como máximo`,
    },
    fullMonth: {
      title: 'Mes completo',
      description: 'Registrar cada día de un mes',
    },
    earlyBird: {
      title: 'Madrugador',
      description: '10 registros antes de las 7',
      progress: (n) => `${n} de 10 antes de las 7`,
    },
    variety: {
      title: 'Variedad',
      description: 'Seguir 5 ejercicios',
      progress: (n) => `${n} de 5 ejercicios`,
    },
    firstChallenge: { title: 'Primer reto', description: 'Unirse a un reto' },
    challengeWon: { title: 'Reto ganado', description: 'Terminar primero' },
    host: { title: 'Anfitrión', description: 'Crear un reto' },
    firstLog: {
      title: 'Primer registro',
      description: 'Registra tu primera serie',
    },
    bigDay: {
      title: (total) => `${total} en un día`,
      description: (total) => `Registrar ${total} en un solo día`,
      progress: (best) => `${best} en tu mejor día`,
    },
    bigSet: {
      title: (amount) => `Serie de ${amount}`,
      description: (amount) => `Registrar ${amount} de una vez`,
      progress: (best) => `${best} en tu mayor serie`,
    },
    comeback: {
      title: 'Regreso',
      description: 'Volver a registrar tras un mes de pausa',
    },
    nightOwl: {
      title: 'Noctámbulo',
      description: '10 registros después de las 22',
      progress: (n) => `${n} de 10 después de las 22`,
    },
    weekends: {
      title: 'Guerrero del finde',
      description: 'Registrar en 10 días de fin de semana',
      progress: (n) => `${n} de 10 días de fin de semana`,
    },
    collector: {
      title: 'Coleccionista',
      description: 'Seguir 10 ejercicios',
      progress: (n) => `${n} de 10 ejercicios`,
    },
    activeDays: {
      title: (days) => `${days} días activos`,
      description: (days) => `Registrar en ${days} días distintos`,
      progress: (n, days) => `${n} de ${days} días`,
    },
    busyDay: {
      title: 'Día intenso',
      description: '10 series en un día',
      progress: (best) => `${best} series como máximo`,
    },
    oneYear: {
      title: 'Un año',
      description: 'Registrar un año después de tu primera entrada',
    },
    challenges: {
      title: (n) => `${n} retos`,
      description: (n) => `Unirse a ${n} retos`,
      progress: (sofar, n) => `${sofar} de ${n} retos`,
    },
    hosted: {
      title: 'Anfitrión habitual',
      description: 'Crear 3 retos',
      progress: (n) => `${n} de 3 creados`,
    },
    wins: {
      title: 'Campeón',
      description: 'Ganar 3 retos',
      progress: (n) => `${n} de 3 ganados`,
    },
  },

  challenges: {
    title: 'Retos',
    codeLabel: 'Código del reto',
    codePlaceholder: 'Escribe un código, p. ej. 7K2QXY',
    join: 'Unirse',
    codeFormat: 'Los códigos tienen 6 letras o cifras',
    notConfigured:
      'Los retos necesitan el servidor de Tally, que no está configurado en esta versión.',
    active: 'Activos',
    past: 'Pasados',
    noneActive:
      'No hay retos activos. Crea uno con Nuevo o escribe arriba el código de un amigo.',
    publicSection: 'Públicos',
    nonePublic:
      'Ahora no hay retos públicos. Activa Público al crear uno para mostrarlo aquí.',
    won: 'Ganado',
    placing: (rank, members) => `${rank} de ${members}`,
    more: (n) => `${n} más`,
    progressToGoal: 'Progreso hacia la meta',
    reached: 'Meta alcanzada',
    missed: 'Meta no alcanzada',
    team: 'Equipo',
    teamProgress: 'Progreso del equipo',
    today: (delta) => `+${delta} hoy`,
    youSuffix: '(tú)',
    goalType: { most_reps: 'Más reps', first_to: 'Primero en', team: 'Juntos' },
    subtitle: {
      mostReps: 'Más reps',
      firstTo: (goal) => `Primero en ${goal}`,
      team: (goal) => `Juntos a ${goal}`,
      ended: (date) => `terminó el ${date}`,
      starts: (date) => `empieza el ${date}`,
      people: (n) => `${n} ${n === 1 ? 'persona' : 'personas'}`,
      daysLeft: (n) => `${n === 1 ? 'queda 1 día' : `quedan ${n} días`}`,
    },
  },

  challengeDetail: {
    title: 'Reto',
    backLabel: 'Volver a retos',
    notOnList: 'Este reto no está en tu lista.',
    share: 'Compartir reto',
    shareTitle: (name) => `Únete a ${name} en Tally`,
    shareText: (name, code) =>
      `Únete a mi reto «${name}» con el código ${code}`,
    linkCopied: 'Enlace copiado',
    couldNotShare: 'No se pudo compartir',
    firstToWins: (goal) => `Gana el primero en llegar a ${goal}`,
    teamGoal: (goal) => `Juntos hasta ${goal}`,
    mostRepsWins: 'Ganan las reps',
    ended: 'Terminado',
    startsIn: 'Empieza en',
    daysLeft: 'Días restantes',
    yourUnit: (unit) => `Tus ${unit}`,
    toGoal: 'Hasta la meta',
    lead: 'Ventaja',
    toFirst: 'Hasta el 1.º',
    leaderboard: 'Clasificación',
    contributions: 'Aportes',
    teamPerDay: (n, unit) => `Faltan ${n} ${unit} al día`,
    teamReached: 'Meta alcanzada juntos',
    host: 'Anfitrión',
    endNow: 'Terminar el reto ahora',
    deleteChallenge: 'Eliminar reto',
    logExercise: (exercise) => `Registrar ${exercise}`,
    endTitle: '¿Terminar el reto ahora?',
    endMessage: (name) =>
      `«${name}» se cierra ahora mismo para todos. Los totales actuales pasan a ser la clasificación final. Esto no se puede deshacer.`,
    ending: 'Terminando…',
    endConfirm: 'Terminar reto',
    endedToast: 'Reto terminado. La clasificación final está lista.',
    couldNotEnd: 'No se pudo terminar',
    deleteTitle: '¿Eliminar el reto?',
    deleteMessage: (name, members) =>
      `«${name}» y su clasificación se eliminan para ${members === 1 ? 'su único miembro' : `los ${members} miembros`}. Cada uno conserva sus reps registradas. Esto no se puede deshacer.`,
    deleting: 'Eliminando…',
    deletedToast: 'Reto eliminado',
    couldNotDelete: 'No se pudo eliminar',
    editChallenge: 'Editar reto',
    leaveChallenge: 'Salir del reto',
    leaveTitle: '¿Salir del reto?',
    leaveMessage: (name, code) =>
      `Desapareces de la clasificación de «${name}». Tus reps registradas siguen siendo tuyas. Para volver, únete de nuevo con el código ${code}.`,
    leaving: 'Saliendo…',
    leftToast: 'Has salido del reto',
    couldNotLeave: 'No se pudo salir',
    inviteCode: 'Código de invitación',
    copy: 'Copiar',
    shareLink: 'Compartir enlace',
    codeCopied: 'Código copiado',
    couldNotCopy: 'No se pudo copiar',
  },

  memberStats: {
    title: 'Miembro',
    backLabel: 'Volver al reto',
    notInChallenge: 'Esta persona ya no está en el reto.',
    total: (unit) => `Total de ${unit}`,
    finalStreak: 'Racha final',
    activeDays: 'Días activos',
    ofDays: (n) => `de ${n}`,
    startsOn: (date) =>
      `El reto empieza el ${date}. Las estadísticas aparecerán entonces.`,
  },

  newChallenge: {
    title: 'Nuevo reto',
    exercise: 'Ejercicio',
    createExercise: (name) => `+ Crear ${name}`,
    name: 'Nombre',
    namePlaceholder: 'p. ej. Flexiones de octubre',
    defaultTitle: (month, exercise) => `${exercise} de ${month}`,
    goal: 'Meta',
    goalType: 'Tipo de meta',
    target: (unit) => `Objetivo (${unit})`,
    targetPlaceholder: 'p. ej. 1000',
    teamTarget: (unit) => `Meta común (${unit})`,
    teamHint: 'Todo lo que registran los miembros suma a un solo total.',
    duration: 'Duración',
    durations: {
      '3d': '3 días',
      '1w': '1 semana',
      '1m': '1 mes',
      custom: 'Personalizada',
    },
    starts: 'Empieza',
    ends: 'Termina',
    customHint: 'Va desde el inicio del primer día hasta el final del último.',
    customInvalid:
      'Elige una fecha de fin de hoy o posterior, después del inicio.',
    yourName: 'Tu nombre en la clasificación',
    namePlaceholderPerson: 'p. ej. Tim',
    creating: 'Creando…',
    create: 'Crear reto',
    createdToast: 'Reto creado. ¡Comparte el código!',
    couldNotCreate: 'No se pudo crear',
    public: 'Público',
    publicHint:
      'Aparece en Retos, así que cualquiera puede encontrarlo y unirse.',
    keepChallengesHint:
      'Añade un correo en Cuenta para conservar tus retos si cambias de móvil',
  },

  editChallenge: {
    title: 'Editar reto',
    backLabel: 'Volver al reto',
    appliesToEveryone: 'Los cambios se aplican a todos',
    save: 'Guardar cambios',
    saving: 'Guardando…',
    savedToast: 'Reto actualizado',
    couldNotSave: 'No se pudo guardar',
    notEditable:
      'Solo el anfitrión puede editar un reto, y solo antes de que termine.',
  },

  join: {
    lookingUp: (code) => `Buscando ${code}…`,
    notFound: 'No se encontró el reto',
    noMatch: (code) =>
      `Nada coincide con el código ${code}. Compruébalo con quien lo compartió.`,
    backToChallenges: 'Volver a retos',
    haveOnHomeScreen: '¿Tienes Tally en la pantalla de inicio?',
    openedInBrowser: (code) =>
      `Este enlace se abrió en el navegador. Abre la app, ve a Retos y escribe allí el código ${code}.`,
    copyCode: 'Copiar código',
    updateName: 'Cambiar tu nombre',
    joinTitle: 'Unirse al reto',
    everySetCounts: (exercise) =>
      `Cada serie de ${exercise} que registres en este móvil cuenta.`,
    nameLabel: 'Nombre en la clasificación',
    joining: 'Uniéndote…',
    joinButton: 'Unirse al reto',
    youreIn: (name) => `Ya estás dentro: ${name}`,
    couldNotJoin: 'No se pudo unir',
    switchingPhones: '¿Cambiarás de móvil más adelante?',
    signInToKeep:
      'Inicia sesión para conservar tu puesto y sincronizar tus reps.',
    signIn: 'Iniciar sesión',
  },

  account: {
    title: 'Cuenta',
    appearance: 'Apariencia',
    theme: 'Tema',
    themes: { system: 'Sistema', light: 'Claro', dark: 'Oscuro' },
    language: 'Idioma',
    languageSystem: 'Sistema',
    languageSystemDetail: (name) => `Sistema (${name})`,
    exercises: 'Ejercicios',
    addExercise: 'Añadir ejercicio',
    archived: 'Archivados',
    restore: 'Restaurar',
    data: 'Datos',
    exportJson: 'Exportar JSON',
    entries: (n) => `${n} registros`,
    import: 'Importar',
    imported: (n) => `${n} registros importados`,
    importFailed: 'Error al importar',
    deleteAll: 'Eliminar todos los datos',
    deleteAllTitle: '¿Eliminar todos los datos?',
    deleteAllMessage:
      'Se eliminarán todos los ejercicios y registros de este dispositivo. Esto no se puede deshacer. Exporta antes si quieres una copia.',
    deleteEverything: 'Eliminar todo',
    allDeleted: 'Todos los datos eliminados',
    deleteAccount: 'Eliminar cuenta',
    deletingAccount: 'Eliminando cuenta…',
    deleteAccountTitle: '¿Eliminar tu cuenta?',
    deleteAccountMessage: (email) =>
      `Tu cuenta (${email}) y todo lo que contiene se eliminan para siempre: tus series, tu foto, tu puesto en los retos y los retos que organizas, para todos sus miembros. Este móvil también se vacía. No se puede deshacer. Exporta antes si quieres una copia.`,
    accountDeleted: 'Cuenta eliminada',
    accountNotDeleted: 'Cuenta no eliminada',
    lastError: 'Último error',
    clear: 'Borrar',
    about: 'Acerca de',
    requestFeature: 'Sugerir una función',
    featureDescription:
      '¿Qué haría Tally mejor para ti? Tu idea llega directamente al desarrollador.',
    featureIdea: 'Tu idea',
    featurePlaceholder: 'Por ejemplo: un temporizador de descanso entre series',
    featureEmail: 'Correo para responderte (opcional)',
    featureSend: 'Enviar',
    featureSent: '¡Gracias! Tu idea está en camino.',
    featureFailed:
      'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.',
  },

  sync: {
    syncing: 'Sincronizando…',
    failed: (error) => `Error de sincronización: ${error}`,
    lastSynced: (time) => `Última sincronización ${time}`,
    waitingFirst: 'Esperando la primera sincronización',
    syncNow: 'Sincronizar ahora',
    signOut: 'Cerrar sesión',
    signedOut: 'Sesión cerrada',
    signOutTitle: '¿Cerrar sesión?',
    signOutMessage:
      'Tus series siguen en tu cuenta y desaparecen de este móvil. Vuelve a iniciar sesión para recuperarlas.',
    signOutUnsynced:
      'Tus últimas series aún no están guardadas. Comprueba tu conexión e inténtalo de nuevo.',
    localOnly: 'Solo local',
    localOnlyBody:
      'Tus datos están en este dispositivo. Inicia sesión para hacer copia y sincronizar entre móviles.',
    notConfiguredBody:
      'Tus datos están en este dispositivo. La sincronización no está configurada en esta versión.',
    signInWithEmail: 'Iniciar sesión con correo',
    yourName: 'Tu nombre',
    addYourName: 'Añade tu nombre',
    nameOnLeaderboards: 'Nombre en las clasificaciones',
    shownOnLeaderboards: 'Se muestra en las clasificaciones de los retos',
    shownToOthers: 'Lo verán los demás en las clasificaciones de los retos.',
    name: 'Nombre',
    nameLength: (max) => `Usa de 1 a ${max} caracteres`,
    signIn: 'Iniciar sesión',
    signInDescription:
      'Te enviaremos un código de un solo uso por correo. Sin contraseña; la cuenta se crea la primera vez.',
    sendCode: 'Enviar código',
    sending: 'Enviando…',
    email: 'Correo',
    emailInvalid: 'Escribe un correo válido',
    enterCode: 'Escribe tu código',
    codeSent: (email) => `Enviamos un código a ${email}. Escríbelo aquí.`,
    code: 'Código',
    signingIn: 'Iniciando sesión…',
    wholeCode: 'Escribe el código completo del correo',
    codeWrong: 'El código es incorrecto o ha caducado. Pide uno nuevo.',
    signedInAs: (email) => `Sesión iniciada como ${email}`,
    photo: 'Foto de perfil',
    addPhoto: 'Añadir foto',
    changePhoto: 'Cambiar foto',
    choosePhoto: 'Elegir foto',
    removePhoto: 'Quitar foto',
    photoShownTo:
      'Se muestra junto a tu nombre en las clasificaciones. Todos en tus retos pueden verla, también en los públicos.',
    photoSaved: 'Foto guardada',
    photoRemoved: 'Foto quitada',
    photoUnreadable: 'No se puede abrir esa imagen. Prueba con otra.',
    photoNeedsSignIn: 'Inicia sesión con tu correo para añadir una foto.',
    photoNotSaved: 'Foto no guardada',
    saving: 'Guardando…',
  },

  reminders: {
    title: 'Notificaciones',
    daily: 'Recordatorio diario',
    time: 'Hora',
    installFirst: 'Instala Tally primero',
    unsupported: 'No compatible aquí',
    denied: 'Bloqueado en los ajustes',
    notAllowed: 'Permite las notificaciones para recibir un recordatorio',
    enabled: (time) => `Recordatorio a las ${time}`,
    disabled: 'Recordatorio desactivado',
    pushTitle: 'Hora de una serie',
    pushBody: 'Hoy aún no has registrado nada. Una serie rápida cuenta.',
    overtaken: 'Cuando alguien te adelanta',
    overtakenOn: 'Te avisaremos cuando alguien te adelante',
    overtakenOff: 'Avisos de retos desactivados',
    passedBody: (name, place) =>
      `${name} acaba de adelantarte. Ahora vas ${place}.`,
    passedBodyAnonymous: (place) =>
      `Alguien acaba de adelantarte. Ahora vas ${place}.`,
  },

  install: {
    title: 'Añade Tally a la pantalla de inicio',
    iosBefore: 'Toca',
    iosAfter:
      'Compartir y luego «Añadir a pantalla de inicio». Se abre a pantalla completa y funciona sin conexión.',
    prompt: 'Se abre a pantalla completa como una app y funciona sin conexión.',
    install: 'Instalar',
    gotIt: 'Entendido',
  },

  changelog: {
    title: 'Novedades',
    whatsNew: 'Novedades',
    version: (v: string) => `Versión ${v}`,
    /** Tag on the release this build is. */
    current: 'Actual',
    /** Log-screen notice after an update. */
    updated: (v: string) => `Tally se ha actualizado a la ${v}`,
    /** Per version, newest first; one sentence per change, as the user sees it. */
    notes: {
      '1.7.0': [
        'Borra un registro: toca Hoy en la pantalla Registro, o el total de un día en Datos.',
        'Los estiramientos, la plancha y otros ejercicios por tiempo tienen sus propias insignias de 1, 10 y 100 horas, y ya no cuentan para las insignias de repeticiones.',
        'Nueva unidad: metros (m).',
      ],
      '1.6.1': [
        'Toca a alguien en la clasificación de un reto para ver su foto en grande, encima de sus estadísticas.',
        'Las fotos de perfil que subas a partir de ahora se ven mucho más nítidas.',
      ],
      '1.6.0': [
        'Fotos de perfil: añade una en Cuenta. Aparece junto a tu nombre en las clasificaciones de los retos.',
        'Elimina tu cuenta en Cuenta → Datos. Tus series, tu foto y tus retos se van con ella.',
        'Sugiere una función en Cuenta → Acerca de. Tu idea llega directamente al desarrollador.',
      ],
      '1.5.0': [
        '31 insignias de logros: 19 nuevas en las cuatro secciones.',
        'Un aviso cuando alguien te adelanta en un reto. Actívalo en Cuenta → Notificaciones.',
        'La gráfica de datos sigue el calendario: semanas de lunes a domingo, meses desde el día 1, años desde enero.',
        'Números de versión y esta página de novedades. Tras una actualización, la pantalla Registro te la señala una vez.',
      ],
      '1.4.0': [
        'Retos públicos: un anfitrión puede hacer visible un reto para todos, y la pestaña Retos muestra los abiertos para unirse.',
        'Metas de equipo: un reto puede fijar un total compartido que alcanzar entre todos.',
        'Las cargas en segundo plano que fallan se reintentan en silencio en vez de mostrar un error.',
      ],
      '1.3.0': [
        'Toca a un miembro en la clasificación de un reto para ver sus datos en él, día a día.',
      ],
      '1.2.0': [
        'Los datos llegan hasta el inicio de tu historial, con barras uniformes.',
        'El «hoy» de un reto empieza a medianoche, hora local, como en los datos.',
      ],
      '1.1.1': ['Volver a iniciar sesión ya no duplica las entradas.'],
      '1.1.0': [
        'Seis idiomas más: alemán, francés, español, italiano, neerlandés y portugués. La app sigue a tu teléfono; Cuenta → Idioma lo cambia.',
        'Un recordatorio diario para registrar tus repeticiones (Cuenta → Notificaciones).',
        'Más sensación de app nativa: transiciones entre pantallas, vibración, tirar para actualizar en los retos.',
        'Los miembros pueden salir de un reto; los anfitriones pueden editarlo.',
        'Los ejercicios incluidos siguen el idioma de la app.',
        'Una pulsación larga en el teclado sigue contando, y la página ya no rebota.',
      ],
      '1.0.0': [
        'Registra una serie con un toque y un número. Funciona sin conexión.',
        'Datos: mapa de calor, rachas y gráfica de barras.',
        'Logros.',
        'Inicia sesión con un código por correo para sincronizar entre teléfonos.',
        'Retos con amigos: códigos de invitación, clasificaciones, fechas a medida.',
        'Modo claro y oscuro, instalación en la pantalla de inicio, exportar e importar.',
      ],
    },
  },

  offline:
    'Sin conexión · puedes seguir registrando, la sincronización se reanuda al volver',

  errorBoundary: {
    title: 'Algo salió mal',
    body: 'Tus datos siguen en este móvil. Recargar suele arreglarlo.',
    reload: 'Recargar',
  },

  errors: {
    needServer: 'Los retos necesitan el servidor de Tally',
    couldNotSignIn: 'No se pudo iniciar sesión',
    otherAccountData:
      'Este móvil tiene series de otra cuenta. Inicia sesión con ese correo o borra todos los datos en Cuenta.',
    captchaFailed:
      'No se pudo confirmar que eres una persona. Inténtalo de nuevo.',
    localDataNotReady:
      'Los datos locales no estuvieron listos a tiempo. Inténtalo de nuevo.',
    couldNotCreateChallenge: 'No se pudo crear el reto',
    codeCollision: 'No se pudo crear el reto: colisión de código',
    couldNotLookUp: 'No se pudo buscar el reto',
    couldNotJoin: 'No se pudo unir',
    couldNotEnd: 'No se pudo terminar el reto',
    couldNotDelete: 'No se pudo eliminar el reto',
    couldNotLeave: 'No se pudo salir del reto',
    couldNotUpdate: 'No se pudo actualizar el reto',
    couldNotLoadChallenges: 'No se pudieron cargar los retos',
    couldNotLoadPublicChallenges: 'No se pudieron cargar los retos públicos',
    couldNotLoadLeaderboard: 'No se pudo cargar la clasificación',
    couldNotLoadMemberStats: 'No se pudieron cargar las estadísticas',
    syncNotConfigured: 'La sincronización no está configurada en esta versión',
    notExportFile: 'No es un archivo de exportación de Tally',
  },
}
