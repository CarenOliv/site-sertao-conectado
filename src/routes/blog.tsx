import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { BookOpen, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Publicações e referências — SerTão Conectado" },
      {
        name: "description",
        content:
          "Manuais, estudos, artigos e conteúdos de referência sobre redes comunitárias, inclusão digital e conectividade significativa.",
      },
    ],
  }),
  component: PublicacoesPage,
});

type Post = {
  tag: string;
  title: string;
  autoria: string;
  desc: string;
  link: string;
};

const posts: Post[] = [
  {
    tag: "Manual",
    title: "Manual de Redes Comunitárias",
    autoria: "Associação para o Progresso das Comunicações (APC)",
    desc: "Guia prático, comunitário e acessível voltado à democratização do acesso à internet e à comunicação em territórios desatendidos por provedores comerciais.",
    link: "https://www.apc.org/sites/default/files/manualredescomunitarias.pdf",
  },
  {
    tag: "Estudo setorial",
    title:
      "Redes comunitárias de Internet no Brasil: experiências de implantação e desafios para a inclusão digital",
    autoria:
      "Centro Regional de Estudos para o Desenvolvimento da Sociedade da Informação (Cetic.br) e Núcleo de Informação e Coordenação do Ponto BR (NIC.br)",
    desc: "Estudo sobre experiências de implantação de redes comunitárias no Brasil, seus modelos de organização e os principais desafios enfrentados para promover a inclusão digital.",
    link: "https://www.nic.br/publicacao/redes-comunitarias-de-internet-no-brasil/",
  },
  {
    tag: "Kit de ferramentas",
    title: "Community Network Do-It-Yourself Toolkit",
    autoria: "Internet Society",
    desc: "Recurso prático que apresenta etapas para planejar, construir, implantar, manter e aprimorar uma rede comunitária, incluindo aspectos tecnológicos, regulatórios, organizacionais e financeiros.",
    link: "https://www.internetsociety.org/resources/community-network-diy-toolkit/",
  },
  {
    tag: "Estudo setorial",
    title:
      "Conectividade significativa: propostas para medição e o retrato da população no Brasil",
    autoria:
      "Núcleo de Informação e Coordenação do Ponto BR (NIC.br), por meio do Cetic.br",
    desc: "Publicação que discute formas de medir a conectividade significativa e apresenta um panorama das condições de acesso, qualidade da conexão, disponibilidade de dispositivos e habilidades digitais da população brasileira.",
    link: "https://cetic.br/media/docs/publicacoes/7/20240415183307/estudos_setoriais-conectividade_significativa.pdf",
  },
];

function PublicacoesPage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">
            Publicações e referências
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">
            Conhecimento para fortalecer redes comunitárias.
          </h1>

          <p className="mt-5 text-white/85 max-w-2xl">
            Manuais, estudos e outros conteúdos recomendados para comunidades,
            estudantes, educadores e pesquisadores.
          </p>
        </div>
      </header>

      <section className="section-pad container-prose">
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <article
                key={`${post.title}-${post.link}`}
                className="card-soft p-7 flex flex-col"
              >
                <span className="inline-flex items-center gap-1 self-start text-xs font-semibold uppercase tracking-wider text-conexao">
                  <BookOpen size={13} aria-hidden="true" />
                  {post.tag}
                </span>

                <h2 className="mt-3 text-xl font-semibold">
                  {post.title}
                </h2>

                <p className="mt-2 text-sm font-medium text-petroleo/80">
                  Por {post.autoria}
                </p>

                <p className="mt-3 text-sm flex-1">
                  {post.desc}
                </p>

                <a
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-6 self-start !py-2.5 !px-5 text-sm"
                  aria-label={`Acessar a publicação ${post.title}`}
                >
                  Acessar publicação
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="card-soft p-8 text-center max-w-2xl mx-auto">
            <BookOpen
              size={32}
              className="mx-auto text-conexao"
              aria-hidden="true"
            />

            <h2 className="mt-4 text-xl font-semibold">
              Novas referências serão adicionadas em breve
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Estamos organizando uma seleção de publicações sobre redes
              comunitárias, inclusão digital e conectividade significativa.
            </p>
          </div>
        )}
      </section>
    </Layout>
  );
}