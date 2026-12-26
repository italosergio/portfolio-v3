// Fonte única dos serviços do portfólio.
// Os serviços principais são os que já existiam na home; os sistemas de IA
// foram incluídos em 24/12/2026 a pedido de Ítalo, a partir do catálogo
// gravado em workspace/prospeccao/catalogo-21-sistemas-ia.md.
// Sem preços aqui: orçamento pelo WhatsApp.
export const servicosPrincipais = [
  {
    nome: 'Sites para turismo',
    descricao:
      'Sites profissionais e rápidos para apresentar seu negócio, seus passeios, quartos ou cardápio — com botão direto para reserva.',
  },
  {
    nome: 'Plataformas e produtos digitais',
    descricao:
      'Produtos como o EloTuri: disponibilidade em tempo real, busca com filtros e contato direto entre empresas do setor.',
  },
  {
    nome: 'Presença digital completa',
    descricao:
      'Agências, pousadas, restaurantes e passeios com link profissional para a bio do Instagram e para parceiros.',
  },
  {
    nome: 'Automação e organização',
    descricao:
      'Fluxos que organizam a operação: pedidos e reservas chegando estruturados no WhatsApp, sem retrabalho.',
  },
  {
    nome: 'Social media',
    descricao:
      'É cuidar das redes sociais do seu negócio por você: planejar o que postar, criar as artes e os textos e manter o Instagram sempre ativo, para o cliente lembrar de você e confiar antes de reservar.',
  },
  {
    nome: 'Sistemas de gerenciamento (CMS)',
    descricao:
      'É um painel simples para você mesmo atualizar seu site sem precisar de programador: trocar fotos, preços, cardápio, quartos e textos em poucos cliques, direto do celular ou do computador.',
  },
  {
    nome: 'Agente de WhatsApp',
    descricao:
      'É um atendente virtual inteligente no seu WhatsApp: responde clientes na hora, tira dúvidas, mostra passeios, quartos e cardápio e já deixa a reserva encaminhada — mesmo fora do horário comercial.',
  },
  {
    nome: 'Tráfego pago',
    descricao:
      'É anunciar na internet pagando para aparecer para as pessoas certas: seu passeio, pousada ou restaurante mostrado no Instagram e no Google para quem está procurando viajar, trazendo clientes novos direto pro seu WhatsApp.',
  },
];

// 21 sistemas de IA que Ítalo oferta, agrupados por categoria.
export const categoriasSistemasIA = [
  {
    id: 'atendimento',
    titulo: 'Atendimento e vendas no WhatsApp',
    descricao: 'Para não perder cliente por demora na resposta — a IA atende, agenda e encaminha a reserva.',
    sistemas: [
      {
        nome: 'Atendimento automático no WhatsApp',
        descricao: 'A IA responde quem chama a qualquer hora, tira as primeiras dúvidas e já encaminha para a reserva.',
        turismo: 'Pousada ou agência respondendo o turista que chama de madrugada, sem perder a reserva.',
      },
      {
        nome: 'Agendamento inteligente',
        descricao: 'Agenda horários conversando pelo WhatsApp, com confirmação e lembrete automáticos.',
        turismo: 'Passeio, transfer ou visita marcados direto na conversa.',
      },
      {
        nome: 'Catálogo de produtos com IA',
        descricao: 'O atendente virtual apresenta produtos e serviços, tira dúvidas e fecha o pedido no WhatsApp.',
        turismo: 'Cardápio, passeios ou tipos de quarto apresentados e pedidos fechados na conversa.',
      },
      {
        nome: 'Multiatendimento com IA',
        descricao: 'Um único número de WhatsApp com vários atendentes ao mesmo tempo, com a IA ajudando nas respostas.',
        turismo: 'Recepção e equipe atendendo no mesmo número, sem um atrapalhar o outro.',
      },
      {
        nome: 'Assistente de vendas com IA',
        descricao: 'IA treinada nas informações do seu produto, apoiando a equipe em tempo real durante o atendimento.',
        turismo: 'Respostas prontas sobre roteiros, marés, preços e regras de cada passeio.',
      },
      {
        nome: 'Notificação automática de clientes',
        descricao: 'Avisa o cliente sobre pedidos, agendamentos, confirmações e cobranças, sem ninguém precisar lembrar.',
        turismo: 'Confirmação de reserva e lembrete do horário de saída do passeio.',
      },
      {
        nome: 'Onboarding automático de clientes',
        descricao: 'Acompanha o cliente novo nos primeiros dias, com boas-vindas e orientações automáticas.',
        turismo: 'Hóspede recebendo antes da chegada como chegar, o que trazer e dicas dos Lençóis.',
      },
    ],
  },
  {
    id: 'prospeccao',
    titulo: 'Prospecção e leads',
    descricao: 'Para encontrar cliente novo e não deixar interessado esfriar sem resposta.',
    sistemas: [
      {
        nome: 'SDR de IA: prospecção ativa',
        descricao: 'Prospecta, aborda e qualifica possíveis clientes pelo WhatsApp, entregando só os interessados.',
        turismo: 'Agência abordando pousadas e empresas parceiras para fechar parceria.',
      },
      {
        nome: 'Qualificação automática de leads',
        descricao: 'Identifica quem está mais perto de comprar e prioriza esses atendimentos.',
        turismo: 'Separar quem só perguntou preço de quem já tem data de viagem e quer fechar.',
      },
      {
        nome: 'Follow-up automático de leads',
        descricao: 'Acompanha cada interessado com mensagens no momento certo, até ele comprar ou desistir.',
        turismo: 'Retomar o turista que pediu orçamento e sumiu, antes que feche com o concorrente.',
      },
      {
        nome: 'Prospecção automática no Google Maps',
        descricao: 'Extrai contatos de empresas locais do Google Maps para montar listas de prospecção.',
        turismo: 'Mapear pousadas, restaurantes e agências de uma cidade para ofertar seus serviços.',
      },
      {
        nome: 'Recuperação de carrinho abandonado',
        descricao: 'Contata automaticamente quem começou uma compra ou reserva e não finalizou.',
        turismo: 'Chamar de volta quem começou a reservar quarto ou passeio e parou no meio.',
      },
      {
        nome: 'Reativação de clientes inativos',
        descricao: 'Identifica clientes que sumiram e dispara uma sequência de mensagens para trazê-los de volta.',
        turismo: 'Hóspede do ano passado recebendo convite para voltar na próxima temporada.',
      },
    ],
  },
  {
    id: 'marketing',
    titulo: 'Marketing e conteúdo',
    descricao: 'Para aparecer mais, postar com constância e transformar cliente satisfeito em avaliação.',
    sistemas: [
      {
        nome: 'Criador de conteúdo com IA',
        descricao: 'Gera ideias e textos de posts, legendas e roteiros de vídeo para as redes sociais.',
        turismo: 'Legenda e roteiro de Reels dos passeios e da pousada sem travar na hora de postar.',
      },
      {
        nome: 'Disparos de campanha via WhatsApp',
        descricao: 'Campanhas personalizadas para sua lista de contatos, acompanhando quem recebeu e respondeu.',
        turismo: 'Avisar a base sobre pacote de feriado, baixa temporada ou passeio novo.',
      },
      {
        nome: 'Email marketing com IA',
        descricao: 'Escreve, segmenta e dispara e-mails conforme o comportamento de cada contato.',
        turismo: 'E-mail para quem já se hospedou ou pediu orçamento, com a oferta da estação certa.',
      },
      {
        nome: 'Coleta automática de avaliações',
        descricao: 'Pede avaliação no Google automaticamente depois do atendimento, no momento certo.',
        turismo: 'Turista avaliando pousada, passeio ou restaurante logo após a experiência.',
      },
      {
        nome: 'Sistema de lançamento com IA',
        descricao: 'Automação completa de lançamentos: captação, aquecimento, lembretes e vendas em sequência.',
        turismo: 'Lançamento de pacote especial ou experiência nova com lista de interessados.',
      },
    ],
  },
  {
    id: 'gestao',
    titulo: 'Gestão e operação',
    descricao: 'Para organizar a casa: cobrança, propostas e os números do negócio num painel só.',
    sistemas: [
      {
        nome: 'Cobrança automática com IA',
        descricao: 'Cobra clientes em atraso pelo WhatsApp de forma educada e persistente.',
        turismo: 'Cobrar sinal de reserva vencido ou parceiro que ficou devendo comissão.',
      },
      {
        nome: 'Gerador de propostas comerciais',
        descricao: 'Monta propostas personalizadas em minutos, com os dados do cliente e do serviço.',
        turismo: 'Proposta de pacote para grupo ou excursão pronta no mesmo dia do pedido.',
      },
      {
        nome: 'Dashboard de gestão com IA',
        descricao: 'Painel que reúne os números do negócio e mostra insights automáticos para decidir melhor.',
        turismo: 'Ocupação, passeios mais vendidos e origem das reservas num painel só.',
      },
    ],
  },
];
