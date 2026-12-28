import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { whatsappUrl } from "@/lib/contact";
import { Logo } from "@/components/Logo";
import { cases } from "@/lib/cases";
const intro =
  "Projetos da experiência profissional do responsável técnico da STRATYX. Preservamos a identidade das organizações e indicamos o estágio de cada solução.";
export function Results() {
  return (
    <section className="section border-y" id="cases">
      <div className="wrap">
        <span className="eyebrow">Cases técnicos</span>
        <h2 className="mt-5 text-4xl md:text-5xl">
          STRATYX <span className="accent">na prática.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">{intro}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <a
              key={c.id}
              href={"/cases/" + c.id}
              className="group flex flex-col rounded-3xl border bg-surface p-7 transition-colors hover:border-cyan"
            >
              <div className="flex justify-between text-sm font-semibold text-cyan">
                {c.area}
                <span>0{i + 1}</span>
              </div>
              <h3 className="my-5 text-2xl">{c.title}</h3>
              <p className="mb-7 grow text-base text-muted-foreground">{c.pain}</p>
              <small className="mb-3">{c.stage}</small>
              <strong className="text-sm text-cyan group-hover:underline">
                Conhecer projeto →
              </strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Detail() {
  const { id } = useParams();
  const c = cases.find((x) => x.id === id);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!c)
    return (
      <main className="wrap section">
        <h1>Projeto não encontrado</h1>
        <a href="/#cases">Ver cases</a>
      </main>
    );
  return (
    <main className="wrap pb-28">
      <Helmet>
        <title>{c.title} | STRATYX</title>
        <meta name="description" content={c.pain} />
      </Helmet>
      <nav className="flex flex-wrap items-center justify-between gap-5 border-b py-7">
        <a href="/">
          <Logo />
        </a>
        <a className="text-cyan" href="/#cases">
          ← Todos os cases
        </a>
      </nav>
      <article className="mx-auto max-w-4xl pt-16">
        <span className="eyebrow">{c.area}</span>
        <h1 className="my-6 text-4xl sm:text-6xl">{c.title}</h1>
        <p className="text-cyan">{c.stage}</p>
        <p className="mt-4 text-sm text-muted-foreground">{intro}</p>
        <ol className="my-10 grid gap-3 sm:grid-cols-3">
          {c.steps.map((s, i) => (
            <li key={s} className="rounded-2xl border bg-surface p-6">
              <span className="mb-3 block text-cyan">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        {[
          ["Desafio", c.pain],
          ["Solução", c.solution],
          ["Efeito na rotina", c.effect],
          ["Tecnologias", c.tech],
        ].map(([k, v]) => (
          <div key={k} className="grid gap-3 border-t py-6 sm:grid-cols-[1fr_3fr]">
            <h2 className="text-xl">{k}</h2>
            <p className="text-muted-foreground">{v}</p>
          </div>
        ))}
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            className="btn btn-primary"
            href={whatsappUrl("Olá, quero conversar sobre o projeto de " + c.title + ".")}
          >
            Quero uma solução semelhante
          </a>
          {id === "central" && (
            <a className="btn btn-ghost" href="/#erp">
              Testar a central
            </a>
          )}
        </div>
      </article>
    </main>
  );
}
