export const cases = [
  {
    id: "central",
    area: "ERP",
    title: "Central de baixas financeiras",
    stage: "Implementado",
    pain: "Para registrar um recebimento, o analista precisa saber se já existe fatura e qual moeda usar.",
    solution:
      "Uma tela reúne pedidos aprovados, faturas e recebimentos. A rotina verifica a moeda e exige a taxa de câmbio quando aplicável antes da baixa.",
    effect: "O analista consegue identificar pendências antes de processar o lote.",
    tech: "SuiteScript · JavaScript",
    steps: ["Selecionar pedidos", "Conferir moeda e fatura", "Registrar recebimentos"],
  },
  {
    id: "pedidos",
    area: "Comercial",
    title: "Da ficha comercial ao pedido",
    stage: "Implementado",
    pain: "A equipe digitava no ERP informações que o comercial já havia preenchido.",
    solution:
      "A ficha gera um arquivo com verificação de integridade. O ERP bloqueia duplicidades, apresenta uma prévia e abre o pedido preenchido para revisão.",
    effect: "A equipe confere o pedido antes de salvar e dispensa a segunda digitação.",
    tech: "Excel VBA · SuiteScript",
    steps: ["Gerar ficha", "Validar arquivo", "Revisar pedido"],
  },
  {
    id: "cobranca",
    area: "Financeiro",
    title: "Cobranças com histórico",
    stage: "Implementado",
    pain: "Como atualizar os títulos em aberto sem perder os acordos registrados pela equipe?",
    solution:
      "O histórico acompanha o identificador da operação. Filtros separam títulos vencidos, pagos e suspensos, com responsável e prazo para revisão.",
    effect: "Cada analista consegue retomar a cobrança a partir do último contato registrado.",
    tech: "Power Query · VBA",
    steps: ["Atualizar títulos", "Filtrar vencidos", "Consultar histórico"],
  },
  {
    id: "cambio",
    area: "Controladoria",
    title: "Conferência de câmbio",
    stage: "Implementado",
    pain: "Um contrato em dólar pode prever uma comissão fixa em reais. Converter esse valor novamente distorce o cálculo.",
    solution:
      "A rotina compara moeda, tipo de comissão e taxa aplicável. Nos casos previstos, preserva o valor em reais e bloqueia operações com cotação obrigatória ausente.",
    effect: "A equipe pode revisar as exceções antes do faturamento.",
    tech: "JavaScript · ERP",
    steps: ["Identificar moeda", "Conferir regra", "Liberar ou revisar"],
  },
  {
    id: "dados",
    area: "Integrações",
    title: "Dados do ERP para planilhas e BI",
    stage: "Implementado",
    pain: "Planilhas e painéis dependiam de exportações manuais do sistema de gestão.",
    solution:
      "Consultas programadas extraem e padronizam dados do ERP. Os arquivos compartilhados alimentam planilhas e painéis com registro de atualização.",
    effect:
      "As áreas podem consultar uma fonte comum e conferir quando os dados foram atualizados.",
    tech: "SuiteQL · SharePoint · Power Query",
    steps: ["Consultar ERP", "Padronizar dados", "Atualizar relatórios"],
  },
  {
    id: "comissoes",
    area: "Comercial",
    title: "Fechamento de comissões",
    stage: "Implementado",
    pain: "O fechamento exige distinguir vendas previstas de valores efetivamente recebidos.",
    solution:
      "O resumo individual agrupa os recebimentos pelo período de referência e separa comissões pagas e previstas.",
    effect:
      "O responsável consegue conferir a base de cálculo de cada profissional antes do fechamento.",
    tech: "Excel VBA · ERP",
    steps: ["Identificar recebimentos", "Agrupar por período", "Conferir comissões"],
  },
  {
    id: "painel",
    area: "Gestão",
    title: "Painel financeiro em sete páginas",
    stage: "Implementado",
    pain: "A diretoria precisa comparar entradas, compromissos e atrasos sem juntar relatórios a cada reunião.",
    solution:
      "O modelo reúne visão geral, extrato, fornecedores, contas a pagar, pedidos, previsão e contas a receber. Indicadores separam valores realizados e previstos.",
    effect: "O painel permite investigar quais vencimentos compõem o saldo de um período.",
    tech: "Power BI · DAX",
    steps: ["Selecionar período", "Comparar entradas e saídas", "Detalhar vencimentos"],
  },
  {
    id: "embarques",
    area: "Agro",
    title: "Acompanhamento de embarques",
    stage: "Implementado",
    pain: "Quando várias pessoas acompanham entregas, pode ser difícil identificar quem deve agir a seguir.",
    solution:
      "A ferramenta organiza a fila por responsável, etapa e prazo, com alertas e ações para liberar, iniciar ou finalizar o embarque.",
    effect: "A equipe identifica as entregas que exigem intervenção e quem deve agir em cada etapa.",
    tech: "VBA · Power Query",
    steps: ["Atribuir responsável", "Liberar embarque", "Registrar conclusão"],
  },
  {
    id: "despesas",
    area: "Financeiro",
    title: "Despesas por unidade",
    stage: "Implementado",
    pain: "Cada unidade precisa registrar despesas e acompanhar o que ainda exige aprovação ou conferência bancária.",
    solution:
      "O lançamento foi estruturado por unidade e fornecedor. A aprovação cabe a outra pessoa, e a equipe usa o extrato bancário para conciliar os lançamentos.",
    effect:
      "A equipe acompanha cada despesa desde o lançamento até a aprovação e a conferência no extrato.",
    tech: "Excel VBA · ERP · OFX",
    steps: ["Lançar despesa", "Revisar aprovação", "Conferir extrato"],
  },

  {
    "id": "mercado",
    "area": "Agro",
    "title": "Plataforma de inteligência de mercado",
    "stage": "Plataforma desenvolvida",
    "pain": "Como acompanhar soja, milho, algodão e fertilizantes sem alternar entre dezenas de fontes?",
    "solution": "Um painel reúne calendário de divulgações, alertas, notícias e séries de preços. O analista seleciona o produto e confere as fontes relevantes antes de preparar a leitura do dia.",
    "effect": "O analista pode comparar os indicadores recentes com o histórico e identificar quais relatórios ainda faltam.",
    "tech": "Node.js · PostgreSQL · Python",
    "steps": [
      "Escolher o produto",
      "Conferir publicações",
      "Analisar a série"
    ]
  },
  {
    "id": "indicadores",
    "area": "Dados",
    "title": "Coleta de indicadores econômicos",
    "stage": "Rotinas desenvolvidas",
    "pain": "Câmbio, energia e comércio exterior seguem calendários e formatos diferentes.",
    "solution": "Coletores por fonte padronizam as séries. A central reúne 43 rotinas cadastradas, entre elas as de câmbio, combustíveis e comércio exterior.",
    "effect": "A equipe pode localizar uma série desatualizada e repetir a coleta necessária.",
    "tech": "Node.js · Python · APIs públicas",
    "steps": [
      "Agendar consultas",
      "Padronizar séries",
      "Revisar atualizações"
    ]
  },
  {
    "id": "clima",
    "area": "Agro",
    "title": "Inteligência climática para o agro",
    "stage": "Módulo desenvolvido",
    "pain": "Quanto já choveu nas regiões produtoras e o que ainda está previsto?",
    "solution": "O painel organiza mapas de precipitação observada, previsões e indicadores de seca por fonte e período.",
    "effect": "O analista distingue chuva registrada de cenários previstos ao preparar o boletim agrícola.",
    "tech": "Dados meteorológicos · Mapas · Python",
    "steps": [
      "Escolher região",
      "Comparar períodos",
      "Revisar cenários"
    ]
  },
  {
    "id": "fertilizantes",
    "area": "Agro",
    "title": "Monitoramento de preços de fertilizantes",
    "stage": "Módulo desenvolvido",
    "pain": "Uma cotação internacional no porto e um preço no interior incluem custos diferentes. Como comparar a evolução dos preços?",
    "solution": "O sistema mantém séries distintas para cotações internacionais com frete até o porto e preços domésticos por praça. O cadastro identifica produto e condição de entrega.",
    "effect": "A equipe acompanha a variação semanal sem misturar preços de bases diferentes.",
    "tech": "PostgreSQL · JavaScript",
    "steps": [
      "Registrar cotação",
      "Escolher base de preço",
      "Consultar histórico"
    ]
  },
  {
    "id": "portos",
    "area": "Logística",
    "title": "Monitoramento portuário",
    "stage": "Automação desenvolvida",
    "pain": "Cada porto publica a programação de navios em um formato próprio.",
    "solution": "Leitores de páginas e documentos públicos organizam as escalas por porto e mercadoria. A rotina mantém o histórico e prepara os dados para análise.",
    "effect": "O analista acompanha embarques previstos e compara períodos em uma base comum.",
    "tech": "Node.js · PDF · Power BI",
    "steps": [
      "Coletar escalas",
      "Padronizar registros",
      "Comparar volumes"
    ]
  },
  {
    "id": "boletins",
    "area": "Mercado",
    "title": "Produção de boletins de mercado",
    "stage": "Uso documentado",
    "pain": "Como preparar um informe diário com notícias e indicadores que chegam em horários diferentes?",
    "solution": "Um editor reúne referências, textos e gráficos em um modelo de boletim. O analista revisa a leitura de mercado antes de finalizar a edição.",
    "effect": "A equipe conserva o histórico de edições e pode consultar o que foi informado em cada dia.",
    "tech": "Node.js · JavaScript · Modelos de relatório",
    "steps": [
      "Selecionar fontes",
      "Editar comentários",
      "Finalizar edição"
    ]
  },
  {
    "id": "series",
    "area": "Dados",
    "title": "Gestão de séries próprias",
    "stage": "Módulo desenvolvido",
    "pain": "Quando duas pessoas atualizam uma série de preços, uma edição pode sobrescrever a outra.",
    "solution": "O cadastro central separa a informação produzida pela equipe dos dados públicos que podem ser coletados novamente. O controle de edição protege o registro em uso.",
    "effect": "Os responsáveis trabalham sobre uma base comum, com critérios por produto, localidade e período.",
    "tech": "PostgreSQL · SQL · Node.js",
    "steps": [
      "Definir a série",
      "Controlar edição",
      "Consultar histórico"
    ]
  },
  {
    "id": "ativos",
    "area": "TI",
    "title": "Gestão de ativos de TI",
    "stage": "Inventário com coletas registradas",
    "pain": "Como preservar o responsável e a localização de um equipamento a cada nova coleta?",
    "solution": "O coletor identifica o equipamento e registra sua configuração. A importação verifica duplicidades e mantém o histórico técnico separado do cadastro patrimonial.",
    "effect": "A TI pode comparar coletas e consultar vínculos, garantias e manutenções em um só lugar.",
    "tech": "PowerShell · Python · SQLite",
    "steps": [
      "Inventariar",
      "Validar a coleta",
      "Comparar registros"
    ]
  },
  {
    "id": "saude-ti",
    "area": "TI",
    "title": "Saúde dos equipamentos",
    "stage": "Módulo desenvolvido",
    "pain": "Uma consulta inconclusiva indica uma falha ou apenas falta de informação?",
    "solution": "O painel distingue falha confirmada, verificação pendente e item não aplicável. O diagnóstico apresenta o componente, o motivo e a ação recomendada.",
    "effect": "A equipe pode priorizar falhas técnicas e tratar documentos de garantia em uma fila separada.",
    "tech": "Python · SQLite · PowerShell",
    "steps": [
      "Ler indicadores",
      "Classificar pendências",
      "Orientar verificação"
    ]
  },
  {
    "id": "automacoes",
    "area": "Automação",
    "title": "Infraestrutura de automações",
    "stage": "Ambiente configurado",
    "pain": "Como conectar processos agendados, eventos externos e armazenamento de dados?",
    "solution": "O ambiente reúne um orquestrador de fluxos, banco de dados, armazenamento temporário e conectores de comunicação.",
    "effect": "A estrutura permite separar o recebimento dos eventos, o processamento e o encaminhamento de cada tarefa.",
    "tech": "n8n · Redis · Supabase · EasyPanel",
    "steps": [
      "Receber evento",
      "Processar dados",
      "Encaminhar tarefa"
    ]
  },
  {
    "id": "whatsapp",
    "area": "IA",
    "title": "Triagem de mensagens no WhatsApp com IA",
    "stage": "Cenário demonstrativo",
    "pain": "Como direcionar uma mensagem de atendimento sem enviar uma resposta automática indevida?",
    "solution": "A simulação combina uma entrada de WhatsApp com classificação e revisão humana. A equipe decide se a sugestão deve seguir para o atendimento.",
    "effect": "O cenário mostra como separar pedidos comerciais de solicitações de suporte e encaminhar mensagens ambíguas para revisão.",
    "tech": "WhatsApp · n8n · IA generativa",
    "steps": [
      "Receber mensagem",
      "Sugerir categoria",
      "Revisar destino"
    ]
  }

];
