import type { Messages } from './en.ts'

export const pt: Messages = {
  locale: 'pt',
  name: 'Português',

  ordinal: (n) => `${n}º`,

  common: {
    cancel: 'Cancelar',
    save: 'Guardar',
    notNow: 'Agora não',
    back: 'Voltar',
    dismiss: 'Fechar',
    delete: 'Eliminar',
    edit: 'Editar',
    loading: 'A carregar…',
    refreshing: 'A atualizar…',
    somethingWentWrong: 'Algo correu mal',
    you: 'Tu',
    newButton: 'Novo',
  },

  tabs: {
    log: 'Registo',
    stats: 'Dados',
    challenges: 'Desafios',
    achievements: 'Conquistas',
    account: 'Conta',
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
    pushups: 'Flexões',
    squats: 'Agachamentos',
    pullups: 'Elevações',
    plank: 'Prancha',
  },

  guide: {
    steps: 'Passos',
    counts: 'O que conta',
    tips: 'Dicas de técnica',
    easier: 'Difícil demais?',
    done: 'Percebi',
    exercises: {
      pushups: {
        title: 'Como fazer flexões',
        summary: 'Peito, ombros e tríceps, com o core a manter-te direito.',
        steps: [
          'Apoia as mãos no chão, um pouco mais afastadas do que os ombros.',
          'Leva os pés para trás até o corpo formar uma linha reta da cabeça aos calcanhares.',
          'Dobra os cotovelos e desce o peito até um punho do chão. Os cotovelos vão para trás, a cerca de 45°, não para os lados.',
          'Empurra o chão até voltares a ter os braços esticados.',
        ],
        counts:
          'Uma repetição: peito a um punho do chão e braços de novo esticados.',
        tips: [
          'Contrai o abdómen e os glúteos para a anca não descair nem subir.',
          'Olha para o chão um pouco à frente das mãos para manter o pescoço alinhado.',
          'Inspira a descer, expira a subir.',
        ],
        easier:
          'Apoia os joelhos no chão, ou as mãos num banco ou numa parede.',
      },
      squats: {
        title: 'Como fazer agachamentos',
        summary: 'Coxas e glúteos, com as costas e o core a manter-te direito.',
        steps: [
          'Fica de pé com os pés à largura dos ombros e as pontas um pouco para fora.',
          'Leva a anca para trás e dobra os joelhos, como se te sentasses numa cadeira atrás de ti.',
          'Desce até as coxas ficarem paralelas ao chão, peito para cima e calcanhares no chão.',
          'Empurra com o pé todo para voltares a ficar bem direito.',
        ],
        counts:
          'Uma repetição: coxas pelo menos paralelas ao chão e de volta de pé.',
        tips: [
          'Os joelhos apontam na mesma direção que os pés, sem caírem para dentro.',
          'Mantém o peso no meio do pé para os calcanhares não levantarem.',
          'Estica os braços para a frente se te ajudar no equilíbrio.',
        ],
        easier: 'Senta-te numa cadeira ou num banco e volta a levantar-te.',
      },
      pullups: {
        title: 'Como fazer elevações',
        summary: 'Costas, ombros e braços: puxas todo o teu peso.',
        steps: [
          'Agarra a barra com as palmas para a frente, as mãos um pouco mais afastadas do que os ombros.',
          'Fica pendurado com os braços esticados e baixa os ombros, longe das orelhas.',
          'Puxa os cotovelos em direção às costelas até o queixo passar a barra.',
          'Desce devagar até os braços ficarem esticados.',
        ],
        counts:
          'Uma repetição: de braços esticados até ao queixo acima da barra.',
        tips: [
          'Sem balanço nem pontapés: pernas paradas e abdómen firme.',
          'Sobe com o peito em direção à barra, não com o queixo.',
          'Descer devagar também dá força, por isso não te deixes cair.',
        ],
        easier:
          'Passa uma banda elástica pela barra para te aliviar o peso, ou salta para cima e desce devagar.',
      },
      plank: {
        title: 'Como fazer a prancha',
        summary:
          'Todo o core, em isometria: abdómen, costas, ombros e glúteos.',
        steps: [
          'Apoia os antebraços no chão, com os cotovelos mesmo debaixo dos ombros.',
          'Leva os pés para trás, com as pontas no chão.',
          'Levanta o corpo até formar uma linha reta da cabeça aos calcanhares.',
          'Aguenta: contrai o abdómen e os glúteos e continua a respirar.',
        ],
        counts:
          'O tempo conta enquanto o corpo estiver em linha reta. Para quando a anca começar a descair.',
        tips: [
          'Mantém a anca alinhada: nem descaída nem levantada em direção ao teto.',
          'Empurra o chão com os antebraços para a parte de cima das costas não afundar.',
          'Olha para o chão entre as mãos para manter o pescoço comprido.',
        ],
        easier:
          'Apoia os joelhos, mantendo uma linha reta da cabeça aos joelhos.',
      },
    },
  },

  log: {
    title: 'Registo',
    addExerciseHint: 'Adiciona um exercício para começar.',
    today: 'Hoje',
    logButton: 'Registar',
    undo: 'Anular',
    logged: (amount, unit) => `${amount} ${unit} registadas`,
    amountLabel: (name, unit) => (unit ? `${unit} ${name}` : name),
    achievementUnlocked: (title) => `Conquista desbloqueada: ${title}`,
    tapAgainToEdit: 'Toca outra vez para editar',
    addExercise: 'Adicionar exercício',
    keypadDelete: 'Apagar',
  },

  exerciseSheet: {
    newTitle: 'Novo exercício',
    editTitle: 'Editar exercício',
    name: 'Nome',
    namePlaceholder: 'p. ex. Burpees',
    unit: 'Unidade',
    archive: 'Arquivar',
    archived: (name) => `${name} arquivado`,
  },

  entries: {
    delete: (amount, unit, time) => `Apagar ${amount} ${unit} às ${time}`,
    undo: (amount, unit, time) => `Anular apagar ${amount} ${unit} às ${time}`,
    deleted: (amount, unit) => `${amount} ${unit} apagadas`,
    couldNotDelete: 'Não foi possível apagar. Tente novamente.',
    couldNotUndo: 'Não foi possível anular. Tente novamente.',
    restored: (amount, unit) => `${amount} ${unit} repostas`,
    empty: 'Nada registado neste dia.',
    show: 'Ver registos',
  },

  stats: {
    title: 'Dados',
    since: (month) => `Desde ${month}`,
    exercise: 'Exercício',
    all: 'Todos',
    total: 'total',
    today: 'Hoje',
    yesterday: 'Ontem',
    currentStreak: 'Sequência atual',
    longest: 'Mais longa',
    days: 'dias',
    thisWeek: 'Esta semana',
    allTime: 'Total',
    bestDay: 'Melhor dia',
    dailyAvg: 'Média diária',
    perDay: 'Por dia',
    perMonth: 'Por mês',
    range: 'Período',
    rangeWeek: 'Semana',
    rangeMonth: 'Mês',
    rangeYear: 'Ano',
    earlier: 'Antes',
    later: 'Depois',
    perDayChart: (unit, period) => `${unit} por dia, ${period}`,
    perMonthChart: (unit, period) => `${unit} por mês, ${period}`,
    cellLabel: (date, total, unit) => `${date}: ${total} ${unit}`,
    heatmapHint: 'Toca num dia para ver o total',
    less: 'Menos',
    more: 'Mais',
  },

  achievements: {
    title: 'Conquistas',
    meta: (unlocked, total) => `${unlocked} de ${total}`,
    locked: '(bloqueado)',
    sections: {
      milestones: 'Marcos',
      streaks: 'Sequências',
      consistency: 'Regularidade',
      social: 'Social',
    },
    reps: {
      title: (total) => `${total} reps`,
      description: (total) => `Registar ${total} no total`,
      progress: (sofar) => `${sofar} até agora`,
    },
    time: {
      title: (hours) => (hours === 1 ? '1 hora' : `${hours} horas`),
      description: (hours) =>
        `Registar ${hours} h de exercícios por tempo, como alongamentos`,
      progress: (minutes, hours) =>
        minutes < 60 ? `${minutes} min até agora` : `${hours} h até agora`,
    },
    streak: {
      title: (days) => `Sequência de ${days} dias`,
      description: (days) => `Registar ${days} dias seguidos`,
      progress: (best) => `${best} no máximo`,
    },
    fullMonth: {
      title: 'Mês completo',
      description: 'Registar todos os dias de um mês',
    },
    earlyBird: {
      title: 'Madrugador',
      description: '10 registos antes das 7h',
      progress: (n) => `${n} de 10 antes das 7h`,
    },
    variety: {
      title: 'Variedade',
      description: 'Acompanhar 5 exercícios',
      progress: (n) => `${n} de 5 exercícios`,
    },
    firstChallenge: {
      title: 'Primeiro desafio',
      description: 'Entrar num desafio',
    },
    challengeWon: { title: 'Desafio ganho', description: 'Acabar em primeiro' },
    host: { title: 'Anfitrião', description: 'Criar um desafio' },
    firstLog: {
      title: 'Primeiro registo',
      description: 'Regista a tua primeira série',
    },
    bigDay: {
      title: (total) => `${total} num dia`,
      description: (total) => `Registar ${total} num único dia`,
      progress: (best) => `${best} no melhor dia`,
    },
    bigSet: {
      title: (amount) => `Série de ${amount}`,
      description: (amount) => `Registar ${amount} de uma vez`,
      progress: (best) => `${best} na maior série`,
    },
    comeback: {
      title: 'Regresso',
      description: 'Voltar a registar após um mês de pausa',
    },
    nightOwl: {
      title: 'Noctívago',
      description: '10 registos depois das 22h',
      progress: (n) => `${n} de 10 depois das 22h`,
    },
    weekends: {
      title: 'Guerreiro do fim de semana',
      description: 'Registar em 10 dias de fim de semana',
      progress: (n) => `${n} de 10 dias de fim de semana`,
    },
    collector: {
      title: 'Colecionador',
      description: 'Acompanhar 10 exercícios',
      progress: (n) => `${n} de 10 exercícios`,
    },
    activeDays: {
      title: (days) => `${days} dias ativos`,
      description: (days) => `Registar em ${days} dias diferentes`,
      progress: (n, days) => `${n} de ${days} dias`,
    },
    busyDay: {
      title: 'Dia cheio',
      description: '10 séries num dia',
      progress: (best) => `${best} séries no máximo`,
    },
    oneYear: {
      title: 'Um ano',
      description: 'Registar um ano após a tua primeira entrada',
    },
    challenges: {
      title: (n) => `${n} desafios`,
      description: (n) => `Entrar em ${n} desafios`,
      progress: (sofar, n) => `${sofar} de ${n} desafios`,
    },
    hosted: {
      title: 'Anfitrião habitual',
      description: 'Criar 3 desafios',
      progress: (n) => `${n} de 3 criados`,
    },
    wins: {
      title: 'Campeão',
      description: 'Ganhar 3 desafios',
      progress: (n) => `${n} de 3 ganhos`,
    },
  },

  challenges: {
    title: 'Desafios',
    codeLabel: 'Código do desafio',
    codePlaceholder: 'Escreve um código, p. ex. 7K2QXY',
    join: 'Entrar',
    codeFormat: 'Os códigos têm 6 letras ou algarismos',
    notConfigured:
      'Os desafios precisam do servidor Tally, que não está configurado nesta versão.',
    active: 'Ativos',
    past: 'Passados',
    noneActive:
      'Sem desafios ativos. Cria um com Novo ou escreve acima o código de um amigo.',
    publicSection: 'Públicos',
    nonePublic:
      'Sem desafios públicos de momento. Ativa Público ao criar um para o mostrares aqui.',
    won: 'Ganho',
    placing: (rank, members) => `${rank} de ${members}`,
    more: (n) => `mais ${n}`,
    progressToGoal: 'Progresso até à meta',
    reached: 'Meta atingida',
    missed: 'Meta falhada',
    team: 'Equipa',
    teamProgress: 'Progresso da equipa',
    today: (delta) => `+${delta} hoje`,
    youSuffix: '(tu)',
    goalType: {
      most_reps: 'Mais reps',
      first_to: 'Primeiro a',
      team: 'Juntos',
    },
    subtitle: {
      mostReps: 'Mais reps',
      firstTo: (goal) => `Primeiro a ${goal}`,
      team: (goal) => `Juntos até ${goal}`,
      ended: (date) => `terminou a ${date}`,
      starts: (date) => `começa a ${date}`,
      people: (n) => `${n} ${n === 1 ? 'pessoa' : 'pessoas'}`,
      daysLeft: (n) => `${n === 1 ? 'falta 1 dia' : `faltam ${n} dias`}`,
    },
  },

  challengeDetail: {
    title: 'Desafio',
    backLabel: 'Voltar aos desafios',
    notOnList: 'Este desafio não está na tua lista.',
    share: 'Partilhar desafio',
    shareTitle: (name) => `Entra em ${name} no Tally`,
    shareText: (name, code) =>
      `Entra no meu desafio «${name}» com o código ${code}`,
    linkCopied: 'Ligação copiada',
    couldNotShare: 'Não foi possível partilhar',
    firstToWins: (goal) => `Ganha quem chegar primeiro a ${goal}`,
    teamGoal: (goal) => `Juntos até ${goal}`,
    mostRepsWins: 'Ganha quem fizer mais reps',
    ended: 'Terminado',
    startsIn: 'Começa em',
    daysLeft: 'Dias restantes',
    yourUnit: (unit) => `As tuas ${unit}`,
    toGoal: 'Até à meta',
    lead: 'Vantagem',
    toFirst: 'Até ao 1º',
    leaderboard: 'Classificação',
    contributions: 'Contribuições',
    teamPerDay: (n, unit) => `Faltam ${n} ${unit} por dia`,
    teamReached: 'Meta atingida juntos',
    host: 'Anfitrião',
    endNow: 'Terminar o desafio agora',
    deleteChallenge: 'Eliminar desafio',
    logExercise: (exercise) => `Registar ${exercise}`,
    endTitle: 'Terminar o desafio agora?',
    endMessage: (name) =>
      `«${name}» fecha já para toda a gente. Os totais atuais passam a ser a classificação final. Isto não pode ser anulado.`,
    ending: 'A terminar…',
    endConfirm: 'Terminar desafio',
    endedToast: 'Desafio terminado. A classificação final está fechada.',
    couldNotEnd: 'Não foi possível terminar',
    deleteTitle: 'Eliminar o desafio?',
    deleteMessage: (name, members) =>
      `«${name}» e a sua classificação são removidos para ${members === 1 ? 'o único membro' : `os ${members} membros`}. Cada um mantém as reps registadas. Isto não pode ser anulado.`,
    deleting: 'A eliminar…',
    deletedToast: 'Desafio eliminado',
    couldNotDelete: 'Não foi possível eliminar',
    editChallenge: 'Editar desafio',
    leaveChallenge: 'Sair do desafio',
    leaveTitle: 'Sair do desafio?',
    leaveMessage: (name, code) =>
      `Sais da classificação de «${name}». As tuas reps registadas continuam tuas. Para voltar, entra outra vez com o código ${code}.`,
    leaving: 'A sair…',
    leftToast: 'Saíste do desafio',
    couldNotLeave: 'Não foi possível sair',
    inviteCode: 'Código de convite',
    copy: 'Copiar',
    shareLink: 'Partilhar ligação',
    codeCopied: 'Código copiado',
    couldNotCopy: 'Não foi possível copiar',
  },

  memberStats: {
    title: 'Membro',
    backLabel: 'Voltar ao desafio',
    notInChallenge: 'Esta pessoa já não está no desafio.',
    total: (unit) => `Total de ${unit}`,
    finalStreak: 'Sequência final',
    activeDays: 'Dias ativos',
    ofDays: (n) => `de ${n}`,
    startsOn: (date) =>
      `O desafio começa a ${date}. As estatísticas aparecem a partir daí.`,
  },

  newChallenge: {
    title: 'Novo desafio',
    exercise: 'Exercício',
    createExercise: (name) => `+ Criar ${name}`,
    name: 'Nome',
    namePlaceholder: 'p. ex. Flexões de outubro',
    defaultTitle: (month, exercise) => `${exercise} de ${month}`,
    goal: 'Meta',
    goalType: 'Tipo de meta',
    target: (unit) => `Objetivo (${unit})`,
    targetPlaceholder: 'p. ex. 1000',
    teamTarget: (unit) => `Meta comum (${unit})`,
    teamHint: 'Tudo o que os membros registam conta para um só total.',
    duration: 'Duração',
    durations: {
      '3d': '3 dias',
      '1w': '1 semana',
      '1m': '1 mês',
      custom: 'Personalizada',
    },
    starts: 'Começa',
    ends: 'Termina',
    customHint: 'Vai do início do primeiro dia ao fim do último.',
    customInvalid:
      'Escolhe uma data de fim de hoje ou posterior, depois do início.',
    yourName: 'O teu nome na classificação',
    namePlaceholderPerson: 'p. ex. Tim',
    creating: 'A criar…',
    create: 'Criar desafio',
    createdToast: 'Desafio criado. Partilha o código!',
    couldNotCreate: 'Não foi possível criar',
    public: 'Público',
    publicHint:
      'Aparece em Desafios, para qualquer pessoa o encontrar e participar.',
    keepChallengesHint:
      'Adiciona um e-mail em Conta para manteres os desafios se mudares de telemóvel',
  },

  editChallenge: {
    title: 'Editar desafio',
    backLabel: 'Voltar ao desafio',
    appliesToEveryone: 'As alterações aplicam-se a todos',
    save: 'Guardar alterações',
    saving: 'A guardar…',
    savedToast: 'Desafio atualizado',
    couldNotSave: 'Não foi possível guardar',
    notEditable:
      'Só o anfitrião pode editar um desafio, e só antes de terminar.',
  },

  join: {
    lookingUp: (code) => `A procurar ${code}…`,
    notFound: 'Nenhum desafio encontrado',
    noMatch: (code) =>
      `Nada corresponde ao código ${code}. Confirma com quem o partilhou.`,
    backToChallenges: 'Voltar aos desafios',
    haveOnHomeScreen: 'Tens o Tally no ecrã principal?',
    openedInBrowser: (code) =>
      `Esta ligação abriu no navegador. Abre a app, vai a Desafios e escreve lá o código ${code}.`,
    copyCode: 'Copiar código',
    updateName: 'Atualizar o teu nome',
    joinTitle: 'Entrar no desafio',
    everySetCounts: (exercise) =>
      `Cada série de ${exercise} que registares neste telemóvel conta.`,
    nameLabel: 'Nome na classificação',
    joining: 'A entrar…',
    joinButton: 'Entrar no desafio',
    youreIn: (name) => `Estás dentro: ${name}`,
    couldNotJoin: 'Não foi possível entrar',
    switchingPhones: 'Vais mudar de telemóvel mais tarde?',
    signInToKeep:
      'Inicia sessão para manteres o teu lugar e sincronizar as tuas reps.',
    signIn: 'Iniciar sessão',
  },

  account: {
    title: 'Conta',
    appearance: 'Aspeto',
    theme: 'Tema',
    themes: { system: 'Sistema', light: 'Claro', dark: 'Escuro' },
    language: 'Idioma',
    languageSystem: 'Sistema',
    languageSystemDetail: (name) => `Sistema (${name})`,
    exercises: 'Exercícios',
    addExercise: 'Adicionar exercício',
    archived: 'Arquivados',
    restore: 'Restaurar',
    data: 'Dados',
    exportJson: 'Exportar JSON',
    entries: (n) => `${n} registos`,
    import: 'Importar',
    imported: (n) => `${n} registos importados`,
    importFailed: 'A importação falhou',
    deleteAll: 'Eliminar todos os dados',
    deleteAllTitle: 'Eliminar todos os dados?',
    deleteAllMessage:
      'Todos os exercícios e registos neste dispositivo serão removidos. Isto não pode ser anulado. Exporta primeiro se quiseres uma cópia.',
    deleteEverything: 'Eliminar tudo',
    allDeleted: 'Todos os dados eliminados',
    deleteAccount: 'Eliminar conta',
    deletingAccount: 'A eliminar conta…',
    deleteAccountTitle: 'Eliminar a tua conta?',
    deleteAccountMessage: (email) =>
      `A tua conta (${email}) e tudo o que contém são eliminados para sempre: os teus registos, a tua foto, o teu lugar nos desafios e os desafios que organizas, para todos os membros. Este telemóvel também é limpo. Isto não pode ser anulado. Exporta primeiro se quiseres uma cópia.`,
    accountDeleted: 'Conta eliminada',
    accountNotDeleted: 'Conta não eliminada',
    lastError: 'Último erro',
    clear: 'Limpar',
    about: 'Sobre',
    requestFeature: 'Sugerir uma funcionalidade',
    featureDescription:
      'O que tornaria o Tally melhor para ti? A tua ideia vai diretamente para o programador.',
    featureIdea: 'A tua ideia',
    featurePlaceholder: 'Por exemplo: um temporizador de descanso entre séries',
    featureEmail: 'Email para resposta (opcional)',
    featureSend: 'Enviar',
    featureSent: 'Obrigado! A tua ideia está a caminho.',
    featureFailed:
      'Não foi possível enviar. Verifica a ligação e tenta de novo.',
  },

  sync: {
    syncing: 'A sincronizar…',
    failed: (error) => `A sincronização falhou: ${error}`,
    lastSynced: (time) => `Última sincronização ${time}`,
    waitingFirst: 'À espera da primeira sincronização',
    syncNow: 'Sincronizar agora',
    signOut: 'Terminar sessão',
    signedOut: 'Sessão terminada',
    signOutTitle: 'Terminar sessão?',
    signOutMessage:
      'As tuas séries ficam na tua conta e saem deste telemóvel. Inicia sessão outra vez para as recuperar.',
    signOutUnsynced:
      'As tuas últimas séries ainda não estão guardadas. Verifica a ligação e tenta outra vez.',
    localOnly: 'Só local',
    localOnlyBody:
      'Os teus dados estão neste dispositivo. Inicia sessão para fazer cópia e sincronizar entre telemóveis.',
    notConfiguredBody:
      'Os teus dados estão neste dispositivo. A sincronização não está configurada nesta versão.',
    signInWithEmail: 'Iniciar sessão com e-mail',
    yourName: 'O teu nome',
    addYourName: 'Adiciona o teu nome',
    nameOnLeaderboards: 'Nome nas classificações',
    shownOnLeaderboards: 'Aparece nas classificações dos desafios',
    shownToOthers: 'Os outros veem-no nas classificações dos desafios.',
    name: 'Nome',
    nameLength: (max) => `Usa 1 a ${max} caracteres`,
    signIn: 'Iniciar sessão',
    signInDescription:
      'Enviamos-te um código de utilização única por e-mail. Sem palavra-passe; a conta é criada na primeira vez.',
    sendCode: 'Enviar código',
    sending: 'A enviar…',
    email: 'E-mail',
    emailInvalid: 'Escreve um e-mail válido',
    enterCode: 'Escreve o teu código',
    codeSent: (email) => `Enviámos um código para ${email}. Escreve-o aqui.`,
    code: 'Código',
    signingIn: 'A iniciar sessão…',
    wholeCode: 'Escreve o código completo do e-mail',
    codeWrong: 'Esse código está errado ou expirou. Pede um novo.',
    signedInAs: (email) => `Sessão iniciada como ${email}`,
    photo: 'Foto de perfil',
    addPhoto: 'Adicionar foto',
    changePhoto: 'Alterar foto',
    choosePhoto: 'Escolher foto',
    removePhoto: 'Remover foto',
    photoShownTo:
      'Aparece ao lado do teu nome nas classificações. Todos nos teus desafios a veem, também nos públicos.',
    photoSaved: 'Foto guardada',
    photoRemoved: 'Foto removida',
    photoUnreadable: 'Não é possível abrir essa imagem. Experimenta outra.',
    photoNeedsSignIn: 'Inicia sessão com o email para adicionar uma foto.',
    photoNotSaved: 'Foto não guardada',
    saving: 'A guardar…',
  },

  reminders: {
    title: 'Notificações',
    daily: 'Lembrete diário',
    time: 'Hora',
    installFirst: 'Instala o Tally primeiro',
    unsupported: 'Não suportado aqui',
    denied: 'Bloqueado nas definições',
    notAllowed: 'Permite as notificações para receberes um lembrete',
    enabled: (time) => `Lembrete às ${time}`,
    disabled: 'Lembrete desligado',
    pushTitle: 'Hora de uma série',
    pushBody: 'Ainda não registaste nada hoje. Uma série rápida conta.',
    overtaken: 'Quando alguém te ultrapassa',
    overtakenOn: 'Vais saber quando alguém te ultrapassar',
    overtakenOff: 'Alertas de desafios desligados',
    passedBody: (name, place) =>
      `${name} acabou de te ultrapassar. Estás agora em ${place}.`,
    passedBodyAnonymous: (place) =>
      `Alguém acabou de te ultrapassar. Estás agora em ${place}.`,
  },

  install: {
    title: 'Adiciona o Tally ao ecrã principal',
    iosBefore: 'Toca em',
    iosAfter:
      'Partilhar e depois «Adicionar ao ecrã principal». Abre em ecrã inteiro e funciona offline.',
    prompt: 'Abre em ecrã inteiro como uma app e funciona offline.',
    install: 'Instalar',
    gotIt: 'Entendido',
  },

  changelog: {
    title: 'Novidades',
    whatsNew: 'Novidades',
    version: (v: string) => `Versão ${v}`,
    /** Tag on the release this build is. */
    current: 'Atual',
    /** Log-screen notice after an update. */
    updated: (v: string) => `O Tally passou para a ${v}`,
    /** Per version, newest first; one sentence per change, as the user sees it. */
    notes: {
      '1.7.0': [
        'Apaga um registo: toca em Hoje no ecrã Registo, ou no total de um dia em Dados.',
        'Os alongamentos, a prancha e outros exercícios por tempo têm os seus próprios crachás de 1, 10 e 100 horas e já não contam para os crachás de repetições.',
        'Nova unidade: metros (m).',
      ],
      '1.6.1': [
        'Toca em alguém na classificação de um desafio para ver a foto em grande, no topo das estatísticas.',
        'As fotos de perfil que carregares a partir de agora ficam muito mais nítidas.',
      ],
      '1.6.0': [
        'Fotos de perfil: adiciona uma em Conta. Aparece ao lado do teu nome nas classificações dos desafios.',
        'Elimina a tua conta em Conta → Dados. As tuas séries, a tua foto e os teus desafios vão com ela.',
        'Sugere uma funcionalidade em Conta → Sobre. A tua ideia vai diretamente para o programador.',
      ],
      '1.5.0': [
        '31 emblemas de conquistas: 19 novos nas quatro secções.',
        'Um aviso quando alguém te ultrapassa num desafio. Ativa em Conta → Notificações.',
        'O gráfico dos dados segue o calendário: semanas de segunda a domingo, meses a partir do dia 1, anos a partir de janeiro.',
        'Números de versão e esta página de novidades. Depois de uma atualização, o ecrã Registo aponta para aqui uma vez.',
      ],
      '1.4.0': [
        'Desafios públicos: um anfitrião pode tornar um desafio visível para todos, e o separador Desafios mostra os abertos para entrar.',
        'Metas de equipa: um desafio pode definir um total partilhado para alcançar em conjunto.',
        'Carregamentos em segundo plano que falham tentam de novo em silêncio em vez de mostrar um erro.',
      ],
      '1.3.0': [
        'Toca num membro na classificação de um desafio para ver os dados dele nesse desafio, dia a dia.',
      ],
      '1.2.0': [
        'Os dados recuam por todo o teu histórico, com barras uniformes.',
        'O «hoje» de um desafio começa à meia-noite, hora local, como nos dados.',
      ],
      '1.1.1': ['Voltar a iniciar sessão já não duplica registos.'],
      '1.1.0': [
        'Mais seis idiomas: alemão, francês, espanhol, italiano, neerlandês e português. A app segue o teu telemóvel; Conta → Idioma muda-o.',
        'Um lembrete diário para registares as tuas repetições (Conta → Notificações).',
        'Mais sensação de app nativa: transições entre ecrãs, vibração, puxar para atualizar nos desafios.',
        'Os membros podem sair de um desafio; os anfitriões podem editá-lo.',
        'Os exercícios incluídos seguem o idioma da app.',
        'Um toque longo no teclado continua a contar, e a página já não ressalta.',
      ],
      '1.0.0': [
        'Regista uma série com um toque e um número. Funciona offline.',
        'Dados: mapa de calor, sequências e gráfico de barras.',
        'Conquistas.',
        'Inicia sessão com um código por e-mail para sincronizar entre telemóveis.',
        'Desafios com amigos: códigos de convite, classificações, datas à escolha.',
        'Modo claro e escuro, instalação no ecrã principal, exportar e importar.',
      ],
    },
  },

  offline:
    'Offline · podes continuar a registar, a sincronização retoma quando voltares',

  errorBoundary: {
    title: 'Algo correu mal',
    body: 'Os teus dados continuam neste telemóvel. Recarregar costuma resolver.',
    reload: 'Recarregar',
  },

  errors: {
    needServer: 'Os desafios precisam do servidor Tally',
    couldNotSignIn: 'Não foi possível iniciar sessão',
    otherAccountData:
      'Este telemóvel tem séries de outra conta. Inicia sessão com esse email ou apaga todos os dados em Conta.',
    captchaFailed:
      'Não foi possível confirmar que és uma pessoa. Tenta outra vez.',
    localDataNotReady:
      'Os dados locais não ficaram prontos a tempo. Tenta outra vez.',
    couldNotCreateChallenge: 'Não foi possível criar o desafio',
    codeCollision: 'Não foi possível criar o desafio: colisão de código',
    couldNotLookUp: 'Não foi possível procurar o desafio',
    couldNotJoin: 'Não foi possível entrar',
    couldNotEnd: 'Não foi possível terminar o desafio',
    couldNotDelete: 'Não foi possível eliminar o desafio',
    couldNotLeave: 'Não foi possível sair do desafio',
    couldNotUpdate: 'Não foi possível atualizar o desafio',
    couldNotLoadChallenges: 'Não foi possível carregar os desafios',
    couldNotLoadPublicChallenges:
      'Não foi possível carregar os desafios públicos',
    couldNotLoadLeaderboard: 'Não foi possível carregar a classificação',
    couldNotLoadMemberStats: 'Não foi possível carregar as estatísticas',
    syncNotConfigured: 'A sincronização não está configurada nesta versão',
    notExportFile: 'Não é um ficheiro de exportação do Tally',
  },
}
