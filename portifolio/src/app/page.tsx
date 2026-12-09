import { pessoa, contatos, formacao, competencias, projetos, type Projeto } from "@/conteudo";

const secoes = [
  { id: "formacao", nome: "Formação" },
  { id: "competencias", nome: "Competências" },
  { id: "projetos", nome: "Projetos" },
  { id: "contato", nome: "Contato" },
];

const iniciais = pessoa.nome
  .split(" ")
  .map((p) => p[0])
  .slice(0, 2)
  .join("");

/* ---------- Peças reutilizáveis ---------- */

const botaoPrimario =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-destaque px-5 py-2.5 font-semibold text-tinta shadow-sm transition hover:bg-amber-300";
const botaoSecundario =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 font-semibold text-white transition hover:border-white/60 hover:bg-white/5";

function NovaAba() {
  return <span className="sr-only"> (abre em nova aba)</span>;
}

function Rotulo({ children, escuro = false }: { children: React.ReactNode; escuro?: boolean }) {
  return (
    <p className={`font-mono text-xs font-medium uppercase tracking-[0.18em] ${escuro ? "text-destaque" : "text-marca"}`}>
      {children}
    </p>
  );
}

function Secao({
  id,
  numero,
  titulo,
  children,
}: {
  id: string;
  numero: string;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 sm:py-20">
      <div className="mb-10 flex items-baseline gap-4 border-b border-linha pb-5">
        <span aria-hidden="true" className="font-mono text-sm font-medium text-marca">
          {numero}
        </span>
        <h2 id={`${id}-titulo`} className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {titulo}
        </h2>
      </div>
      {children}
    </section>
  );
}

/* ---------- Card de projeto (molde único para todos os projetos) ---------- */

const blocos = [
  { chave: "problema", nome: "Problema", cor: "border-slate-400" },
  { chave: "solucao", nome: "Solução", cor: "border-marca" },
  { chave: "resultado", nome: "Resultado", cor: "border-destaque" },
] as const;

function CartaoProjeto({ p, indice }: { p: Projeto; indice: number }) {
  const idTitulo = `${p.id}-titulo`;
  return (
    <article id={p.id} aria-labelledby={idTitulo} className="overflow-hidden rounded-3xl border border-linha bg-white shadow-sm">
      {/* Cabeçalho */}
      <header className="no-escuro grade-fluxo bg-tinta px-6 py-8 text-white sm:px-10 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Rotulo escuro>{p.rotulo}</Rotulo>
          <span aria-hidden="true" className="font-display text-5xl font-bold leading-none text-white/10 sm:text-6xl">
            {String(indice + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 id={idTitulo} className="mt-3 max-w-3xl font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          {p.titulo}
        </h3>
        {p.equipe && <p className="mt-2 text-sm text-slate-300">{p.equipe}</p>}
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-200">{p.resumo}</p>
        <ul aria-label="Ferramentas usadas" className="mt-6 flex flex-wrap gap-2">
          {p.ferramentas.map((f) => (
            <li key={f} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-xs text-slate-100">
              {f}
            </li>
          ))}
        </ul>
      </header>

      <div className="space-y-10 px-6 py-8 sm:px-10 sm:py-10">
        {/* Números */}
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-linha bg-linha sm:grid-cols-3">
          {p.numeros.map((n) => (
            <div key={n.texto} className="flex flex-col-reverse justify-end gap-1 bg-papel p-5">
              <dt className="text-sm leading-snug text-slate-600">{n.texto}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight text-marca">{n.valor}</dd>
            </div>
          ))}
        </dl>

        {/* Problema · Solução · Resultado */}
        <div className="grid gap-8 lg:grid-cols-3">
          {blocos.map((b) => (
            <div key={b.chave} className={`border-l-4 ${b.cor} pl-4`}>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{b.nome}</h4>
              {b.chave === "solucao" ? (
                <ol className="mt-3 space-y-3">
                  {p.solucao.map((s, i) => (
                    <li key={s} className="flex gap-3 leading-relaxed text-slate-700">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-marca-clara font-mono text-xs font-semibold text-marca-escura"
                      >
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 leading-relaxed text-slate-700">{p[b.chave]}</p>
              )}
            </div>
          ))}
        </div>

        {/* Galeria */}
        {p.imagens.length > 0 && (
          <div>
            <h4 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Evidências</h4>
            <ul className="grid gap-4 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
              {p.imagens.map((img) => (
                <li key={img.src}>
                  <figure className="group h-full overflow-hidden rounded-2xl border border-linha bg-papel">
                    <a href={img.src} target="_blank" rel="noreferrer" className="block bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.legenda}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-contain p-3 transition duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="sr-only">Ampliar imagem (abre em nova aba)</span>
                    </a>
                    <figcaption className="border-t border-linha px-4 py-3 text-sm text-slate-700">{img.legenda}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Links */}
        {p.links.length > 0 && (
          <div className="flex flex-wrap gap-3 border-t border-linha pt-8">
            {p.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-marca px-5 py-2.5 font-semibold text-white transition hover:bg-marca-escura"
              >
                {l.texto} <span aria-hidden="true">↗</span>
                <NovaAba />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/* ---------- Página ---------- */

export default function Home() {
  // Campos opcionais: um contato vazio ou ausente em conteudo.ts não aparece na página.
  const c: { email?: string; linkedin?: string; github?: string; whatsapp?: string } = contatos;
  const semProtocolo = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const listaContatos = [
    c.email && { nome: "E-mail", valor: c.email, url: `mailto:${c.email}` },
    c.linkedin && { nome: "LinkedIn", valor: semProtocolo(c.linkedin), url: c.linkedin },
    c.github && { nome: "GitHub", valor: semProtocolo(c.github), url: c.github },
    c.whatsapp && { nome: "WhatsApp", valor: "Enviar mensagem", url: c.whatsapp },
  ].filter(Boolean) as { nome: string; valor: string; url: string }[];

  const totalFerramentas = new Set(competencias.flatMap((c) => c.itens)).size;
  const destaquesHero = [
    { valor: String(projetos.length), texto: projetos.length === 1 ? "projeto entregue" : "projetos entregues" },
    { valor: formacao.cargaTotal, texto: "de formação" },
    { valor: String(totalFerramentas), texto: "técnicas e ferramentas" },
  ];

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-destaque px-4 py-2 font-semibold text-tinta focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>

      <header className="no-escuro sticky top-0 z-40 border-b border-white/10 bg-tinta/90 text-white backdrop-blur">
        <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <a href="#sobre" className="flex shrink-0 items-center gap-2 font-display font-bold">
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-lg bg-destaque text-sm text-tinta">
              {iniciais}
            </span>
            <span className="hidden sm:inline">{pessoa.nome}</span>
            <span className="sr-only sm:hidden">{pessoa.nome}, início</span>
          </a>
          <ul className="flex items-center gap-2 text-sm">
            {secoes.map((s) => (
              <li key={s.id} className={s.id === "formacao" || s.id === "competencias" ? "max-sm:hidden" : undefined}>
                <a
                  href={`#${s.id}`}
                  className={
                    (s.id === "contato"
                      ? "inline-flex min-h-9 items-center rounded-lg bg-white/10 px-2.5 py-1.5 font-medium hover:bg-white/20 sm:px-3"
                      : "inline-flex min-h-9 items-center rounded-lg px-1.5 py-1.5 text-slate-300 hover:text-white sm:px-3")
                  }
                >
                  {s.nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="conteudo" tabIndex={-1} className="outline-none">
        {/* ---------- Hero ---------- */}
        <section id="sobre" aria-labelledby="sobre-titulo" className="no-escuro grade-fluxo relative overflow-hidden bg-tinta text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:pb-28 sm:pt-20 md:grid-cols-[1fr_auto] lg:gap-20">
            <div className="order-2 md:order-1">
              <Rotulo escuro>
                {formacao.programa} · {pessoa.cidade}
              </Rotulo>
              <h1 id="sobre-titulo" className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
                {pessoa.nome}
              </h1>
              <p className="mt-6 text-lg font-medium text-marca-clara sm:text-xl">{pessoa.titulo}</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{pessoa.bio}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#projetos" className={botaoPrimario}>
                  Ver projetos <span aria-hidden="true">↓</span>
                </a>
                {pessoa.curriculo && (
                  <a href={pessoa.curriculo} target="_blank" rel="noreferrer" className={botaoSecundario}>
                    Currículo (PDF)
                    <NovaAba />
                  </a>
                )}
                <a href="#contato" className={botaoSecundario}>
                  Contato
                </a>
              </div>

              <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6">
                {destaquesHero.map((d) => (
                  <div key={d.texto} className="flex flex-col-reverse justify-end gap-1">
                    <dt className="text-xs leading-snug text-slate-400 sm:text-sm">{d.texto}</dt>
                    <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{d.valor}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {pessoa.foto && (
              <div className="order-1 md:order-2">
                <div className="relative mx-auto w-44 sm:w-60 lg:w-72">
                  <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-destaque" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pessoa.foto}
                    alt={`Foto de ${pessoa.nome}`}
                    width={288}
                    height={288}
                    className="relative aspect-square w-full rounded-[2rem] border-4 border-tinta object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5">
          {/* ---------- Formação ---------- */}
          <Secao id="formacao" numero="01" titulo="Formação no Trilhas Inova">
            <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
              <div className="rounded-3xl border border-linha bg-white p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold">{formacao.programa}</h3>
                <p className="mt-1 text-sm text-slate-600">{formacao.instituicao}</p>
                <p className="mt-4 inline-flex flex-wrap gap-x-2 rounded-xl bg-marca-clara px-3 py-1 font-mono text-xs font-medium text-marca-escura">
                  <span className="whitespace-nowrap">{formacao.periodo}</span>
                  <span className="whitespace-nowrap">· certificado de {formacao.cargaTotal}</span>
                </p>
                <ul className="mt-6 space-y-4">
                  {formacao.trilhas.map((t) => (
                    <li key={t.nome} className="rounded-2xl bg-papel p-4">
                      <p className="flex flex-wrap items-baseline justify-between gap-2 font-semibold">
                        {t.nome}
                        <span className="font-mono text-sm font-medium text-marca">{t.carga}</span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{t.descricao}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-linha bg-white p-6 sm:p-8">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Cursos da trilha</h3>
                <ol className="relative mt-6 space-y-8 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-linha">
                  {formacao.cursos.map((c, i) => (
                    <li key={c.nome} className="relative flex gap-4">
                      <span
                        aria-hidden="true"
                        className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tinta font-mono text-xs font-semibold text-destaque"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-display text-lg font-semibold leading-snug">{c.nome}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.resumo}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Secao>

          {/* ---------- Competências ---------- */}
          <Secao id="competencias" numero="02" titulo="Competências">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {competencias.map((c) => (
                <li key={c.area} className="rounded-3xl border border-linha bg-white p-6 transition hover:border-marca">
                  <h3 className="flex items-center justify-between gap-2 font-display text-lg font-semibold">
                    {c.area}
                    <span className="font-mono text-xs font-medium text-slate-500" aria-label={`${c.itens.length} itens`}>
                      {String(c.itens.length).padStart(2, "0")}
                    </span>
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.itens.map((i) => (
                      <li key={i} className="rounded-full bg-marca-clara px-3 py-1 text-xs font-medium text-marca-escura">
                        {i}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Secao>

          {/* ---------- Projetos ---------- */}
          <Secao id="projetos" numero="03" titulo="Projetos de automação com IA">
            {projetos.length > 1 && (
              <nav aria-label="Projetos" className="mb-8 flex flex-wrap gap-2">
                {projetos.map((p) => (
                  <a
                    key={p.id}
                    href={`#${p.id}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-linha bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-marca hover:text-marca"
                  >
                    {p.titulo}
                  </a>
                ))}
              </nav>
            )}
            <div className="space-y-12">
              {projetos.map((p, i) => (
                <CartaoProjeto key={p.id} p={p} indice={i} />
              ))}
            </div>
          </Secao>

          {/* ---------- Contato ---------- */}
          <section id="contato" aria-labelledby="contato-titulo" className="pb-24 pt-8">
            <div className="no-escuro grade-fluxo overflow-hidden rounded-3xl bg-tinta px-6 py-12 text-white sm:px-12 sm:py-16">
              <Rotulo escuro>04 · Contato</Rotulo>
              <h2 id="contato-titulo" className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                Aberto a oportunidades em automação de processos e IA.
              </h2>
              <p className="mt-4 text-lg text-slate-300">Vamos conversar?</p>
              {listaContatos.length > 0 ? (
                <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                  {listaContatos.map((c) => {
                    const externo = c.url.startsWith("http");
                    return (
                      <li key={c.nome}>
                        <a
                          href={c.url}
                          {...(externo ? { target: "_blank", rel: "noreferrer" } : {})}
                          className="flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition hover:border-destaque hover:bg-white/10"
                        >
                          <span>
                            <span className="block font-mono text-xs uppercase tracking-[0.18em] text-destaque">{c.nome}</span>
                            <span className="mt-1 block break-all">{c.valor}</span>
                          </span>
                          <span aria-hidden="true">↗</span>
                          {externo && <NovaAba />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-8 text-sm text-slate-400">Contatos em breve.</p>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-linha py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-sm text-slate-600 sm:flex-row sm:justify-between">
          <p>
            {pessoa.nome} · {formacao.programa}
          </p>
          <p>
            <a href="#sobre" className="hover:text-marca">
              Voltar ao topo <span aria-hidden="true">↑</span>
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
