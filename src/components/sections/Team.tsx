export function Team() {
  return (
    <section id="equipe" className="section border-y">
      <div className="wrap grid gap-8 md:grid-cols-2">
        <div>
          <span className="eyebrow">Sobre a STRATYX</span>
          <h2 className="mt-5 text-4xl md:text-5xl">
            Tecnologia para quem <span className="accent">vive a operação.</span>
          </h2>
        </div>
        <div>
          <p>
            Reunimos experiência em rotinas financeiras e comerciais, desenvolvimento de sistemas e
            análise de dados. Trabalhamos com quem executa cada tarefa para entender onde a
            informação se perde ou precisa ser digitada outra vez.
          </p>
          <p className="mt-5 text-muted-foreground">
            A partir desse diagnóstico, desenhamos a solução, testamos exceções com a equipe e
            acompanhamos os primeiros ciclos de uso.
          </p>
        </div>
      </div>
    </section>
  );
}
