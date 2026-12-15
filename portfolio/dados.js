// Tudo que aparece nos cartões de projeto sai daqui.
// Para incluir um projeto: copie um bloco, ponha as imagens em img/ (nome-1.webp, nome-2.webp... e nome-capa.webp) e ajuste "fotos".
// demo e codigo são opcionais: se ficarem vazios, o botão não aparece.

window.GRUPOS = [
  {
    id: "atendimento",
    titulo: "Atendimento no WhatsApp com IA",
    frase: "Para quem perde cliente porque demora a responder, ou responde a mesma pergunta o dia inteiro.",
  },
  {
    id: "automacao",
    titulo: "Automação de tarefas repetitivas",
    frase: "Para quem copia dado de um lugar para outro: e-mail para planilha, planilha para sistema.",
  },
  {
    id: "sistemas",
    titulo: "Sistemas e painéis sob medida",
    frase: "Para quem controla o negócio em planilha solta ou num sistema que não faz o que precisa.",
  },
  {
    id: "sites",
    titulo: "Sites e páginas que trazem contato",
    frase: "Para quem precisa de um site que explique o serviço e leve a pessoa até o WhatsApp.",
  },
];

window.PROJETOS = [
  {
    grupo: "atendimento",
    chave: "atendente",
    fotos: 6,
    nome: "Central de atendimento de uma clínica",
    para: "Clínica odontológica",
    texto:
      "A IA responde as dúvidas e marca avaliação pelo WhatsApp. Quando não sabe ou o paciente pede, passa para a fila da equipe, que atende num painel com filas, etiquetas, transferência e resumo da conversa.",
    detalhes: [
      "Aprende com as correções da equipe e mostra o que ainda não sabe responder",
      "Distribui as conversas entre os atendentes online, pela carga de cada um",
      "Agenda com horários livres de verdade, sem marcar duas pessoas no mesmo horário",
    ],
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Groq (IA)"],
    demo: "",
    codigo: "https://github.com/William-Bos/atendente-whatsapp-ia",
    obs: "Roda no computador do cliente com Docker. Veja pelas imagens.",
  },
  {
    grupo: "atendimento",
    chave: "loja",
    fotos: 4,
    nome: "Loja com atendente no site e no WhatsApp",
    para: "Loja de roupas e calçados",
    texto:
      "A mesma atendente responde no site e no WhatsApp: ajuda a escolher o tamanho pelas medidas, recomenda peças e coloca no carrinho. As regras da loja decidem a resposta e a IA só deixa o texto natural, então ela não inventa preço nem estoque.",
    detalhes: [],
    stack: ["React", "TypeScript", "Tailwind", "Groq (IA)"],
    demo: "https://loja-chat-ia.vercel.app",
    codigo: "https://github.com/William-Bos/loja-chat-ia",
  },
  {
    grupo: "automacao",
    chave: "automatizador",
    fotos: 5,
    nome: "Robôs que trabalham dentro de outros sistemas",
    para: "Empresa que usa portal de fornecedor e sistema antigo",
    texto:
      "Você monta o robô ligando blocos: entrar no portal, baixar o pedido, ler a planilha, cadastrar no sistema de gestão. Ele roda no horário marcado, mostra cada passo e, se uma linha der erro, dá para corrigir e reprocessar só ela.",
    detalhes: [],
    stack: ["Java", "Spring Boot", "Playwright", "React", "PostgreSQL"],
    demo: "",
    codigo: "https://github.com/William-Bos/automatizador",
    obs: "Roda no computador do cliente com Docker. Veja pelas imagens.",
  },
  {
    grupo: "automacao",
    chave: "fretamento",
    fotos: 5,
    nome: "E-mails que viram ordens de serviço",
    para: "Empresa de fretamento",
    texto:
      "Os pedidos chegam por e-mail, em planilha, PDF ou foto de ofício. O sistema lê, monta a ordem de serviço, aponta o que está faltando, avisa de pedido duplicado e de motorista com dois serviços no mesmo horário. Uma pessoa confere e manda para o sistema da empresa.",
    detalhes: [],
    stack: ["JavaScript", "Tailwind", "Groq (IA)", "Leitura de PDF e imagem"],
    demo: "",
    codigo: "",
  },
  {
    grupo: "sistemas",
    chave: "redacoes",
    fotos: 4,
    nome: "Plataforma de correção de redações",
    para: "Curso preparatório",
    texto:
      "O aluno envia a redação em PDF, Word ou foto. O corretor abre o arquivo na tela, dá a nota por competência e escreve os comentários. O aluno é avisado e recebe a devolutiva em PDF.",
    detalhes: [],
    stack: ["React", "TypeScript", "Tailwind"],
    demo: "https://correcao-redacoes.vercel.app",
    codigo: "https://github.com/William-Bos/correcao-redacoes",
  },
  {
    grupo: "sistemas",
    chave: "exames",
    fotos: 5,
    nome: "App para marcar exames",
    para: "Rede de clínicas e laboratórios",
    texto:
      "Funciona como um app de delivery, só que de exames: busca, compara clínicas pelas avaliações, mostra o preparo do exame, agenda e paga com Pix. Tem uma assistente que tira dúvidas e leva até o agendamento.",
    detalhes: [],
    stack: ["JavaScript", "PWA", "Groq (IA)"],
    demo: "https://app-agendamento-exames.vercel.app",
    codigo: "https://github.com/William-Bos/app-agendamento-exames",
  },
  {
    grupo: "sistemas",
    chave: "turismo",
    fotos: 4,
    nome: "Painel financeiro de agência de turismo",
    para: "Agência de viagens em grupo",
    texto:
      "Junta as cobranças do Asaas num painel só: fluxo de caixa do ano, resultado de cada viagem em grupo, efeito do câmbio e quais clientes pagam em dia, para a agência decidir a quem oferecer condição melhor.",
    detalhes: [],
    stack: ["JavaScript", "Tailwind", "API do Asaas (simulada)"],
    demo: "https://painel-agencia-turismo.vercel.app",
    codigo: "https://github.com/William-Bos/painel-agencia-turismo",
  },
  {
    grupo: "sistemas",
    chave: "ciclo",
    fotos: 4,
    nome: "Gestão de serviços recorrentes com filiais",
    para: "Empresa com várias sucursais (em espanhol)",
    texto:
      "Cada filial contrata limpeza, manutenção e outros serviços fixos. O sistema gera as ordens sozinho, pede aprovação por valor, controla o orçamento de cada filial e dá nota aos fornecedores pelo que eles cumprem.",
    detalhes: [],
    stack: ["JavaScript", "Tailwind", "API REST e webhooks (simulados)"],
    demo: "https://servicios-recurrentes.vercel.app",
    codigo: "https://github.com/William-Bos/servicios-recurrentes",
  },
  {
    grupo: "sistemas",
    chave: "central",
    fotos: 4,
    nome: "Central de tarefas da equipe",
    para: "Equipe pequena",
    texto:
      "Tarefas em lista, quadro, calendário e linha do tempo, carga de trabalho de cada pessoa, formulários e automações simples. Uma alternativa simples ao ClickUp para equipes pequenas, sem pagar por usuário.",
    detalhes: [],
    stack: ["JavaScript", "HTML", "CSS"],
    demo: "https://central-gestao-neon.vercel.app",
    codigo: "https://github.com/William-Bos/central-gestao",
  },
  {
    grupo: "sites",
    chave: "landings",
    fotos: 4,
    nome: "Três landing pages com uma ferramenta cada",
    para: "Ar-condicionado, fisioterapia e contabilidade",
    texto:
      "Cada página resolve uma dúvida antes do contato: calculadora de BTUs, escolha de horário pela parte do corpo que dói e simulador do limite do MEI. O pedido chega no WhatsApp com as respostas já escritas.",
    detalhes: [],
    stack: ["HTML", "CSS", "JavaScript", "Vite"],
    demo: "",
    codigo: "https://github.com/William-Bos/landing-pages",
  },
  {
    grupo: "sites",
    chave: "juntura",
    fotos: 3,
    nome: "Site institucional de empresa de tecnologia",
    para: "Software house",
    texto:
      "Páginas de serviços, cases, blog e contato, rápido e pronto para o Google. Para publicar um case ou texto novo basta criar um arquivo, sem mexer no código.",
    detalhes: [],
    stack: ["Astro", "Tailwind", "GSAP"],
    demo: "https://site-institucional-tech.vercel.app",
    codigo: "https://github.com/William-Bos/site-institucional-tech",
  },
  {
    grupo: "sites",
    chave: "refino",
    fotos: 3,
    nome: "Antes e depois de um site feito por IA",
    para: "Torrefação de café",
    texto:
      "Peguei um site com cara de gerado por IA e refiz: textos, tipografia, cores e componentes. A página de comparação tem um controle de arrastar e explica cada decisão.",
    detalhes: [],
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://refino-esboco-ia.vercel.app/comparar/",
    codigo: "https://github.com/William-Bos/refino-esboco-ia",
  },
  {
    grupo: "sites",
    chave: "protetores",
    fotos: 4,
    nome: "Plataforma infantil sobre animais e natureza",
    para: "Projeto educativo",
    texto:
      "Prévia feita para a proposta do cliente: história animada com narração em voz alta e uma missão em que a criança limpa o rio e planta árvores para ganhar a medalha. Ilustrações animadas sem nenhuma biblioteca.",
    detalhes: [],
    stack: ["HTML", "CSS", "SVG animado"],
    demo: "https://pequenos-protetores.vercel.app",
    codigo: "https://github.com/William-Bos/pequenos-protetores",
  },
];
