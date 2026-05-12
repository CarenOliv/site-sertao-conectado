import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Radio, Youtube, BookOpen, Sparkles } from "lucide-react";
import ebook from "@/assets/ebook-capa.jpg";
import hq from "@/assets/hq-capa.jpg";

export const Route = createFileRoute("/materiais")({
  head: () => ({
    meta: [
      { title: "Materiais — SerTão Conectado" },
      { name: "description", content: "Ebooks, HQs, podcasts e vídeos sobre redes comunitárias e inclusão digital." },
    ],
  }),
  component: MateriaisPage,
});

const futuros = ["Novos ebooks", "Cartilhas", "Vídeos educativos", "Oficinas gravadas", "Cursos livres", "Materiais multimídia"];

function MateriaisPage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">Materiais disponíveis</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">Conhecimento aberto sobre redes comunitárias.</h1>
          <p className="mt-5 text-white/85 max-w-2xl">Ebooks, HQs, podcast e vídeos pensados para comunidades, educadores e pesquisadores.</p>
        </div>
      </header>

      <section className="section-pad container-prose grid md:grid-cols-2 gap-8">
        <article className="card-soft overflow-hidden">
          <img src={ebook} alt="Ebook" className="w-full aspect-[16/10] object-cover" loading="lazy" />
          <div className="p-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-ocre flex items-center gap-2"><BookOpen size={14} /> Ebook</div>
            <h2 className="mt-2 text-xl font-semibold">Internet Comunitária na Prática</h2>
            <p className="mt-3 text-sm">Guia técnico e didático sobre planejamento, instalação e configuração de equipamentos para redes comunitárias — voltado a quem está dando os primeiros passos em conectividade compartilhada.</p>
          </div>
        </article>

        <article className="card-soft overflow-hidden">
          <img src={hq} alt="HQ ANATEL" className="w-full aspect-[16/10] object-cover" loading="lazy" />
          <div className="p-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-ocre flex items-center gap-2"><Sparkles size={14} /> HQ educativa — ANATEL</div>
            <h2 className="mt-2 text-xl font-semibold">Redes Comunitárias de Internet</h2>
            <p className="mt-3 text-sm">História em quadrinhos produzida em parceria com a ANATEL para auxiliar comunidades interessadas em construir uma Rede Comunitária, em linguagem acessível e visual.</p>
          </div>
        </article>

        <article className="card-soft p-7">
          <div className="h-12 w-12 rounded-xl bg-petroleo text-white flex items-center justify-center mb-4"><Radio size={22} /></div>
          <div className="text-xs font-semibold uppercase tracking-wider text-ocre">Podcast</div>
          <h2 className="mt-2 text-xl font-semibold">Podcast SerTão Conectado</h2>
          <p className="mt-3 text-sm">Conversas com especialistas, pesquisadores e lideranças comunitárias sobre conectividade, tecnologia e território.</p>
          <a href="https://www.youtube.com/@gprolab" target="_blank" rel="noreferrer" className="btn-ghost mt-5 text-sm">Ouvir no YouTube</a>
        </article>

        <article className="card-soft p-7">
          <div className="h-12 w-12 rounded-xl bg-petroleo text-white flex items-center justify-center mb-4"><Youtube size={22} /></div>
          <div className="text-xs font-semibold uppercase tracking-wider text-ocre">Vídeos</div>
          <h2 className="mt-2 text-xl font-semibold">Configuração de equipamentos</h2>
          <p className="mt-3 text-sm">Tutoriais práticos demonstrando a configuração dos equipamentos utilizados em redes comunitárias.</p>
          <a href="https://www.youtube.com/@gprolab" target="_blank" rel="noreferrer" className="btn-ghost mt-5 text-sm">Assistir no YouTube</a>
        </article>
      </section>

      <section className="section-pad bg-white border-t border-border">
        <div className="container-prose text-center max-w-3xl mx-auto">
          <span className="eyebrow">Em produção</span>
          <h2 className="mt-4 text-3xl font-bold">Futuros materiais</h2>
          <p className="mt-3">A biblioteca está em expansão contínua. Em breve, novos formatos e conteúdos:</p>
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {futuros.map((f) => (
              <span key={f} className="px-4 py-2 rounded-full bg-secondary text-petroleo text-sm font-medium border border-border">{f}</span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
