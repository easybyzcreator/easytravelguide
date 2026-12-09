export const TRIP_META = {
  header: {
    university: "ESTÁCIO DE SÁ | FOZ DO IGUAÇU - DEZEMBRO DE 2027",
    title: "VIAGEM A FOZ DO IGUAÇU"
  },
  dates: {
    start: "2027-12-13T05:30:00-03:00", // December 13th, 2027 at 5:30 AM (meeting time)
    startVoo: "2027-12-13T08:30:00-03:00"
  }
};

export const RECOMENDACOES_GERAIS = {
  intro: "Prepare-se para uma aventura inesquecível na tríplice fronteira! Teremos caminhadas e passeios em parques naturais, contato com a água e cruzamento de fronteiras internacionais. Planeje com antecedência seus calçados, mochila e vestimenta para aproveitar ao máximo.",
  mochila: [
    "Documento de identificação original com foto (RG atualizado ou Passaporte — obrigatório para cruzar fronteiras)",
    "Garrafinha de água dobrável/reutilizável",
    "Capa de chuva leve ou capa impermeável",
    "Protetor solar e repelente",
    "Remédios de uso pessoal e antialérgicos",
    "Muda de roupa extra em saco plástico impermeável",
    "Calçado extra confortável para troca"
  ],
  mochilaNota: "A mochila acompanhará você durante os passeios nos parques naturais. Mantenha-a leve e bem organizada.",
  calcados: [
    "Não use salto alto, chinelos de dedo soltos ou sapatos com sola lisa.",
    "Prefira tênis de caminhada com boa aderência, sapatilhas esportivas ou papetes anatômicas fechadas.",
    "O calçado vai molhar no passeio de barco (Macuco Safari) e nas passarelas das Cataratas; leve um par reserva no hotel."
  ],
  importante: "Caminharemos bastante em áreas de parque, passarelas e terra batida. O conforto nos pés é essencial para aguentar toda a programação!"
};

export const DIAS_ITINERARIO = [
  {
    dayNum: 1,
    date: "13 de Dezembro",
    title: "Aeroporto, Check-in no Hotel e Marco das Três Fronteiras",
    intro: "Chegada da comitiva, acomodação e início da imersão cultural no Ponto do Pôr do Sol e espetáculo cultural das Três Fronteiras.",
    schedule: [
      "Aeroporto",
      "Hotel",
      "Almoço de Boas-Vindas",
      "Marco das Três Fronteiras",
      "Jantar Temático"
    ],
    trajeLabel: "Esporte Fino / Confortável",
    clothes: {
      men: [
        "Calça de sarja ou jeans escuro de corte clássico",
        "Camisa social, polo de tom neutro ou camiseta de boa qualidade",
        "Calçado fechado e confortável, sapatênis ou tênis discreto"
      ],
      women: [
        "Calça de alfaiataria, saia midi, vestido casual-elegante ou calça jeans escura",
        "Blusa social leve ou camiseta elegante com blazer leve",
        "Sapatilhas, rasteiras elegantes, papetes anatômicas ou tênis casual macio"
      ]
    },
    attention: "Primeiro dia de chegada e check-in. Mantenha seus documentos em local de fácil acesso para os deslocamentos iniciais."
  },
  {
    dayNum: 2,
    date: "14 de Dezembro",
    title: "Parque das Aves, Cataratas Brasil e Macuco Safari",
    intro: "Dia dedicado à biodiversidade da Mata Atlântica e à experiência visual no lado brasileiro do Parque Nacional do Iguaçu.",
    schedule: [
      "Hotel",
      "Parque das Aves",
      "Almoço Porto Canoas",
      "Cataratas Brasil",
      "Macuco Safari (Barco)",
      "Retorno ao Hotel"
    ],
    trajeLabel: "Esportivo Leve (Roupa Secável)",
    clothes: {
      men: [
        "Camiseta dry-fit ou de tecido esportivo leve (secagem rápida)",
        "Bermuda de tactel ou calça esportiva confortável",
        "Tênis com excelente aderência e meia esportiva macia",
        "Capa de chuva ou anorak leve"
      ],
      women: [
        "Legging, short esportivo ou calça de secagem rápida",
        "Camiseta dry-fit, regata confortável ou blusa de proteção UV",
        "Tênis de caminhada com boa aderência ou papete esportiva fechada",
        "Capa de chuva ou anorak leve"
      ]
    },
    attention: "Leve muda de roupa extra e capa impermeável para celular na mochila. O passeio de barco molha completamente!"
  },
  {
    dayNum: 3,
    date: "15 de Dezembro",
    title: "Compras em Ciudad del Este e Complexo Usina de Itaipu",
    intro: "Travessia da Ponte da Amizade para compras no Paraguai pela manhã e visita técnica/turística à maior geradora de energia limpa do planeta no fim da tarde.",
    schedule: [
      "Hotel",
      "Ponte da Amizade (Paraguai)",
      "Almoço Free Shop",
      "Usina de Itaipu (Visita Panorâmica)",
      "Jantar Churrascaria Rafain"
    ],
    trajeLabel: "Casual e Confortável",
    clothes: {
      men: [
        "Camiseta leve ou camisa polo confortável",
        "Bermuda ou calça jeans/sarja leve",
        "Tênis amaciado e confortável para caminhar no Paraguai"
      ],
      women: [
        "Vestido leve, macacão confortável, shorts ou calça leve",
        "Blusa ou camiseta fresca de algodão",
        "Sapatilha, papete confortável ou tênis macio"
      ]
    },
    attention: "Não esqueça o documento de identificação original com foto. Cuidado com pertences pessoais durante as compras na Ciudad del Este."
  },
  {
    dayNum: 4,
    date: "16 de Dezembro",
    title: "Cataratas do Lado Argentino e Retorno",
    intro: "Check-out do hotel e travessia da fronteira para visitar as passarelas superiores e a Garganta do Diabo em Puerto Iguazú.",
    schedule: [
      "Hotel e Check-out",
      "Fronteira Argentina",
      "Parque Nacional Iguazú",
      "Almoço Puerto Iguazú",
      "Aeroporto Foz"
    ],
    trajeLabel: "Esporte / Caminhada Confortável",
    clothes: {
      men: [
        "Camiseta esportiva ou camiseta de algodão confortável",
        "Bermuda de caminhada ou calça leve",
        "Tênis de trilha ou tênis com bom amortecimento",
        "Deixar casaco leve na mochila para o voo"
      ],
      women: [
        "Calça legging, calça esportiva leve ou shorts confortável",
        "Camiseta ou blusa leve de caminhada",
        "Tênis confortável de caminhada",
        "Deixar agasalho na mochila para o voo de volta"
      ]
    },
    attention: "As malas seguirão conosco no ônibus. Deixe os documentos de fronteira, casaco leve e medicamentos de uso pessoal fáceis de acessar na mochila de mão!"
  }
];

export const BAGAGEM_INFO = {
  franquia: {
    titulo: "Sua franquia de bagagem",
    peso: "ATÉ 10KG",
    dimensoes: "55 × 35 × 25cm",
    dimensoesSub: "Mala padrão de cabine",
    desc: "Cada participante tem direito a uma mala de até 10kg nos dois trechos (ida e volta) da viagem. A mala pode ser levada na cabine ou despachada gratuitamente no balcão. Para facilitar o embarque e deixar a cabine mais organizada, recomendamos o despacho voluntário.",
    mochilaDesc: "Você também pode levar uma mochila ou bolsa pessoal na cabine. Ela deve ser leve, compacta e caber sob o assento à sua frente."
  },
  mochilaItens: [
    "Documento físico original com foto (RG recente ou Passaporte)",
    "Celular, cabo de carregamento e Power Bank",
    "Medicamentos de uso pessoal e receitas",
    "Carteira, cartões, dinheiro e moeda local (Reais/Pesos)",
    "Garrafinha de água (vazia para passar pelo raio-X)",
    "Capa de chuva ou anorak leve",
    "Casaco/Agasalho para o voo",
    "Muda de roupa extra (saco impermeável)",
    "Oculos de sol e protetor solar",
    "Capa de proteção impermeável para celular (para os passeios)"
  ],
  malaItens: [
    "3 a 4 trocas de roupas leves e confortáveis para caminhada",
    "1 ou 2 pares de tênis confortáveis/usados (já amaciados)",
    "Chinelo para uso no hotel",
    "Roupas de banho/piscina",
    "Sacos plásticos para roupas molhadas ou sujas",
    "Necessaire de higiene (líquidos em frascos de até 100ml)",
    "Repelente contra insetos",
    "Toalha de alta absorção/secagem rápida",
    "Pijama e roupas de uso no hotel",
    "Identificação interna com nome e telefone dentro da mala"
  ],
  atencao: "Documentos originais com foto, dinheiro, cartões, eletrônicos, power banks e medicamentos devem ir obrigatoriamente na mochila de mão.\n\nPara a entrada na Argentina e Paraguai, RG deve ter até 10 anos de expedição e estar em bom estado de conservação. Documentos digitais podem não ser aceitos nas aduanas terrestres."
};

export const EMBARQUE_INFO = {
  intro: "O voo de ida para Foz do Iguaçu será às 08h30. Como viajaremos em grupo, todos deverão estar no terminal do Aeroporto Internacional de Viracopos (VCP) às 05h30 da manhã de segunda-feira, 13 de dezembro, com documento original com foto, bagagem e itens pessoais organizados. Chegar com antecedência é essencial para o check-in e a organização coletiva.",
  voos: {
    ida: {
      titulo: "IDA",
      cia: "AZUL AD 4200",
      data: "Segunda-feira, 13 de dezembro",
      origemCod: "VCP",
      origemCidade: "Campinas",
      origemHora: "08h30",
      destinoCod: "IGU",
      destinoCidade: "Foz do Iguaçu",
      destinoHora: "10h10",
      apresentacao: "13 de Dezembro às 05h30",
      aviso: "Voo Direto"
    },
    volta: {
      titulo: "VOLTA",
      cia: "AZUL AD 4201",
      data: "Quinta-feira, 16 de dezembro",
      origemCod: "IGU",
      origemCidade: "Foz do Iguaçu",
      origemHora: "19h45",
      destinoCod: "VCP",
      destinoCidade: "Campinas",
      destinoHora: "21h20",
      aviso: "Direto das Atividades"
    }
  },
  pontoEncontro: "Balcão de Check-in da Azul (Viracopos): Você encontrará a equipe da Easy Travel Guide próxima aos tótens de atendimento para recepção do grupo e entrega das etiquetas de identificação.",
  antesSairCasa: [
    "Confira seu documento físico original com foto (RG com menos de 10 anos de expedição ou Passaporte)",
    "Carregue completamente o celular e o power bank",
    "Separe o cartão de embarque digital ou impresso",
    "Verifique se a mala de mão de 10kg e a mochila estão devidamente identificadas com tag da agência",
    "Separe medicamentos de uso contínuo para levar na mochila de mão",
    "Deixe um casaco leve ou jaqueta à mão para o voo e o aeroporto"
  ],
  noAeroporto: [
    "Permanecer junto ao grupo durante o check-in e o despacho de bagagens (se houver)",
    "Mantenha o documento de identificação e o celular em local de fácil acesso",
    "Siga rigorosamente as orientações da equipe da Easy Travel Guide no raio-X e portão de embarque",
    "Não se afaste do grupo sem avisar previamente um responsável da agência",
    "Após passar pelo controle de segurança, abasteça sua garrafinha de água vazia",
    "Evite compras demoradas que possam atrasar o embarque do grupo"
  ],
  duranteVoo: [
    "Mantenha o celular em modo avião durante todo o voo",
    "Guarde a mala de mão no compartimento superior correto sobre o seu assento",
    "A mochila ou bolsa pessoal deve ficar abaixo do assento à sua frente",
    "Carregue o celular antes de embarcar e mantenha o cabo com você",
    "O power bank deve permanecer na bagagem de mão, mas não deve ser utilizado ou recarregado durante o voo",
    "Mantenha documentos de identificação, dinheiro e objetos de valor sempre com você"
  ],
  retornoRio: [
    "Na quinta-feira, o grupo seguirá das atividades na Argentina diretamente para o aeroporto de Foz (IGU), sem retornar ao hotel",
    "Deixe documentos, casaco e itens necessários para o voo de volta na mochila de mão",
    "Mantenha o celular carregado para o desembarque e aviso aos familiares",
    "Identifique e confira sua mala na esteira antes de deixar a área de desembarque em Viracopos",
    "Permaneça com o grupo no desembarque até a orientação final de encerramento da viagem"
  ],
  atencaoGrupo: "AVISO CRÍTICO DE DISPERSÃO: O grupo só deve se dispersar após a orientação da equipe da Easy Travel Guide. No desembarque em Viracopos, confira todos os seus pertences na esteira e aguarde a contagem final do grupo antes de seguir para os traslados e desembarque individual."
};
