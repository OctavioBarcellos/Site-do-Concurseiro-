const contests = [
  {
    id: "espcex",
    name: "EsPCEx",
    fullName: "Escola Preparatória de Cadetes do Exército",
    examDate: "2026-09-20T13:00:00-03:00",
    dateLabel: "20 set. 2026, alvo de estudo",
    status: "estimado",
    priority: 1,
    board: "Exército Brasileiro",
    source: "Concurso anual da EsPCEx; data marcada como alvo até confirmação do edital vigente.",
    subjects: [
      { name: "Matemática", score: 18, contents: [["Funções", 91], ["Geometria plana", 86], ["Trigonometria", 78], ["PA/PG", 72]] },
      { name: "Português", score: 18, contents: [["Interpretação", 94], ["Sintaxe", 82], ["Morfologia", 69], ["Pontuação", 63]] },
      { name: "Física", score: 12, contents: [["Mecânica", 92], ["Eletrodinâmica", 74], ["Óptica", 61], ["Termologia", 55]] },
      { name: "Química", score: 12, contents: [["Estequiometria", 86], ["Soluções", 72], ["Orgânica", 68], ["Ligações", 58]] },
      { name: "História", score: 12, contents: [["Brasil Império", 80], ["República", 78], ["Guerras mundiais", 65], ["Colonial", 58]] },
      { name: "Geografia", score: 12, contents: [["Geopolítica", 81], ["Cartografia", 70], ["Climatologia", 66], ["Brasil econômico", 61]] },
      { name: "Inglês", score: 8, contents: [["Leitura", 92], ["Vocabulário", 72], ["Tempos verbais", 58]] },
      { name: "Redação", score: 8, contents: [["Tese", 82], ["Repertório", 76], ["Coesão", 70]] }
    ]
  },

  {
    id: "esa",
    name: "ESA",
    fullName: "Escola de Sargentos das Armas",
    examDate: "2026-10-04T13:00:00-03:00",
    dateLabel: "4 out. 2026, alvo de estudo",
    status: "estimado",
    priority: 2,
    board: "Exército Brasileiro",
    source: "Base organizada pelo padrão do exame intelectual da ESA; confirmar data no edital do ciclo.",
    subjects: [
      { name: "Matemática", score: 28, contents: [["Álgebra", 88], ["Geometria", 82], ["Razão e proporção", 73], ["Funções", 70]] },
      { name: "Português", score: 28, contents: [["Interpretação", 93], ["Gramática", 86], ["Concordância", 68], ["Regência", 62]] },
      { name: "História", score: 12, contents: [["Brasil Colônia", 76], ["República", 72], ["Era Vargas", 64]] },
      { name: "Geografia", score: 12, contents: [["Brasil físico", 79], ["População", 67], ["Globalização", 62]] },
      { name: "Inglês", score: 10, contents: [["Leitura", 90], ["Vocabulário", 74], ["Pronomes", 54]] },
      { name: "Redação", score: 10, contents: [["Argumentação", 86], ["Norma-padrão", 78], ["Estrutura", 71]] }
    ]
  },

  {
    id: "policia-penal-rs",
    name: "Polícia Penal RS",
    fullName: "Polícia Penal do Rio Grande do Sul",
    examDate: "2026-08-09T13:00:00-03:00",
    dateLabel: "9 ago. 2026, domingo",
    status: "confirmado",
    priority: 3,
    board: "Rio Grande do Sul",
    source: "Data informada por você: 09/08/2026.",
    subjects: [
      { name: "Direito Penal", score: 18, contents: [["Crimes contra pessoa", 85], ["Crimes patrimoniais", 76], ["Lei de Execução Penal", 92], ["Teoria do crime", 74]] },
      { name: "Processo Penal", score: 14, contents: [["Inquérito", 80], ["Prisões", 86], ["Provas", 70], ["Ação penal", 60]] },
      { name: "Português", score: 14, contents: [["Interpretação", 90], ["Sintaxe", 72], ["Pontuação", 61], ["Concordância", 58]] },
      { name: "Direitos Humanos", score: 12, contents: [["Dignidade humana", 82], ["Tratados", 62], ["Sistema prisional", 88]] },
      { name: "Legislação Especial", score: 16, contents: [["Abuso de autoridade", 72], ["Drogas", 80], ["Estatuto do Desarmamento", 65]] },
      { name: "Informática", score: 10, contents: [["Segurança", 75], ["Office", 68], ["Internet", 64]] }
    ]
  },

  {
    id: "ipe-prev-rs",
    name: "IPE Prev RS",
    fullName: "Instituto de Previdência do Estado do Rio Grande do Sul",
    examDate: "2026-07-26T13:00:00-03:00",
    dateLabel: "26 jul. 2026",
    status: "confirmado",
    priority: 4,
    board: "Rio Grande do Sul",
    source: "Data informada por você: 26/07/2026.",
    subjects: [
      { name: "Português", score: 18, contents: [["Interpretação", 88], ["Gramática", 74], ["Redação oficial", 58], ["Coesão", 54]] },
      { name: "Legislação", score: 20, contents: [["Previdência pública", 88], ["Regime próprio", 82], ["Administração pública", 72], ["Ética", 66]] },
      { name: "Raciocínio Lógico", score: 12, contents: [["Proposições", 82], ["Conjuntos", 68], ["Sequências", 60], ["Porcentagem", 58]] },
      { name: "Informática", score: 10, contents: [["Planilhas", 74], ["Segurança", 70], ["Navegadores", 58], ["Editor de texto", 54]] },
      { name: "Direito Administrativo", score: 14, contents: [["Atos administrativos", 80], ["Licitações", 70], ["Servidores", 68]] }
    ]
  },

  {
    id: "nave-brasil",
    name: "Nave Brasil",
    fullName: "Prova Nave Brasil",
    examDate: "2026-08-02T13:00:00-03:00",
    dateLabel: "2 ago. 2026",
    status: "confirmado",
    priority: 5,
    board: "Banca a confirmar",
    source: "Data informada por você: 02/08/2026.",
    subjects: [
      { name: "Português", score: 20, contents: [["Interpretação", 88], ["Gramática", 70], ["Gêneros textuais", 62]] },
      { name: "Matemática", score: 18, contents: [["Porcentagem", 84], ["Razão e proporção", 78], ["Equações", 68], ["Geometria básica", 60]] },
      { name: "Atualidades", score: 12, contents: [["Brasil contemporâneo", 76], ["Tecnologia", 68], ["Cidadania", 64]] },
      { name: "Informática", score: 14, contents: [["Internet", 78], ["Segurança", 74], ["Planilhas", 66]] }
    ]
  },

  {
    id: "ufs",
    name: "Vestibular UFS",
    fullName: "Universidade Federal de Sergipe",
    examDate: "2026-11-29T13:00:00-03:00",
    dateLabel: "29 e 30 nov. 2026",
    status: "confirmado",
    priority: 6,
    board: "UFS",
    source: "Datas informadas por você: 29/11/2026 e 30/11/2026. O cronômetro aponta para o primeiro dia.",
    subjects: [
      { name: "Linguagens", score: 18, contents: [["Interpretação", 90], ["Literatura", 72], ["Gramática", 68], ["Artes", 45]] },
      { name: "Matemática", score: 18, contents: [["Funções", 84], ["Geometria", 76], ["Probabilidade", 66], ["Estatística", 60]] },
      { name: "Ciências Humanas", score: 18, contents: [["História do Brasil", 82], ["Geografia do Brasil", 78], ["Filosofia", 58], ["Sociologia", 58]] },
      { name: "Ciências da Natureza", score: 18, contents: [["Biologia", 78], ["Química", 74], ["Física", 70], ["Ecologia", 68]] },
      { name: "Redação", score: 16, contents: [["Tese", 84], ["Argumentação", 82], ["Coesão", 76], ["Proposta", 70]] }
    ]
  }
];

const dynamicContests = [...contests];
const extraContentBank = {
  espcex: {
    "Matemática": [["Equações", 83], ["Inequações", 80], ["Logaritmos", 76], ["Análise combinatória", 74], ["Probabilidade", 72], ["Geometria espacial", 70], ["Geometria analítica", 68], ["Números complexos", 64], ["Polinômios", 62], ["Matrizes e determinantes", 60]],
    "Português": [["Concordância", 78], ["Regência", 76], ["Crase", 72], ["Classes gramaticais", 70], ["Período composto", 68], ["Colocação pronominal", 64], ["Coesão textual", 62], ["Figuras de linguagem", 60], ["Semântica", 58], ["Ortografia", 54]],
    "Física": [["Cinemática", 88], ["Dinâmica", 86], ["Trabalho e energia", 82], ["Quantidade de movimento", 76], ["Hidrostática", 68], ["Ondulatória", 66], ["Eletrostática", 64], ["Magnetismo", 62], ["Calorimetria", 60], ["Gases", 56]],
    "Química": [["Atomística", 84], ["Tabela periódica", 82], ["Funções inorgânicas", 80], ["Reações químicas", 78], ["Termoquímica", 74], ["Cinética química", 70], ["Equilíbrio químico", 68], ["Eletroquímica", 66], ["Química ambiental", 58], ["Separação de misturas", 56]],
    "História": [["Brasil Colônia", 82], ["Era Vargas", 76], ["Regime militar", 72], ["Independência do Brasil", 68], ["Revoluções inglesas", 62], ["Revolução Francesa", 60], ["Guerra Fria", 58], ["Idade Média", 54], ["Renascimento", 52], ["História militar", 50]],
    "Geografia": [["Relevo brasileiro", 76], ["Hidrografia", 72], ["Urbanização", 70], ["População brasileira", 68], ["Agricultura", 64], ["Indústria", 62], ["Energia", 60], ["Meio ambiente", 58], ["Globalização", 56], ["Regionalização do Brasil", 54]],
    "Inglês": [["Skimming e scanning", 86], ["Cognatos e falsos cognatos", 78], ["Pronomes", 70], ["Modal verbs", 66], ["Conectores", 64], ["Voz passiva", 60], ["Comparativos", 58], ["Preposições", 56], ["Formação de palavras", 54], ["Referência contextual", 52]],
    "Redação": [["Projeto de texto", 84], ["Introdução", 80], ["Desenvolvimento", 78], ["Conclusão", 76], ["Progressão temática", 72], ["Norma-padrão", 70], ["Clareza", 66], ["Coerência", 64], ["Exemplificação", 62], ["Título", 52]]
  },
  esa: {
    "Matemática": [["Equações", 86], ["Inequações", 78], ["Sistemas lineares", 74], ["Produtos notáveis", 72], ["Fatoração", 70], ["Trigonometria", 68], ["Porcentagem", 66], ["PA/PG", 64], ["Probabilidade", 58], ["Estatística", 54]],
    "Português": [["Pontuação", 76], ["Crase", 72], ["Classes de palavras", 70], ["Período simples", 68], ["Período composto", 66], ["Coesão", 64], ["Semântica", 60], ["Ortografia", 58], ["Figuras de linguagem", 54], ["Variação linguística", 50]],
    "História": [["Brasil Império", 74], ["Independência", 72], ["Primeira República", 70], ["Era Vargas", 68], ["Ditadura militar", 62], ["Nova República", 58], ["Revolução Francesa", 56], ["Primeira Guerra", 54], ["Segunda Guerra", 52], ["Guerra Fria", 50]],
    "Geografia": [["Cartografia", 76], ["Clima", 72], ["Relevo", 68], ["Hidrografia", 66], ["Biomas", 64], ["Urbanização", 62], ["População", 60], ["Agropecuária", 58], ["Indústria", 56], ["Geopolítica", 54]],
    "Inglês": [["Skimming", 86], ["Scanning", 84], ["Cognatos", 78], ["Simple present", 70], ["Simple past", 66], ["Future", 62], ["Pronomes", 60], ["Preposições", 58], ["Conectores", 56], ["Vocabulário militar", 48]],
    "Redação": [["Tema", 84], ["Tese", 82], ["Argumentos", 80], ["Parágrafos", 76], ["Coesão", 74], ["Coerência", 72], ["Norma-padrão", 70], ["Conclusão", 68], ["Repertório", 64], ["Letra e apresentação", 50]]
  },
  "policia-penal-rs": {
    "Direito Penal": [["Princípios penais", 82], ["Aplicação da lei penal", 78], ["Tipicidade", 74], ["Ilicitude", 70], ["Culpabilidade", 68], ["Concurso de pessoas", 66], ["Penas", 64], ["Extinção da punibilidade", 62], ["Crimes contra a administração pública", 60], ["Lei de Tortura", 58]],
    "Processo Penal": [["Competência", 74], ["Sujeitos processuais", 70], ["Citação e intimação", 66], ["Procedimentos", 64], ["Nulidades", 62], ["Recursos", 60], ["Habeas corpus", 58], ["Júri", 54], ["Medidas cautelares", 52], ["Sentença", 50]],
    "Português": [["Concordância", 76], ["Regência", 72], ["Crase", 70], ["Classes gramaticais", 68], ["Coesão", 66], ["Tipologia textual", 62], ["Redação oficial", 60], ["Ortografia", 58], ["Semântica", 56], ["Reescrita de frases", 54]],
    "Direitos Humanos": [["Declaração Universal", 84], ["Constituição e direitos fundamentais", 82], ["Sistema ONU", 70], ["Sistema Interamericano", 68], ["Regras de Mandela", 66], ["Regras de Bangkok", 64], ["Prevenção à tortura", 62], ["Igualdade e discriminação", 58], ["Direitos das pessoas presas", 56], ["Uso da força", 52]],
    "Legislação Especial": [["Lei Maria da Penha", 76], ["Crimes hediondos", 74], ["Lei de Organizações Criminosas", 72], ["Lavagem de dinheiro", 66], ["Interceptação telefônica", 62], ["Lei de Improbidade", 58], ["Juizados Especiais Criminais", 56], ["ECA", 54], ["Estatuto do Idoso", 50], ["Pacote Anticrime", 48]],
    "Informática": [["Windows", 72], ["Linux básico", 58], ["Word", 70], ["Excel", 78], ["PowerPoint", 56], ["Correio eletrônico", 66], ["Nuvem", 62], ["Malware", 60], ["Backup", 58], ["LGPD", 54]]
  },
  "ipe-prev-rs": {
    "Português": [["Concordância", 76], ["Regência", 72], ["Crase", 70], ["Pontuação", 68], ["Classes de palavras", 66], ["Sintaxe", 64], ["Reescrita", 62], ["Semântica", 58], ["Ortografia", 56], ["Tipologia textual", 52]],
    "Legislação": [["Constituição Estadual", 80], ["Seguridade social", 78], ["Benefícios previdenciários", 76], ["Custeio", 72], ["Aposentadoria", 70], ["Pensão", 68], ["Processo administrativo", 62], ["Transparência pública", 58], ["Controle interno", 54], ["Responsabilidade fiscal", 52]],
    "Raciocínio Lógico": [["Tabelas-verdade", 78], ["Equivalências", 74], ["Negação", 72], ["Argumentação lógica", 70], ["Diagramas lógicos", 66], ["Problemas aritméticos", 64], ["Razão e proporção", 62], ["Regra de três", 60], ["Probabilidade", 54], ["Análise combinatória", 52]],
    "Informática": [["Windows", 72], ["Word", 70], ["Excel", 78], ["PowerPoint", 56], ["Internet", 68], ["Correio eletrônico", 66], ["Segurança da informação", 64], ["Nuvem", 58], ["Backup", 56], ["LGPD", 54]],
    "Direito Administrativo": [["Princípios administrativos", 84], ["Poderes administrativos", 78], ["Agentes públicos", 76], ["Responsabilidade civil do Estado", 70], ["Serviços públicos", 68], ["Controle da administração", 66], ["Processo administrativo", 64], ["Improbidade administrativa", 62], ["Organização administrativa", 60], ["Contratos administrativos", 58]]
  },
  "nave-brasil": {
    "Português": [["Pontuação", 72], ["Concordância", 70], ["Crase", 66], ["Coesão", 64], ["Semântica", 62], ["Ortografia", 60], ["Classes gramaticais", 58], ["Variação linguística", 56], ["Figuras de linguagem", 54], ["Reescrita", 52]],
    "Matemática": [["Regra de três", 82], ["Frações", 76], ["Média", 70], ["Estatística", 66], ["Probabilidade", 62], ["Juros simples", 60], ["Juros compostos", 58], ["Sistemas", 56], ["Funções", 54], ["Unidades de medida", 52]],
    "Atualidades": [["Política nacional", 76], ["Economia", 70], ["Meio ambiente", 68], ["Educação", 64], ["Saúde pública", 62], ["Tecnologia e IA", 60], ["Segurança pública", 58], ["Relações internacionais", 56], ["Cultura", 52], ["Direitos sociais", 50]],
    "Informática": [["Sistemas operacionais", 72], ["Pacote Office", 70], ["Planilhas", 74], ["Navegadores", 68], ["E-mail", 66], ["Redes sociais", 60], ["Segurança digital", 58], ["Armazenamento em nuvem", 56], ["Atalhos", 52], ["LGPD", 50]]
  },
  ufs: {
    "Linguagens": [["Língua portuguesa", 86], ["Literatura brasileira", 78], ["Literatura portuguesa", 62], ["Funções da linguagem", 60], ["Gêneros textuais", 58], ["Variação linguística", 56], ["Coesão", 54], ["Semântica", 52], ["Inglês ou espanhol", 50], ["Artes e cultura", 48]],
    "Matemática": [["Equações", 80], ["Trigonometria", 74], ["Geometria analítica", 72], ["Geometria espacial", 70], ["Matrizes", 66], ["Progressões", 64], ["Logaritmos", 62], ["Análise combinatória", 60], ["Porcentagem", 58], ["Razão e proporção", 56]],
    "Ciências Humanas": [["História Geral", 78], ["História de Sergipe", 70], ["Cartografia", 68], ["Geopolítica", 66], ["Urbanização", 62], ["Economia", 60], ["Cidadania", 58], ["Ética", 56], ["Movimentos sociais", 54], ["Globalização", 52]],
    "Ciências da Natureza": [["Mecânica", 76], ["Eletricidade", 72], ["Termologia", 66], ["Química geral", 74], ["Físico-química", 70], ["Química orgânica", 68], ["Citologia", 66], ["Genética", 64], ["Fisiologia humana", 62], ["Evolução", 58]],
    "Redação": [["Leitura da proposta", 84], ["Recorte temático", 82], ["Tese", 80], ["Argumentação", 78], ["Repertório sociocultural", 76], ["Coesão", 74], ["Coerência", 72], ["Norma-padrão", 70], ["Conclusão", 68], ["Revisão final", 60]]
  }
};

enrichContestContents();

const monitoredBoards = [
  { name: "Fundatec", site: "https://www.fundatec.org.br", search: "https://www.fundatec.org.br/portal/concursos/" },
  { name: "FGV Conhecimento", site: "https://conhecimento.fgv.br", search: "https://conhecimento.fgv.br/concursos" },
  { name: "Cebraspe", site: "https://www.cebraspe.org.br", search: "https://www.cebraspe.org.br/concursos/" },
  { name: "FCC", site: "https://www.concursosfcc.com.br", search: "https://www.concursosfcc.com.br/concursos" },
  { name: "Vunesp", site: "https://www.vunesp.com.br", search: "https://www.vunesp.com.br/busca/concursos/" },
  { name: "AOCP", site: "https://www.institutoaocp.org.br", search: "https://www.institutoaocp.org.br/concursos" },
  { name: "IBFC", site: "https://www.ibfc.org.br", search: "https://www.ibfc.org.br/concursos" },
  { name: "Instituto Consulplan", site: "https://www.institutoconsulplan.org.br", search: "https://www.institutoconsulplan.org.br/concursos" },
  { name: "Quadrix", site: "https://www.quadrix.org.br", search: "https://www.quadrix.org.br/todos-os-concursos/inscricoes-abertas.aspx" },
  { name: "IADES", site: "https://www.iades.com.br", search: "https://www.iades.com.br/inscricao" },
  { name: "Cesgranrio", site: "https://www.cesgranrio.org.br", search: "https://www.cesgranrio.org.br/concursos" },
  { name: "IDECAN", site: "https://www.idecan.org.br", search: "https://www.idecan.org.br/concursos" },
  { name: "Legalle", site: "https://legalleconcursos.com.br", search: "https://legalleconcursos.com.br/editais-abertos/" },
  { name: "Objetiva", site: "https://www.objetivas.com.br", search: "https://www.objetivas.com.br/concursos" }
];

const radarAlerts = [
  {
    title: "Monitor automático configurado para concursos de ensino médio",
    board: "Todas as bancas monitoradas",
    status: "ativo",
    level: "info",
    note: "Critérios: ensino médio; excluir técnico e superior; excluir prefeituras, exceto Grande Porto Alegre.",
    signup: "",
    edital: ""
  }
];

const state = {
  query: "",
  status: "todos"
};

const STORAGE_KEY = "study-progress-v1";
let studyProgress = loadProgress();

const formatNumber = (value) => String(value).padStart(2, "0");

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(studyProgress));
}

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function progressKey(contestId, subjectName, contentName) {
  return `${contestId}:${slugify(subjectName)}:${slugify(contentName)}`;
}

function enrichContestContents() {
  contests.forEach((contest) => {
    const contestBank = extraContentBank[contest.id] || {};
    contest.subjects.forEach((subject) => {
      const additions = contestBank[subject.name] || [];
      const seen = new Set(subject.contents.map(([name]) => slugify(name)));
      additions.forEach(([name, score]) => {
        const key = slugify(name);
        if (!seen.has(key)) {
          subject.contents.push([name, score]);
          seen.add(key);
        }
      });
    });
  });
}

function getContestProgress(contest) {
  const items = contest.subjects.flatMap((subject) =>
    subject.contents.map(([content]) => progressKey(contest.id, subject.name, content))
  );
  const done = items.filter((key) => studyProgress[key]).length;
  const total = items.length;
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}

function getTimeLeft(dateValue) {
  if (!dateValue) return null;
  const target = new Date(dateValue).getTime();
  const distance = target - Date.now();
  if (distance <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
}

function countdownHtml(timeLeft) {
  if (!timeLeft) {
    return `<div class="meta">Sem data para cronômetro ainda.</div>`;
  }

  return [
    ["Dias", timeLeft.days],
    ["Horas", formatNumber(timeLeft.hours)],
    ["Min", formatNumber(timeLeft.minutes)],
    ["Seg", formatNumber(timeLeft.seconds)]
  ]
    .map(([label, value]) => `<div class="time-box"><strong>${value}</strong><span>${label}</span></div>`)
    .join("");
}

function getFilteredContests() {
  const query = state.query.trim().toLowerCase();
  return sortByExamDate(contests).filter((contest) => {
      const statusMatch = state.status === "todos" || contest.status === state.status;
      const searchable = [
        contest.name,
        contest.fullName,
        contest.board,
        ...contest.subjects.flatMap((subject) => [
          subject.name,
          ...subject.contents.map(([content]) => content)
        ])
      ]
        .join(" ")
        .toLowerCase();
      return statusMatch && (!query || searchable.includes(query));
    });
}

function sortByExamDate(items) {
  return [...items].sort((a, b) => {
    const aTime = a.examDate ? new Date(a.examDate).getTime() : Number.POSITIVE_INFINITY;
    const bTime = b.examDate ? new Date(b.examDate).getTime() : Number.POSITIVE_INFINITY;
    return aTime - bTime || a.priority - b.priority;
  });
}

function renderToday() {
  document.getElementById("todayLabel").textContent = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium"
  }).format(new Date());
}

function renderSummary() {
  const totalSubjects = contests.reduce((sum, contest) => sum + contest.subjects.length, 0);
  const withCountdown = contests.filter((contest) => contest.examDate).length;
  const progress = contests.reduce(
    (total, contest) => {
      const current = getContestProgress(contest);
      total.done += current.done;
      total.total += current.total;
      return total;
    },
    { done: 0, total: 0 }
  );
  const strongest = contests
    .flatMap((contest) => contest.subjects.map((subject) => ({ contest: contest.name, ...subject })))
    .sort((a, b) => b.score - a.score)[0];

  document.getElementById("quickStats").innerHTML = `
    <div class="quick-card"><span class="meta">Concursos no painel</span><strong>${contests.length}</strong></div>
    <div class="quick-card"><span class="meta">Cronômetros ativos</span><strong>${withCountdown}</strong></div>
    <div class="quick-card"><span class="meta">Conteúdos estudados</span><strong>${progress.done}/${progress.total}</strong></div>
    <div class="quick-card"><span class="meta">Mais incidente agora</span><strong>${strongest.name}</strong><span class="meta">${strongest.contest}</span></div>
  `;

  const focus = contests.find((contest) => contest.id === "espcex");
  document.getElementById("focusCountdown").innerHTML = countdownHtml(getTimeLeft(focus.examDate));
}

function renderContests() {
  const grid = document.getElementById("contestGrid");
  const filtered = getFilteredContests();
  grid.innerHTML = filtered
    .map((contest) => {
      const topSubjects = contest.subjects.slice().sort((a, b) => b.score - a.score).slice(0, 4);
      const progress = getContestProgress(contest);
      return `
        <article class="contest-card">
          <div class="contest-head">
            <div>
              <p class="eyebrow">${contest.board}</p>
              <h3>${contest.name}</h3>
              <p class="meta">${contest.fullName}</p>
            </div>
            <span class="badge ${contest.status}">${contest.status}</span>
          </div>
          <div class="countdown" data-countdown-id="${contest.id}">${countdownHtml(getTimeLeft(contest.examDate))}</div>
          <div>
            <p class="meta">${contest.dateLabel}</p>
          </div>
          <div class="study-mini">
            <div class="study-mini-top"><span>Conteúdos estudados</span><strong>${progress.percent}%</strong></div>
            <div class="bar"><span style="width:${progress.percent}%"></span></div>
          </div>
          <div class="subjects">
            ${topSubjects.length ? topSubjects.map(subjectBar).join("") : `<p class="meta">Aguardando dados para montar incidência.</p>`}
          </div>
          <button class="open-detail" data-id="${contest.id}">Ver matérias e checklist</button>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".open-detail").forEach((button) => {
    button.addEventListener("click", () => openDetail(button.dataset.id));
  });
}

function subjectBar(subject) {
  return `
    <div class="subject-row">
      <div>
        <div class="subject-count">${subject.name}</div>
        <div class="bar"><span style="width:${subject.score}%"></span></div>
      </div>
      <strong>${subject.score}%</strong>
    </div>
  `;
}

function renderHeatmap() {
  const allSubjects = Array.from(new Set(contests.flatMap((contest) => contest.subjects.map((subject) => subject.name)))).slice(0, 8);
  const heatmap = document.getElementById("heatmap");
  heatmap.innerHTML = sortByExamDate(contests)
    .filter((contest) => contest.subjects.length)
    .map((contest) => {
      const cells = allSubjects.map((name) => {
        const subject = contest.subjects.find((item) => item.name === name);
        const score = subject?.score ?? 0;
        const alpha = Math.max(0.08, score / 38);
        return `<div class="heat-cell" style="background: rgba(31, 122, 91, ${alpha})">${name}<br>${score ? `${score}%` : "-"}</div>`;
      }).join("");
      return `<div class="heatrow-scroll"><div class="heat-row"><div class="heat-label">${contest.name}</div>${cells}</div></div>`;
    })
    .join("");
}

function renderRadar() {
  const radar = document.getElementById("radarPanel");
  if (!radar) return;

  const bancas = [
    { nome: "CEBRASPE", url: "https://www.cebraspe.org.br/" },
    { nome: "FUNDATEC", url: "https://www.fundatec.org.br/" },
    { nome: "FGV", url: "https://www.fgv.br/" },
    { nome: "VUNESP", url: "https://www.vunesp.com.br/" },
    { nome: "IBFC", url: "https://www.ibfc.org.br/" },
    { nome: "AOCP", url: "https://www.institutoaocp.org.br/" },
    { nome: "CONSULPLAN", url: "https://www.consulplan.net/" },
    { nome: "IDECAN", url: "https://www.idecan.org.br/" }
  ];

  radar.innerHTML = `
    <div class="radar-bancas">
      <h3>Bancas organizadoras</h3>

      <input 
        type="text" 
        id="bancaSearch" 
        placeholder="Buscar banca..." 
        class="banca-search"
      />

     <div class="bank-grid">
  ${bancas.map((b) => `
    <a class="bank-card" href="${b.url}" target="_blank" rel="noreferrer">
      <strong>${b.nome}</strong>
      <span>Ver provas e edital</span>
    </a>
  `).join("")}
</div>
    </div>
  `;

  const input = document.getElementById("bancaSearch");
  const list = document.getElementById("bancaList");

  input.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();

    list.querySelectorAll("li").forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(value) ? "block" : "none";
    });
  });
}

  const notificationButton = document.getElementById("enableNotifications");
  notificationButton?.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      notificationButton.textContent = "Notificações indisponíveis neste navegador";
      return;
    }
    const permission = await Notification.requestPermission();
    notificationButton.textContent = permission === "granted" ? "Notificações ativadas" : "Notificações bloqueadas";
    if (permission === "granted") {
      new Notification("Radar de editais ativo", {
        body: "Você será avisado pelo painel quando houver alerta registrado."
      });
    }
  });


function openDetail(id) {
  const contest = contests.find((item) => item.id === id);
  const dialog = document.getElementById("detailDialog");
  const content = document.getElementById("dialogContent");
  const progress = getContestProgress(contest);

  content.innerHTML = `
    <p class="eyebrow">${contest.board}</p>
    <h2>${contest.name}</h2>
    <p class="meta">${contest.fullName} · ${contest.dateLabel}</p>
    <div class="study-overview">
      <div>
        <strong>${progress.done}/${progress.total}</strong>
        <span>conteúdos assinalados como estudados</span>
      </div>
      <div class="bar"><span style="width:${progress.percent}%"></span></div>
    </div>
    <div class="content-grid">
      ${contest.subjects.length ? contest.subjects.map((subject) => `
        <div class="content-card">
          <h3>${subject.name} <span class="meta">${subject.score}%</span></h3>
          <div class="checklist">
            ${subject.contents.map(([name, score]) => {
              const key = progressKey(contest.id, subject.name, name);
              const checked = studyProgress[key] ? "checked" : "";
              return `
                <label class="check-item ${checked ? "done" : ""}">
                  <input type="checkbox" data-progress-key="${key}" ${checked} />
                  <span>
                    <strong>${name}</strong>
                    <small>Incidência estimada: ${score}%</small>
                  </span>
                </label>
              `;
            }).join("")}
          </div>
        </div>
      `).join("") : `<p class="meta">Envie o concurso ou edital para preencher este espaço.</p>`}
    </div>
    <p class="source">${contest.source}</p>
  `;

  content.querySelectorAll("[data-progress-key]").forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      const key = event.target.dataset.progressKey;
      studyProgress[key] = event.target.checked;
      event.target.closest(".check-item").classList.toggle("done", event.target.checked);
      saveProgress();
      renderSummary();
      renderContests();
      openDetail(contest.id);
    });
  });

  if (!dialog.open) dialog.showModal();
}

function bindEvents() {
  document.getElementById("searchInput").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderContests();
  });

  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      state.status = button.dataset.status;
      renderContests();
    });
  });

  document.getElementById("closeDialog").addEventListener("click", () => {
    document.getElementById("detailDialog").close();
  });
}

function renderAll() {
  renderToday();
  renderSummary();
  renderContests();
  renderHeatmap();
  renderRadar();
  renderTimers();
}
const addBtn = document.getElementById("addContestBtn");
const addDialog = document.getElementById("addDialog");

if (addBtn && addDialog) {
  addBtn.addEventListener("click", () => {
    addDialog.showModal();
  });
}

const closeAdd = document.getElementById("closeAdd");

if (closeAdd && addDialog) {
  closeAdd.addEventListener("click", () => {
    addDialog.close();
  });
}

const addForm = document.getElementById("addForm");

if (addForm && addDialog) {
  addForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contestName").value;
    const date = document.getElementById("contestDate").value;
    const subjectsInput = document.getElementById("contestSubjects").value;

    const subjects = subjectsInput.split(",").map((s) => ({
      name: s.trim(),
      score: 10,
      contents: []
    }));

    const newContest = {
      id: name.toLowerCase().replace(/\s/g, "-"),
      name,
      fullName: name,
      examDate: date,
      dateLabel: "Novo",
      status: "estimado",
      priority: 3,
      board: "Personalizado",
      source: "Criado por você",
      subjects
    };

    contests.push(newContest);

    renderAll();
    addDialog.close();
  });
}
bindEvents();
renderAll();
setInterval(renderTimers, 1000);

function renderTimers() {
  const focus = contests.find((contest) => contest.id === "espcex");
  document.getElementById("focusCountdown").innerHTML = countdownHtml(getTimeLeft(focus.examDate));
  document.querySelectorAll("[data-countdown-id]").forEach((timer) => {
    const contest = contests.find((item) => item.id === timer.dataset.countdownId);
    timer.innerHTML = countdownHtml(getTimeLeft(contest.examDate));
  });
}