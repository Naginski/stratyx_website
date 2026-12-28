import { useState } from "react";
import { whatsappUrl } from "@/lib/contact";
const rows = [
  { id: "1041", value: 2450 },
  { id: "1042", value: 1360 },
  { id: "1043", value: 840 },
];
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export function ERP() {
  const [selected, setSelected] = useState(["1041", "1042"]);
  const [done, setDone] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const total = rows.reduce((v, r) => v + (selected.includes(r.id) ? r.value : 0), 0);
  return (
    <section id="erp" className="section border-y border-border bg-surface">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <span className="eyebrow">Personalização de ERP</span>
          <h2 className="mt-5 text-4xl md:text-5xl">
            Quantas telas você abre <span className="accent">para dar uma baixa?</span>
          </h2>
          <p className="my-6 text-muted-foreground">
            Podemos reunir pedidos, faturas e recebimentos em uma tela do seu ERP. O analista
            confere o lote e o sistema sinaliza o que precisa de revisão.
          </p>
          <p className="mb-8">
            Experimente selecionar títulos e simular a baixa. O pedido em dólar fica bloqueado até a
            conferência da cotação.
          </p>
          <a
            href={whatsappUrl(
              "Olá! Quero avaliar uma tela personalizada para meu ERP. A rotina que preciso melhorar é ",
            )}
            className="btn btn-primary"
          >
            Quero melhorar meu ERP
          </a>
        </div>
        <div className="min-w-0 rounded-3xl border border-cyan/25 bg-background/85 p-4 shadow-2xl sm:p-8">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-cyan">
            <span>ERP / Financeiro</span>
            <button
              className="underline underline-offset-4"
              onClick={() => {
                setSelected(["1041", "1042"]);
                setDone([]);
                setMessage("");
              }}
            >
              Reiniciar
            </button>
          </div>
          <h3 className="mt-6 text-2xl">Central de baixas</h3>
          <p className="mt-1 mb-5 text-sm text-muted-foreground">
            Simulação local com dados fictícios
          </p>
          {rows.map((r) => (
            <label key={r.id} className="flex items-center gap-3 border-t py-4 text-sm">
              <input
                className="size-4 accent-cyan"
                type="checkbox"
                disabled={done.includes(r.id)}
                checked={selected.includes(r.id)}
                onChange={(e) => {
                  setMessage("");
                  setSelected(
                    e.target.checked ? [...selected, r.id] : selected.filter((i) => i !== r.id),
                  );
                }}
              />
              <span>
                #{r.id}
                <small className="block text-cyan">
                  {done.includes(r.id) ? "Baixado" : "Disponível"}
                </small>
              </span>
              <strong className="ml-auto tabular-nums">{brl(r.value)}</strong>
            </label>
          ))}
          <label className="flex items-center gap-3 border-y py-4 text-sm">
            <input className="size-4" type="checkbox" disabled />
            <span>
              #1044<small className="block text-amber-300">PTAX pendente</small>
            </span>
            <strong className="ml-auto">US$ 620,00</strong>
          </label>
          <div className="my-5 flex flex-wrap justify-between gap-2">
            <span className="text-sm">Selecionados ({selected.length})</span>
            <strong className="text-cyan">{brl(total)}</strong>
          </div>
          <button
            className="btn btn-primary w-full disabled:opacity-40"
            disabled={!selected.length}
            onClick={() => {
              setMessage(
                "Baixa simulada de " + brl(total) + ". O título em dólar continua pendente.",
              );
              setDone([...done, ...selected]);
              setSelected([]);
            }}
          >
            Simular baixa
          </button>
          <p className="mt-3 text-sm text-muted-foreground" role="status">
            {message || "Nenhum dado é enviado ao banco ou ao ERP."}
          </p>
        </div>
      </div>
    </section>
  );
}
