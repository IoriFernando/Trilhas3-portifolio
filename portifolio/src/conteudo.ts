// =====================================================================
// CONTEÚDO DO PORTFÓLIO
// Para atualizar a página, edite apenas este arquivo.
// Imagens ficam na pasta public/ e são referenciadas como "/nome.png".
// Campos marcados com "A PREENCHER" ainda precisam dos seus dados.
// =====================================================================

export const pessoa = {
  nome: "Iori Fernando",
  titulo: "Automações com IA · Análise de processos",
  cidade: "São Luís – MA",
  foto: "/iori.jpg", // deixe "" para esconder
  // Link do currículo em PDF (ex. "/curriculo.pdf" na pasta public/ ou um link do Drive). Deixe "" para esconder o botão.
  curriculo: "", // A PREENCHER
  // A PREENCHER: 2 a 3 frases sobre quem você é, o que busca e onde quer atuar.
  bio: "Participante do Programa Trilhas Inova 3, na trilha de Automações com IA. Mapeio processos de ponta a ponta, identifico gargalos e os resolvo com automações.",
};

// Deixe "" (vazio) para esconder um contato.
export const contatos = {
  email: "ioriacademico@gmail.com", 
  linkedin: "https://www.linkedin.com/in/iorifernando/", 
  github: "https://github.com/IoriFernando",
};

export const formacao = {
  programa: "Programa Trilhas Inova 3",
  instituicao: "SECTI / FAPEMA · Governo do Maranhão",
  periodo: "Ago – Dez 2026",
  cargaTotal: "400 h",
  trilhas: [
    {
      nome: "Automações com IA",
      carga: "300 h",
      descricao:
        "VSM, RPA, Make, Zapier, Power Automate, Power Apps, IA generativa, engenharia de prompt, ChatGPT, Copilot e LangChain.",
    },
    {
      nome: "Empreendedorismo e Inovação",
      carga: "100 h",
      descricao:
        "Comunicação, trabalho em equipe, inteligência emocional, mentalidade de crescimento, criatividade e networking.",
    },
  ],
  cursos: [
    {
      nome: "Do mapeamento de processos à automação",
      resumo: "Mapa AS-IS com VSM, lead time, gargalos, 5 Porquês, pensamento computacional, Make e RPA com UiPath.",
    },
    {
      nome: "Orquestração, integrações e indicadores",
      resumo: "Cenários que conversam entre si, HTTP e Webhooks, consumo de créditos e indicadores no Google Sheets.",
    },
    {
      nome: "Aplicativos e IA generativa",
      resumo: "Apps para rotinas de negócio, fundamentos e limites da IA, engenharia de prompt e controle de qualidade.",
    },
  ],
};

export const competencias = [
  {
    area: "Análise de processos",
    itens: ["VSM", "AS-IS / TO-BE", "Lead time", "Gargalos", "5 Porquês", "Pensamento computacional"],
  },
  {
    area: "Automação",
    itens: ["Make", "HTTP e Webhooks", "Google Forms", "Gmail", "RPA (UiPath)"],
  },
  {
    area: "Dados",
    itens: ["Google Sheets", "Regras em planilha", "Cálculo de prazos (SLA)", "Indicadores"],
  },
  {
    area: "IA generativa",
    itens: ["Engenharia de prompt", "Controle de qualidade de textos gerados por IA"],
  },
  {
    area: "Interpessoais",
    itens: ["Trabalho em dupla", "Comunicação", "Resolução de problemas"],
  },
];

export type Imagem = { src: string; legenda: string };
export type Projeto = {
  id: string;
  rotulo: string;
  titulo: string;
  resumo: string;
  equipe?: string;
  ferramentas: string[];
  numeros: { valor: string; texto: string }[];
  problema: string;
  solucao: string[];
  resultado: string;
  imagens: Imagem[];
  links: { texto: string; url: string }[];
};

export const projetos: Projeto[] = [
  {
    id: "desafio-01",
    rotulo: "Desafio 01 · Curso 1",
    titulo: "Liberação de colaborador para nova obra",
    resumo:
      "Estudo de caso na Manutenção Guarás: análise do processo com VSM e 5 Porquês, e uma automação que avisa o coordenador de Segurança assim que um colaborador fica apto para validação.",
    ferramentas: ["VSM", "5 Porquês", "Make", "Google Sheets", "Gmail"],
    numeros: [
      { valor: "26h34", texto: "de lead time no processo original" },
      { valor: "37 min", texto: "de trabalho efetivo; o resto era espera" },
      { valor: "≈ 67%", texto: "do tempo parado num único ponto: 17h46 aguardando validação" },
    ],
    problema:
      "A solicitação ficava pronta às 15:14, mas o coordenador só descobria às 9:00 do dia seguinte, porque ninguém era avisado quando o status mudava. A validação em si levava 5 minutos.",
    solucao: [
      "Google Sheets – Watch Changes identifica a mudança de status na planilha de controle.",
      "Um filtro deixa seguir só quando o novo status é “Apto para validação”.",
      "Gmail – Send an Email avisa o coordenador com colaborador, matrícula e obra.",
    ],
    resultado:
      "A mudança de status passa a gerar um aviso automático na hora, sem depender de alguém consultar a planilha. A mesma lógica pode ser reaproveitada no aviso para a Mobilização após a aprovação.",
    imagens: [
      { src: "/desafio01-mapa-as-is.png", legenda: "Mapa AS-IS com os quatro pontos de espera" },
      { src: "/desafio01-cenario-make.png", legenda: "Cenário no Make: Sheets → filtro → Gmail" },
      { src: "/desafio01-planilha-status.png", legenda: "Planilha de controle com a mudança de status" },
      { src: "/desafio01-email-notificacao.png", legenda: "E-mail recebido pelo coordenador de Segurança" },
    ],
    links: [{ texto: "Vídeo da demonstração", url: "https://youtu.be/X61n_wPJz3g" }],
  },
  {
    id: "desafio-02",
    rotulo: "Desafio 02 · Curso 2",
    titulo: "Gestão de chamados de manutenção elétrica",
    resumo:
      "Pedidos que chegavam por telefone e WhatsApp viram ordens de serviço com prioridade, equipe e prazo de atendimento, usando dois cenários no Make que conversam por HTTP e Webhook.",
    equipe: "Em dupla com Diego Alves Lopes",
    ferramentas: ["Google Forms", "Google Sheets", "Make", "HTTP", "Webhook"],
    numeros: [
      { valor: "2", texto: "cenários no Make, cada um com uma parte do processo" },
      { valor: "3", texto: "níveis de prioridade: CRÍTICA, ALTA e NORMAL" },
      { valor: "< 1 s", texto: "por execução do direcionamento, sem erros no teste" },
    ],
    problema:
      "Sem canal único, a prioridade dependia de quem recebia o pedido, um chamado com risco à segurança podia esperar atrás de um pedido simples e não havia prazo combinado com o solicitante.",
    solucao: [
      "Cenário 01 (Triagem): lê o chamado do formulário, classifica a prioridade pelo risco e pelo impacto e registra a ordem de serviço.",
      "O Cenário 01 envia um JSON enxuto por HTTP para o Webhook do Cenário 02.",
      "Cenário 02 (Direcionamento): consulta a aba de regras e preenche equipe, SLA, prazo de atendimento e status.",
    ],
    resultado:
      "Todo chamado passa a ter registro, prioridade objetiva, equipe responsável e prazo. Como as regras ficam na planilha, a empresa muda prazos e equipes sem mexer na automação.",
    imagens: [
      { src: "/desafio02-mapa-to-be.png", legenda: "Mapa TO-BE do processo de chamados" },
      { src: "/desafio02-cenario01-triagem.png", legenda: "Cenário 01: triagem e registro da OS" },
      { src: "/desafio02-cenario02-direcionamento.png", legenda: "Cenário 02: Webhook, regras e atualização da OS" },
      { src: "/desafio02-planilha-ordens-servico.png", legenda: "Ordens de serviço com prioridade e equipe" },
      { src: "/desafio02-planilha-sla-prazo.png", legenda: "SLA e prazo de atendimento calculados" },
    ],
    links: [],
  },
];
