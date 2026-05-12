import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Newspaper, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — SerTão Conectado" },
      { name: "description", content: "Publicações sobre redes comunitárias, inclusão digital e conectividade significativa." },
    ],
  }),
  component: BlogPage,
});

const posts = [
  { tag: "Artigo", title: "Redes Comunitárias e inclusão digital no semiárido", desc: "Como modelos colaborativos de conectividade transformam territórios historicamente desatendidos pelos provedores tradicionais.", date: "12 Mai 2026" },
  { tag: "Conceito", title: "Conectividade significativa: por que ela importa?", desc: "Para além do acesso: dispositivos adequados, habilidades digitais, qualidade da conexão e relevância dos conteúdos.", date: "02 Mai 2026" },
  { tag: "Técnico", title: "Como funcionam as Redes Comunitárias?", desc: "Topologias, equipamentos, frequências e governança — uma introdução prática para quem está começando.", date: "20 Abr 2026" },
  { tag: "Formação", title: "Formação tecnológica e autonomia comunitária", desc: "O papel da educação técnica no protagonismo das comunidades sobre suas próprias redes e dados.", date: "08 Abr 2026" },
];

function BlogPage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">Blog & notícias</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">Reflexões, pesquisas e bastidores do projeto.</h1>
        </div>
      </header>

      <section className="section-pad container-prose grid md:grid-cols-2 gap-6">
        {posts.map((p) => (
          <article key={p.title} className="card-soft p-7">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-conexao"><Newspaper size={13} /> {p.tag}</span>
              <span className="text-muted-foreground">{p.date}</span>
            </div>
            <h2 className="mt-3 text-xl font-semibold">{p.title}</h2>
            <p className="mt-3 text-sm">{p.desc}</p>
            <a href="#" className="mt-5 inline-flex items-center gap-2 text-conexao font-semibold text-sm hover:gap-3 transition-all">Ler artigo <ArrowRight size={15} /></a>
          </article>
        ))}
      </section>
    </Layout>
  );
}
