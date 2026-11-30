export type LawExtraSection = {
  titulo: string;
  conteudo: string[];
};

export type Law = {
  id: string;
  simbolo?: string;
  iconKey?:
    | "shield"
    | "heart"
    | "school"
    | "health"
    | "brain"
    | "food"
    | "teacher"
    | "block"
    | "card"
    | "sunflower"
    | "clock"
    | "accessible"
    | "digital"
    | "money"
    | "bus"
    | "ticket"
    | "car"
    | "work"
    | "timer"
    | "stethoscope"
    | "chart";
  titulo: string;
  tituloCard?: string;
  descricao: string;
  descricaoCurta?: string;
  tag: string; // tag principal (para exibição)
  tags: string[]; // tags para filtro múltiplo
  numeroDaLei: string;
  nomePopular?: string;
  tipo?: string;
  checklists: string[];
  significadoParaResponsavel?: string;
  secoesExtras?: LawExtraSection[];
  fonte?: string;
};

export const searchOptions = [
  "Escola",
  "Saúde",
  "Terapias",
  "BPC",
  "Benefícios",
  "Isenção",
  "Carteirinha",
  "Trabalho",
  "Acessibilidade",
] as const;

export type SearchOption = (typeof searchOptions)[number];

/**
 * @rodrigoSandler — BACKEND: substituir por GET de leis/direitos (ex.: /laws ou /rights).
 * Manter formato compatível com o tipo `Law` (filtros por tag e busca textual no app).
 */
export const lawsMock: { results: number; direitosAutistas: Law[] } = {
  results: 21,
  direitosAutistas: [
    {
      id: "reconhecimento-pcd",
      simbolo: "🧩",
      iconKey: "shield",
      titulo: "Reconhecimento da pessoa autista como pessoa com deficiência",
      tituloCard: "Autista é PCD",
      descricao:
        "A pessoa com transtorno do espectro autista é considerada pessoa com deficiência para todos os efeitos legais.",
      descricaoCurta:
        "Autistas têm todos os direitos garantidos às pessoas com deficiência.",
      tag: "direito fundamental",
      tags: ["Saúde", "Escola", "Trabalho", "Benefícios", "Acessibilidade"],
      numeroDaLei: "12.764/2012",
      nomePopular: "Lei Berenice Piana",
      tipo: "Lei federal",
      checklists: [
        "Garante que autistas tenham acesso aos direitos da pessoa com deficiência.",
        "Permite o acesso a políticas públicas de inclusão.",
        "Serve como base para prioridade, acessibilidade, educação inclusiva, saúde, trabalho e assistência social.",
        "Reconhece o TEA como condição protegida juridicamente.",
      ],
      significadoParaResponsavel:
        "Seu filho ou familiar autista tem, por lei, os mesmos direitos que qualquer pessoa com deficiência — isso inclui escola, saúde, benefícios, transporte e muito mais.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm",
    },
    {
      id: "vida-digna",
      simbolo: "❤️",
      iconKey: "heart",
      titulo: "Direito à vida digna, integridade e desenvolvimento",
      tituloCard: "Vida digna e segurança",
      descricao:
        "Garante à pessoa autista o direito à vida digna, à integridade física e moral, ao livre desenvolvimento da personalidade, à segurança e ao lazer.",
      descricaoCurta:
        "Direito à dignidade, segurança, lazer e desenvolvimento pessoal.",
      tag: "vida e dignidade",
      tags: ["Saúde"],
      numeroDaLei: "12.764/2012",
      nomePopular: "Lei Berenice Piana",
      tipo: "Lei federal",
      checklists: [
        "Garante respeito à dignidade da pessoa autista.",
        "Garante proteção da integridade física e moral.",
        "Garante direito à segurança.",
        "Garante direito ao lazer.",
        "Garante livre desenvolvimento da personalidade.",
      ],
      significadoParaResponsavel:
        "Nenhuma instituição, escola ou serviço pode tratar sua pessoa autista de forma humilhante, restritiva ou desrespeitosa. A lei protege a dignidade dela em todos os âmbitos.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm",
    },
    {
      id: "protecao-discriminacao",
      simbolo: "🛡️",
      iconKey: "shield",
      titulo: "Proteção contra abuso, exploração e discriminação",
      tituloCard: "Proteção contra discriminação",
      descricao:
        "A pessoa autista tem direito à proteção contra qualquer forma de abuso, exploração, tratamento desumano ou degradante e discriminação.",
      descricaoCurta: "Proibição de qualquer forma de abuso ou discriminação.",
      tag: "anti-discriminação",
      tags: ["Escola", "Trabalho", "Saúde"],
      numeroDaLei: "12.764/2012 e 13.146/2015",
      nomePopular: "Lei Berenice Piana e Lei Brasileira de Inclusão",
      tipo: "Lei federal",
      checklists: [
        "Protege contra discriminação em razão do autismo.",
        "Protege contra tratamento desumano ou degradante.",
        "Protege contra violência, negligência, abuso e exploração.",
        "Garante igualdade de oportunidades.",
        "Impede exclusão social por motivo de deficiência.",
      ],
      significadoParaResponsavel:
        "Se sua pessoa autista for maltratada, excluída ou discriminada em qualquer ambiente — escola, hospital, trabalho ou serviço público — isso é ilegal e pode ser denunciado.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm",
    },
    {
      id: "saude-sus",
      simbolo: "🏥",
      iconKey: "health",
      titulo: "Direito à saúde pelo SUS",
      tituloCard: "Saúde integral pelo SUS",
      descricao:
        "Garante acesso a ações e serviços de saúde, com atenção integral às necessidades da pessoa autista.",
      descricaoCurta:
        "Diagnóstico precoce, atendimento multiprofissional e acesso a medicamentos pelo SUS.",
      tag: "saúde pelo SUS",
      tags: ["Saúde"],
      numeroDaLei: "12.764/2012",
      nomePopular: "Lei Berenice Piana",
      tipo: "Lei federal",
      checklists: [
        "Garante diagnóstico precoce.",
        "Garante atendimento multiprofissional.",
        "Garante acesso a medicamentos.",
        "Garante informações que auxiliem no diagnóstico e no tratamento.",
        "Garante atendimento voltado às necessidades específicas da pessoa autista.",
        "Garante acesso à nutrição adequada e à terapia nutricional.",
      ],
      significadoParaResponsavel:
        "Pelo SUS, seu familiar tem direito a diagnóstico, acompanhamento com equipe multiprofissional (psicólogo, fonoaudiólogo, terapeuta ocupacional) e medicamentos — sem pagar por isso.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm",
    },
    {
      id: "diagnostico-adultos",
      simbolo: "🧠",
      iconKey: "brain",
      titulo: "Investigação diagnóstica do autismo em adultos",
      tituloCard: "Diagnóstico tardio reconhecido",
      descricao:
        "A legislação passou a incentivar a investigação diagnóstica do transtorno do espectro autista também em pessoas adultas.",
      descricaoCurta: "Lei reconhece a importância do diagnóstico em adultos.",
      tag: "diagnóstico tardio",
      tags: ["Saúde"],
      numeroDaLei: "15.256/2025",
      nomePopular: "Alteração da Lei Berenice Piana",
      tipo: "Lei federal",
      checklists: [
        "Reconhece a importância do diagnóstico em adultos.",
        "Incentiva investigação diagnóstica mesmo fora da infância.",
        "Ajuda pessoas com diagnóstico tardio a acessarem direitos.",
        "Fortalece políticas de identificação e cuidado ao TEA ao longo da vida.",
      ],
      significadoParaResponsavel:
        "Se você ou um familiar recebeu o diagnóstico de autismo já na vida adulta, a lei reconhece isso e garante acesso aos mesmos direitos — não é necessário ser criança para ser protegido.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15256.htm",
    },
    {
      id: "nutricao",
      simbolo: "🥗",
      iconKey: "food",
      titulo: "Direito à nutrição adequada e terapia nutricional",
      tituloCard: "Nutrição e alimentação",
      descricao:
        "A legislação passou a especificar a nutrição adequada e a terapia nutricional dentro dos direitos de saúde da pessoa autista.",
      descricaoCurta:
        "Direito à atenção nutricional especializada como parte do cuidado em saúde.",
      tag: "nutrição e saúde",
      tags: ["Saúde", "Terapias"],
      numeroDaLei: "15.131/2025",
      nomePopular: "Alteração da Lei Berenice Piana",
      tipo: "Lei federal",
      checklists: [
        "Garante atenção à alimentação da pessoa autista.",
        "Reconhece necessidades nutricionais específicas.",
        "Inclui terapia nutricional como parte do cuidado.",
        "Apoia pessoas autistas com seletividade alimentar ou necessidades alimentares especiais.",
      ],
      significadoParaResponsavel:
        "Se sua pessoa autista tem seletividade alimentar ou necessidades nutricionais especiais, a lei garante que isso seja tratado como parte do cuidado em saúde — não apenas como questão comportamental.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2025/Lei/L15131.htm",
    },
    {
      id: "educacao-inclusiva",
      simbolo: "🏫",
      iconKey: "school",
      titulo: "Direito à educação inclusiva",
      tituloCard: "Escola inclusiva",
      descricao:
        "A pessoa autista tem direito à educação e ao ensino profissionalizante, preferencialmente na rede regular de ensino, com os apoios necessários.",
      descricaoCurta:
        "Direito à escola regular com todos os apoios necessários.",
      tag: "educação inclusiva",
      tags: ["Escola"],
      numeroDaLei: "12.764/2012, 13.146/2015 e 9.394/1996",
      nomePopular: "Lei Berenice Piana, LBI e LDB",
      tipo: "Lei federal",
      checklists: [
        "Garante acesso à escola regular.",
        "Garante acesso ao ensino profissionalizante.",
        "Garante atendimento educacional especializado quando necessário.",
        "Garante adaptações e recursos de acessibilidade.",
        "Proíbe exclusão escolar por motivo de deficiência.",
        "Garante igualdade de condições para acesso e permanência na escola.",
      ],
      significadoParaResponsavel:
        "Seu filho autista tem direito a estudar na escola regular — com adaptações, apoio especializado e sem ser excluído. A escola não pode alegar que 'não tem estrutura' para recusar.",
      fonte: "https://www.planalto.gov.br/ccivil_03/leis/l9394.htm",
    },
    {
      id: "acompanhante-escolar",
      simbolo: "👩‍🏫",
      iconKey: "teacher",
      titulo: "Direito a acompanhante especializado na escola",
      tituloCard: "Acompanhante escolar",
      descricao:
        "Quando comprovada a necessidade, a pessoa autista incluída em classe comum do ensino regular tem direito a acompanhante especializado.",
      descricaoCurta:
        "Acompanhante especializado em sala de aula quando necessário.",
      tag: "acompanhante escolar",
      tags: ["Escola"],
      numeroDaLei: "12.764/2012",
      nomePopular: "Lei Berenice Piana",
      tipo: "Lei federal",
      checklists: [
        "Garante acompanhante especializado quando houver necessidade comprovada.",
        "Auxilia na inclusão em sala regular.",
        "Ajuda na comunicação, rotina, autonomia e participação escolar.",
        "Evita que a falta de suporte impeça a frequência escolar.",
      ],
      significadoParaResponsavel:
        "Se seu filho precisa de apoio para participar da aula — na comunicação, na rotina ou no comportamento — a escola deve providenciar um acompanhante especializado. Isso precisa ser documentado.",
      secoesExtras: [
        {
          titulo: "Como solicitar",
          conteudo: [
            "Peça por escrito à direção da escola.",
            "Apresente laudo médico ou relatório terapêutico que justifique a necessidade.",
            "Se houver recusa, registre em ata e acione o Conselho Tutelar ou a Secretaria de Educação.",
          ],
        },
      ],
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm",
    },
    {
      id: "proibicao-recusa-matricula",
      simbolo: "🚫",
      iconKey: "block",
      titulo: "Proibição de recusa de matrícula",
      tituloCard: "Matrícula não pode ser recusada",
      descricao:
        "A recusa de matrícula de aluno autista ou com outra deficiência pode gerar punição ao gestor escolar ou autoridade competente.",
      descricaoCurta:
        "A escola que recusar matrícula por autismo pode ser multada.",
      tag: "matrícula garantida",
      tags: ["Escola"],
      numeroDaLei: "12.764/2012",
      nomePopular: "Lei Berenice Piana",
      tipo: "Lei federal",
      checklists: [
        "Proíbe a escola de recusar matrícula por motivo de autismo.",
        "Protege o aluno autista contra exclusão escolar.",
        "Prevê multa de 3 a 20 salários-mínimos para o gestor que recusar matrícula.",
        "Em caso de reincidência, pode gerar perda do cargo.",
        "Reforça o direito à educação inclusiva.",
      ],
      significadoParaResponsavel:
        "Se uma escola — pública ou particular — recusar a matrícula por causa do autismo, isso é crime com multa prevista em lei. Você pode (e deve) denunciar ao Conselho Tutelar, ao MEC ou ao Ministério Público.",
      secoesExtras: [
        {
          titulo: "O que fazer em caso de recusa",
          conteudo: [
            "Solicite a recusa por escrito.",
            "Registre boletim de ocorrência.",
            "Denuncie ao Conselho Tutelar do município.",
            "Denuncie à Secretaria Municipal ou Estadual de Educação.",
            "Acione o Ministério Público se necessário.",
          ],
        },
      ],
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm",
    },
    {
      id: "ciptea",
      simbolo: "🪪",
      iconKey: "card",
      titulo: "Carteira de Identificação da Pessoa com Transtorno do Espectro Autista",
      tituloCard: "CIPTEA — Carteirinha do Autista",
      descricao:
        "Cria a Ciptea, documento voltado a garantir atenção integral, pronto atendimento e prioridade no atendimento e no acesso aos serviços públicos e privados.",
      descricaoCurta:
        "Documento oficial que garante prioridade e acesso facilitado a serviços.",
      tag: "CIPTEA",
      tags: ["Carteirinha"],
      numeroDaLei: "13.977/2020",
      nomePopular: "Lei Romeo Mion",
      tipo: "Lei federal",
      checklists: [
        "Garante documento de identificação específico para pessoa autista.",
        "Facilita comprovação da condição de autista.",
        "Ajuda no acesso à prioridade de atendimento.",
        "Auxilia no acesso a serviços públicos e privados.",
        "Garante mais segurança em situações de emergência ou atendimento.",
        "Tem validade de 5 anos e é expedida pelos estados e municípios.",
        "Deve ser solicitada com relatório médico com CID correspondente.",
      ],
      significadoParaResponsavel:
        "A CIPTEA é o documento oficial do autista. Com ela, fica mais fácil comprovar o diagnóstico e acessar filas preferenciais, serviços de saúde e outros direitos — sem precisar carregar laudos volumosos.",
      secoesExtras: [
        {
          titulo: "Como solicitar a CIPTEA",
          conteudo: [
            "Procure o órgão responsável no seu município ou estado (geralmente a Secretaria de Assistência Social ou Saúde).",
            "Leve relatório médico com CID do TEA (F84.0, F84.1, F84.5, entre outros).",
            "Apresente documentos pessoais do autista e do responsável.",
            "A emissão é gratuita.",
          ],
        },
      ],
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l13977.htm",
    },
    {
      id: "cordao-girassol",
      simbolo: "🌻",
      iconKey: "sunflower",
      titulo: "Cordão de girassol para deficiências ocultas",
      tituloCard: "Cordão Girassol",
      descricao:
        "Institui o cordão com desenhos de girassóis como símbolo nacional de identificação de pessoas com deficiências ocultas, como pode ocorrer com pessoas autistas.",
      descricaoCurta:
        "Símbolo voluntário que sinaliza deficiência não aparente.",
      tag: "deficiência oculta",
      tags: ["Carteirinha"],
      numeroDaLei: "14.624/2023",
      nomePopular: "Lei do Cordão de Girassol",
      tipo: "Lei federal",
      checklists: [
        "Permite identificação voluntária de deficiência oculta.",
        "Ajuda a sinalizar necessidade de apoio, paciência ou atendimento adequado.",
        "Pode facilitar o reconhecimento em filas, transportes, aeroportos, escolas e serviços.",
        "Não substitui documentos comprobatórios quando eles forem exigidos.",
      ],
      significadoParaResponsavel:
        "O cordão de girassol é um símbolo discreto que seu filho pode usar para indicar que tem uma deficiência não visível. Funcionários de aeroportos, shoppings e serviços são orientados a reconhecê-lo e oferecer apoio.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14624.htm",
    },
    {
      id: "atendimento-prioritario",
      simbolo: "⏱️",
      iconKey: "clock",
      titulo: "Atendimento prioritário",
      tituloCard: "Fila prioritária",
      descricao:
        "Pessoas com transtorno do espectro autista têm direito a atendimento prioritário em serviços públicos e privados.",
      descricaoCurta: "Direito à fila preferencial em todos os serviços.",
      tag: "fila prioritária",
      tags: ["Benefícios", "Carteirinha"],
      numeroDaLei: "10.048/2000 e 14.626/2023",
      nomePopular: "Lei do Atendimento Prioritário",
      tipo: "Lei federal",
      checklists: [
        "Garante prioridade em filas e atendimentos.",
        "Garante prioridade em órgãos públicos.",
        "Garante prioridade em estabelecimentos privados de atendimento ao público.",
        "Pode envolver caixas, guichês, postos, linhas ou atendentes específicos.",
        "Contempla pessoas autistas expressamente após atualização da lei.",
      ],
      significadoParaResponsavel:
        "Em bancos, hospitais, farmácias, repartições públicas e muitos outros estabelecimentos, sua pessoa autista tem direito à fila preferencial — mesmo que a deficiência não seja visível. A CIPTEA ajuda a comprovar.",
      fonte: "https://www.planalto.gov.br/ccivil_03/leis/l10048.htm",
    },
    {
      id: "acessibilidade",
      simbolo: "♿",
      iconKey: "accessible",
      titulo: "Direito à acessibilidade",
      tituloCard: "Acessibilidade em todos os espaços",
      descricao:
        "Garante eliminação de barreiras físicas, comunicacionais, tecnológicas e atitudinais para pessoas com deficiência, incluindo autistas.",
      descricaoCurta:
        "Eliminação de barreiras físicas, de comunicação e atitudinais.",
      tag: "acessibilidade",
      tags: ["Acessibilidade"],
      numeroDaLei: "10.098/2000 e 13.146/2015",
      nomePopular: "Lei da Acessibilidade e Lei Brasileira de Inclusão",
      tipo: "Lei federal",
      checklists: [
        "Garante acessibilidade em espaços públicos e privados de uso coletivo.",
        "Garante adaptação razoável quando necessária.",
        "Garante eliminação de barreiras que dificultem participação social.",
        "Inclui acessibilidade na comunicação e na informação.",
        "Inclui acessibilidade em tecnologias e serviços digitais.",
        "Reforça o direito de ir e vir com segurança e autonomia.",
      ],
      significadoParaResponsavel:
        "Espaços públicos e privados precisam ser acessíveis não só fisicamente, mas também em termos de comunicação e atitude. Isso inclui sinalização clara, ambientes com menos estímulos sensoriais quando necessário, e atendimento respeitoso.",
      fonte: "https://www.planalto.gov.br/ccivil_03/leis/l10098.htm",
    },
    {
      id: "acessibilidade-digital",
      simbolo: "💻",
      iconKey: "digital",
      titulo: "Direito à acessibilidade digital",
      tituloCard: "Sites e serviços digitais acessíveis",
      descricao:
        "Órgãos públicos devem adotar medidas para garantir acessibilidade em seus sites e conteúdos digitais, contemplando pessoas com deficiência.",
      descricaoCurta:
        "Sites e serviços do governo devem ser acessíveis a pessoas com deficiência.",
      tag: "acessibilidade digital",
      tags: ["Acessibilidade"],
      numeroDaLei: "12.527/2011 e 13.146/2015",
      nomePopular: "Lei de Acesso à Informação e LBI",
      tipo: "Lei federal",
      checklists: [
        "Garante acesso à informação pública em formato acessível.",
        "Exige medidas de acessibilidade em sites oficiais (padrão eMAG).",
        "Favorece autonomia no acesso a serviços digitais.",
        "Ajuda pessoas autistas que dependem de comunicação clara, previsível e acessível.",
        "Contribui para inclusão digital e cidadania.",
      ],
      significadoParaResponsavel:
        "Os sites do governo devem funcionar de forma clara e acessível — com linguagem simples, boa navegação e compatibilidade com recursos de acessibilidade. Isso é especialmente importante para pessoas autistas que acessam serviços digitalmente.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm",
    },
    {
      id: "bpc",
      simbolo: "💰",
      iconKey: "money",
      titulo: "Benefício de Prestação Continuada",
      tituloCard: "BPC — Benefício assistencial",
      descricao:
        "Pessoa autista, por ser considerada pessoa com deficiência, pode ter direito ao BPC/LOAS quando preencher os requisitos legais de deficiência e vulnerabilidade socioeconômica.",
      descricaoCurta:
        "1 salário mínimo mensal para autistas em situação de vulnerabilidade.",
      tag: "BPC / LOAS",
      tags: ["BPC"],
      numeroDaLei: "8.742/1993",
      nomePopular: "LOAS / BPC",
      tipo: "Lei federal",
      checklists: [
        "Pode garantir 1 salário mínimo mensal.",
        "Não exige contribuição prévia ao INSS.",
        "Depende de avaliação da deficiência e da situação socioeconômica.",
        "É destinado a pessoas com deficiência que não conseguem prover a própria manutenção.",
        "Pode contemplar pessoas autistas em situação de vulnerabilidade.",
      ],
      significadoParaResponsavel:
        "Se sua família tem renda baixa e a pessoa autista tem limitações significativas, ela pode ter direito a 1 salário mínimo por mês pelo INSS — sem precisar ter contribuído antes. A avaliação é feita pelo INSS com critérios de renda e funcionalidade.",
      secoesExtras: [
        {
          titulo: "Como solicitar o BPC",
          conteudo: [
            "Agende atendimento em uma agência do INSS ou pelo aplicativo Meu INSS.",
            "Leve laudo médico com diagnóstico de TEA e documentos pessoais.",
            "O INSS fará uma avaliação médica e social.",
            "A renda familiar per capita deve ser inferior a 1/4 do salário mínimo.",
          ],
        },
      ],
      fonte: "https://www.planalto.gov.br/ccivil_03/leis/l8742.htm",
    },
    {
      id: "passe-livre",
      simbolo: "🚌",
      iconKey: "bus",
      titulo: "Passe livre no transporte coletivo interestadual",
      tituloCard: "Passe livre interestadual",
      descricao:
        "Pessoas com deficiência comprovadamente carentes podem ter direito ao passe livre no sistema de transporte coletivo interestadual.",
      descricaoCurta:
        "Transporte interestadual gratuito para autistas em situação de vulnerabilidade.",
      tag: "passe livre",
      tags: ["Benefícios"],
      numeroDaLei: "8.899/1994",
      nomePopular: "Lei do Passe Livre",
      tipo: "Lei federal",
      checklists: [
        "Pode garantir transporte interestadual gratuito.",
        "Aplica-se a pessoas com deficiência comprovadamente carentes.",
        "Pode contemplar pessoas autistas por serem consideradas pessoas com deficiência.",
        "Depende de comprovação conforme regras do programa.",
        "Facilita deslocamento para tratamento, estudo, família ou outras necessidades.",
      ],
      significadoParaResponsavel:
        "Se você precisa viajar entre estados com sua pessoa autista para tratamentos, consultas ou outros fins e a família tem baixa renda, é possível solicitar passagens gratuitas em ônibus interestaduais.",
      fonte: "https://www.planalto.gov.br/ccivil_03/leis/l8899.htm",
    },
    {
      id: "meia-entrada",
      simbolo: "🎟️",
      iconKey: "ticket",
      titulo: "Meia-entrada em eventos culturais, esportivos e de lazer",
      tituloCard: "Meia-entrada",
      descricao:
        "Pessoas com deficiência têm direito ao benefício da meia-entrada em eventos artístico-culturais e esportivos; em determinadas situações, o acompanhante também pode ter o benefício.",
      descricaoCurta:
        "50% de desconto em eventos culturais, esportivos e de lazer.",
      tag: "meia-entrada",
      tags: ["Benefícios"],
      numeroDaLei: "12.933/2013 e Decreto 8.537/2015",
      nomePopular: "Lei da Meia-Entrada",
      tipo: "Lei federal",
      checklists: [
        "Garante pagamento de metade do valor do ingresso.",
        "Aplica-se a eventos culturais, esportivos, de lazer e entretenimento conforme a lei.",
        "Contempla pessoas autistas por serem consideradas pessoas com deficiência.",
        "Pode contemplar acompanhante quando comprovada a necessidade.",
        "Amplia acesso à cultura, esporte e lazer.",
      ],
      significadoParaResponsavel:
        "Cinemas, teatros, shows, museus, estádios — sua pessoa autista tem direito a meia-entrada. Em alguns casos, quem acompanha também tem desconto. Leve a CIPTEA ou laudo para comprovar.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12933.htm",
    },
    {
      id: "isencao-ipi",
      simbolo: "🚗",
      iconKey: "car",
      titulo: "Isenção de IPI na compra de automóvel",
      tituloCard: "Isenção de IPI — Carro",
      descricao:
        "A legislação federal prevê isenção de IPI na aquisição de automóveis para pessoas com deficiência, incluindo pessoas com transtorno do espectro autista, conforme critérios legais.",
      descricaoCurta:
        "Compra de carro com isenção de IPI para autistas e seus responsáveis.",
      tag: "isenção de IPI",
      tags: ["Isenção"],
      numeroDaLei: "8.989/1995",
      nomePopular: "Lei de Isenção de IPI para PCD",
      tipo: "Lei federal",
      checklists: [
        "Pode garantir isenção de IPI na compra de veículo.",
        "Inclui pessoas com transtorno do espectro autista.",
        "Pode ser utilizado diretamente ou por representante legal, conforme o caso.",
        "Depende de cumprimento dos critérios e procedimentos da Receita Federal.",
        "Ajuda no transporte para terapias, escola, trabalho e atividades do dia a dia.",
      ],
      significadoParaResponsavel:
        "Famílias de pessoas autistas podem comprar um carro com isenção de IPI — o que pode significar uma economia expressiva. O processo é feito pela Receita Federal com laudo médico e documentação específica.",
      secoesExtras: [
        {
          titulo: "Como solicitar",
          conteudo: [
            "Acesse o portal e-CAC da Receita Federal.",
            "Solicite o laudo de avaliação de deficiência junto a um médico habilitado.",
            "Apresente os documentos exigidos pela Receita Federal.",
            "O benefício tem prazo e condições de uso — consulte as regras vigentes.",
          ],
        },
      ],
      fonte:
        "https://www.planalto.gov.br/ccivil_03/leis/L8989compilado.htm",
    },
    {
      id: "trabalho-inclusao",
      simbolo: "💼",
      iconKey: "work",
      titulo: "Direito ao trabalho e inclusão profissional",
      tituloCard: "Inclusão no trabalho",
      descricao:
        "Pessoas autistas têm direito ao acesso ao mercado de trabalho e podem ser contempladas por políticas de inclusão profissional da pessoa com deficiência.",
      descricaoCurta:
        "Acesso ao mercado de trabalho e vagas reservadas por lei.",
      tag: "cotas de trabalho",
      tags: ["Trabalho"],
      numeroDaLei: "12.764/2012, 13.146/2015 e 8.213/1991",
      nomePopular: "Lei Berenice Piana, LBI e Lei de Cotas",
      tipo: "Lei federal",
      checklists: [
        "Garante acesso ao mercado de trabalho.",
        "Protege contra discriminação no trabalho.",
        "Permite participação em vagas destinadas a pessoas com deficiência (Lei de Cotas).",
        "Estimula adaptação razoável no ambiente profissional.",
        "Reforça inclusão, autonomia e participação econômica.",
      ],
      significadoParaResponsavel:
        "Pessoas autistas podem concorrer às vagas reservadas para PCD em empresas com mais de 100 funcionários. Além disso, a empresa é obrigada a fazer adaptações razoáveis para que o trabalho seja possível.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/leis/l8213compilado.htm",
    },
    {
      id: "horario-especial-servidor",
      simbolo: "🕒",
      iconKey: "timer",
      titulo: "Horário especial para servidor público federal com familiar com deficiência",
      tituloCard: "Horário especial para cuidador",
      descricao:
        "Servidor público federal que tenha cônjuge, filho ou dependente com deficiência pode ter direito a horário especial, nos termos da Lei 8.112/1990 alterada pela Lei 13.370/2016.",
      descricaoCurta:
        "Servidor público federal pode ter horário diferenciado para cuidar de familiar autista.",
      tag: "horário especial",
      tags: ["Trabalho"],
      numeroDaLei: "13.370/2016",
      nomePopular: "Horário especial do servidor cuidador",
      tipo: "Lei federal",
      checklists: [
        "Pode beneficiar pais ou responsáveis de pessoa autista.",
        "Permite horário especial ao servidor público federal nas hipóteses legais.",
        "Ajuda a conciliar trabalho com cuidados, terapias e acompanhamento.",
        "Aplica-se no âmbito do serviço público federal.",
        "Pode depender de avaliação e procedimento administrativo.",
      ],
      significadoParaResponsavel:
        "Se você é servidor público federal e cuida de uma pessoa autista, pode ter direito a um horário de trabalho diferenciado — para conseguir levar às terapias, consultas e acompanhamentos necessários.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13370.htm",
    },
    {
      id: "plano-saude-terapias",
      simbolo: "🩺",
      iconKey: "stethoscope",
      titulo: "Cobertura de terapias por planos de saúde",
      tituloCard: "Terapias pelo plano de saúde",
      descricao:
        "Na saúde suplementar, a ANS ampliou a cobertura para tratamento de transtornos globais do desenvolvimento, incluindo TEA, com cobertura obrigatória para métodos indicados pelo médico assistente.",
      descricaoCurta:
        "Planos de saúde são obrigados a cobrir terapias indicadas para autistas.",
      tag: "plano de saúde",
      tags: ["Terapias", "Saúde"],
      numeroDaLei: "Lei 9.656/1998, RN ANS 539/2022 e RN ANS 541/2022",
      nomePopular: "Cobertura terapêutica para TEA",
      tipo: "Lei federal e norma regulatória",
      checklists: [
        "Garante cobertura obrigatória para tratamento conforme indicação médica.",
        "Abrange transtornos classificados na CID F84.",
        "Inclui sessões com fonoaudiólogos, psicólogos, terapeutas ocupacionais e fisioterapeutas.",
        "Pode contemplar métodos como ABA, Denver e Integração Sensorial quando indicados pelo médico.",
        "Depende do tipo de plano, segmentação contratada e regras da saúde suplementar.",
      ],
      significadoParaResponsavel:
        "Se seu familiar tem plano de saúde, o plano é obrigado a cobrir as terapias indicadas pelo médico — fono, psico, TO, fisio e métodos como ABA. Negativas indevidas podem ser contestadas na ANS.",
      secoesExtras: [
        {
          titulo: "O que fazer se o plano negar cobertura",
          conteudo: [
            "Peça a negativa por escrito com justificativa.",
            "Registre reclamação no site da ANS (www.ans.gov.br).",
            "Consulte um advogado especializado em direito à saúde.",
            "Em casos urgentes, é possível obter tutela de urgência na Justiça.",
          ],
        },
      ],
      fonte:
        "https://www.gov.br/ans/pt-br/assuntos/noticias/beneficiario/ans-altera-regras-de-cobertura-para-tratamento-de-transtornos-globais-do-desenvolvimento",
    },
    {
      id: "censo-autismo",
      simbolo: "📊",
      iconKey: "chart",
      titulo: "Inclusão do autismo em censos e estatísticas",
      tituloCard: "Autismo nos dados oficiais",
      descricao:
        "A legislação determina a inclusão de especificidades do transtorno do espectro autista nos censos demográficos, ajudando na formulação de políticas públicas.",
      descricaoCurta:
        "O governo é obrigado a coletar e publicar dados sobre a população autista.",
      tag: "dados oficiais",
      tags: ["Saúde"],
      numeroDaLei: "13.861/2019",
      nomePopular: "Lei de inclusão do autismo no censo",
      tipo: "Lei federal",
      checklists: [
        "Inclui dados sobre autismo em levantamentos oficiais.",
        "Ajuda o poder público a dimensionar a população autista.",
        "Apoia criação de políticas públicas mais adequadas.",
        "Favorece planejamento de saúde, educação, assistência e inclusão.",
        "Dá mais visibilidade institucional à população autista.",
      ],
      significadoParaResponsavel:
        "Quanto mais dados o governo tem sobre a população autista, mais fácil é criar políticas públicas, abrir vagas terapêuticas e destinar recursos. Essa lei garante que o autismo seja contado — literalmente.",
      fonte:
        "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/L13861.htm",
    },
  ],
};