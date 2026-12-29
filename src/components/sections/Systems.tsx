import { useState } from "react";
import { Marquee } from "@/components/Marquee";

type System = { name: string; desc: string };

const services = [
  [
    "Inteligência artificial",
    "Agentes para atendimento e triagem documental, com revisão humana nas decisões sensíveis."
  ],
  [
    "Automação de processos",
    "Coletas agendadas, processamento de arquivos e integração de tarefas entre departamentos."
  ],
  [
    "Desenvolvimento web",
    "Portais corporativos com perfis de acesso, histórico de alterações e telas por função."
  ],
  [
    "Personalização de ERP",
    "Telas internas, processamento em lote e validações para evitar cadastros duplicados."
  ],
  [
    "Dados e Business Intelligence",
    "Bases centralizadas, indicadores gerenciais e painéis para investigar a origem de cada número."
  ],
  [
    "Mercado e agronegócio",
    "Preços, clima, embarques e calendário de divulgações em um painel de acompanhamento."
  ],
  [
    "Infraestrutura e gestão de TI",
    "Inventário de ativos, diagnóstico dos equipamentos e acompanhamento de garantias."
  ],
  [
    "Consultoria e transformação digital",
    "Mapeamento de tarefas, seleção de prioridades e acompanhamento dos resultados da implantação."
  ]
];
const areas: { id: string; label: string; systems: System[] }[] = [
  {
    id: "erp",
    label: "ERP e Sistemas",
    systems: [
      {
        name: "Telas personalizadas",
        desc: "Consulte pedidos, confira pendências e registre ações na mesma tela do ERP.",
      },
      {
        name: "Integração entre sistemas",
        desc: "Leve dados de vendas ao financeiro com validação de cadastros e controle de duplicidades.",
      },
      {
        name: "Processamento em lote",
        desc: "Selecione lançamentos, confira totais e separe exceções antes de confirmar o lote.",
      },
    ],
  },
  {
    id: "ia",
    label: "Inteligência artificial",
    systems: [
      {
        name: "Agentes de IA",
        desc: "Classifique solicitações e direcione exceções para a equipe.",
      },
      {
        name: "Assistentes internos",
        desc: "Consulte procedimentos e encontre a fonte de cada orientação.",
      },
      {
        name: "Análise documental",
        desc: "Extraia campos de documentos e destaque divergências para revisão.",
      },
    ],
  },
  {
    id: "operacoes",
    label: "Operações",
    systems: [
      {
        name: "Automação de processos",
        desc: "Elimina tarefas repetitivas conectando sistemas, planilhas e pessoas em fluxos com n8n.",
      },
      {
        name: "Detecção de anomalias",
        desc: "Monitora a operação em tempo real e alerta sobre falhas, fraudes e desvios.",
      },
      {
        name: "Previsão de demanda",
        desc: "Antecipa vendas, estoque e sazonalidade para comprar e produzir na medida certa.",
      },
    ],
  },
  {
    id: "gestao",
    label: "BI e Dados",
    systems: [
      {
        name: "Dashboard executivo",
        desc: "Todos os números da operação em um painel único, atualizado sozinho.",
      },
      {
        name: "Analista de dados com IA",
        desc: "Pergunte em português e receba a resposta com gráfico, direto dos seus dados.",
      },
      {
        name: "Relatórios automáticos",
        desc: "Relatórios gerenciais prontos toda segunda-feira, sem ninguém montar planilha.",
      },
    ],
  },
  {
    id: "financeiro",
    label: "Financeiro",
    systems: [
      {
        name: "Leitura de documentos",
        desc: "Extrai dados de notas fiscais, boletos e contratos e lança direto no sistema.",
      },
      {
        name: "Fluxo de caixa preditivo",
        desc: "Projeta entradas e saídas e mostra com antecedência quando o caixa vai apertar.",
      },
      {
        name: "Conciliação automática",
        desc: "Cruza extratos, ERP e planilhas e aponta só o que precisa de atenção humana.",
      },
    ],
  },
  {
    id: "atendimento",
    label: "Atendimento",
    systems: [
      {
        name: "Agente de atendimento",
        desc: "Responde dúvidas, consulta pedidos e resolve chamados com o tom de voz da sua marca.",
      },
      {
        name: "Sucesso do cliente",
        desc: "Acompanha o cliente do onboarding à renovação e alerta antes de um cancelamento.",
      },
      {
        name: "Base de conhecimento viva",
        desc: "Transforma manuais, contratos e PDFs em respostas instantâneas para o time.",
      },
    ],
  },
  {
    id: "vendas",
    label: "Vendas",
    systems: [
      {
        name: "SDR com IA",
        desc: "Qualifica leads 24h por dia no WhatsApp e entrega ao vendedor só quem está pronto para comprar.",
      },
      {
        name: "Pipeline inteligente",
        desc: "Organiza o funil, prevê fechamentos e sugere o próximo passo de cada negociação.",
      },
      {
        name: "Gerador de propostas",
        desc: "Monta propostas comerciais personalizadas em minutos, a partir da conversa com o cliente.",
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    systems: [
      {
        name: "Social media com IA",
        desc: "Planeja, escreve e adapta conteúdo para cada rede mantendo a identidade da marca.",
      },
      {
        name: "Gestor de tráfego",
        desc: "Monitora campanhas, identifica desperdício de verba e sugere otimizações diárias.",
      },
      {
        name: "Cortes de vídeo",
        desc: "Transforma vídeos longos em cortes prontos para Reels, Shorts e TikTok.",
      },
    ],
  },
  {
    id: "rh",
    label: "RH",
    systems: [
      {
        name: "Triagem de currículos",
        desc: "Analisa candidatos com critérios objetivos e entrega uma lista curta e justificada.",
      },
      {
        name: "Onboarding guiado",
        desc: "Conduz o novo colaborador nas primeiras semanas e responde dúvidas sobre a empresa.",
      },
      {
        name: "Assistente de políticas",
        desc: "Responde perguntas sobre férias, benefícios e regras internas a qualquer hora.",
      },
    ],
  },
  {
    id: "agro",
    label: "Agro",
    systems: [
      {
        name: "Contratos comerciais",
        desc: "Converta fichas comerciais em pedidos com revisão antes de salvar.",
      },
      { name: "Embarques", desc: "Organize prazos de entrega e responsáveis por etapa." },
      { name: "Câmbio e comissões", desc: "Confira taxas, moedas e comissões por operação." },
    ],
  },
];

const allSystems = areas.flatMap((a) => a.systems.map((s) => s.name));

export function Systems() {
  const [active, setActive] = useState(areas[0].id);
  const area = areas.find((a) => a.id === active)!;

  return (
    <section id="sistemas" className="section border-t border-border">
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="eyebrow reveal">Soluções</span>
          <h2 className="reveal reveal-delay-1 mt-5 text-4xl md:text-5xl">
            Soluções <span className="accent">para cada área</span> da sua empresa.
          </h2>
          <p className="reveal reveal-delay-2 mt-6 text-lg text-muted-foreground">
            Escolha uma área e veja exemplos de projetos que podemos adaptar à sua rotina.
          </p>
        </div>
      </div>

      <div className="wrap mt-10"><h3 className="text-2xl">Oito frentes de atuação</h3><div className="mt-5 grid gap-3 md:grid-cols-2">{services.map(([name,copy],i)=><details key={name} className="rounded-2xl border bg-surface p-5"><summary className="cursor-pointer font-semibold"><span className="mr-3 text-cyan">0{i+1}</span>{name}</summary><p className="mt-3 text-muted-foreground">{copy}</p></details>)}</div><a className="mt-6 inline-block text-cyan underline" href="#demonstracoes">Experimentar demonstrações</a></div>
 <div className="reveal mt-14 py-2">
        <Marquee
          items={allSystems}
          render={(s) => (
            <span className="mx-2 inline-block rounded-full border border-border bg-surface px-5 py-2.5 text-sm whitespace-nowrap text-muted-foreground">
              {s}
            </span>
          )}
        />
      </div>

      <div className="wrap mt-14">
        <div
          role="tablist"
          aria-label="Áreas"
          className="reveal no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {areas.map((a) => (
            <button
              key={a.id}
              role="tab"
              aria-selected={a.id === active}
              onClick={(e) => {
                setActive(a.id);
                e.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                });
              }}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                a.id === active
                  ? "bg-foreground text-background"
                  : "border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          key={area.id}
          className="mt-8 grid gap-4 md:grid-cols-3 animate-in fade-in duration-500"
        >
          {area.systems.map((s) => (
            <article
              key={s.name}
              className="group flex flex-col rounded-3xl border border-border bg-surface p-8 transition-colors hover:border-cyan/40"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan">
                {area.label}
              </span>
              <h3 className="mt-4 text-2xl">{s.name}</h3>
              <p className="mt-3 text-[0.95rem] text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-muted-foreground">
          Quer ver como funciona?{" "}
          <a
            href={active === "erp" ? "#erp" : "#programas"}
            className="font-semibold text-foreground underline decoration-cyan underline-offset-4"
          >
            {active === "erp" ? "Experimente a tela de ERP." : "Conheça os serviços."}
          </a>
        </p>
      </div>
    </section>
  );
}
