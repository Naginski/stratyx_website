export const cases = [
  {
    id: "central",
    area: "ERP",
    title: "Central de baixas financeiras",
    stage: "Desenvolvimento técnico",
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
    stage: "Uso documentado",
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
    stage: "Desenvolvimento técnico",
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
    stage: "Painel desenvolvido • publicação não confirmada",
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
    stage: "Implantação pendente",
    pain: "Quando várias pessoas acompanham entregas, pode ser difícil identificar quem deve agir a seguir.",
    solution:
      "A ferramenta organiza a fila por responsável, etapa e prazo, com alertas e ações para liberar, iniciar ou finalizar o embarque.",
    effect: "O objetivo é dar à equipe uma visão das entregas que exigem intervenção.",
    tech: "VBA · Power Query",
    steps: ["Atribuir responsável", "Liberar embarque", "Registrar conclusão"],
  },
  {
    id: "despesas",
    area: "Financeiro",
    title: "Despesas por unidade",
    stage: "Implantação parcial",
    pain: "Cada unidade precisa registrar despesas e acompanhar o que ainda exige aprovação ou conferência bancária.",
    solution:
      "O lançamento foi estruturado por unidade e fornecedor. O projeto também prevê aprovação por responsável distinto e conciliação por extrato.",
    effect:
      "A equipe já dispõe do registro padronizado. Aprovações e conciliação dependem da conclusão da implantação.",
    tech: "Excel VBA · ERP · OFX",
    steps: ["Lançar despesa", "Revisar aprovação", "Conferir extrato"],
  },
];
