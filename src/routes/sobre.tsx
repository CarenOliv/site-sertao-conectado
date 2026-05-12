import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import gpro from "@/assets/logo-gpro.jpg";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre — SerTão Conectado" },
      { name: "description", content: "Conheça o SerTão Conectado: missão, visão, valores e atuação no Sertão Pernambucano." },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">Sobre o projeto</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">Inclusão digital e autonomia comunitária no Sertão.</h1>
          <p className="mt-5 text-white/85 max-w-2xl">Um projeto de extensão que articula pesquisa, formação técnica e atuação territorial.</p>
        </div>
      </header>

      <section className="section-pad container-prose grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5 leading-relaxed">
          <p>O <strong>SerTão Conectado</strong> é uma iniciativa voltada à promoção da inclusão digital, democratização do acesso à internet e fortalecimento de redes comunitárias no Sertão Pernambucano. O projeto busca ampliar o acesso à <strong>conectividade significativa</strong> por meio da tecnologia comunitária, da formação técnica e da produção de conteúdos educativos acessíveis para diferentes públicos.</p>
          <p>Mais do que apenas fornecer acesso à internet, o SerTão Conectado trabalha para fortalecer a autonomia das comunidades, incentivando a participação coletiva na construção, manutenção e gestão das redes. Cada ação é planejada em diálogo com o território, respeitando saberes locais e as condições reais de infraestrutura.</p>
          <h2 className="text-2xl font-bold pt-4">Missão</h2>
          <p>Promover inclusão digital e conectividade significativa por meio do fortalecimento de redes comunitárias, da capacitação tecnológica e da democratização do acesso à informação. Atuamos como ponte entre pesquisa acadêmica e necessidades comunitárias.</p>
          <h2 className="text-2xl font-bold pt-4">Visão</h2>
          <p>Ser uma referência nacional na produção e disseminação de conteúdos, pesquisas e iniciativas voltadas às Redes Comunitárias e à inclusão digital em territórios periféricos e rurais — contribuindo para uma internet mais plural, equitativa e democrática.</p>
        </div>
        <aside className="card-soft p-7 h-fit sticky top-24">
          <img src={gpro} alt="GPRO" className="h-16 w-16 rounded-lg object-contain bg-white p-2 mb-4" loading="lazy" />
          <div className="eyebrow">Vinculação</div>
          <h3 className="mt-2 text-lg font-semibold">GPRO / IFSertãoPE</h3>
          <p className="mt-3 text-sm">Projeto de extensão do Grupo de Pesquisa em Redes de Computadores, Otimização e Automação, com sede no Campus Salgueiro do IFSertãoPE.</p>
          <a href="https://www.gprolab.org/" target="_blank" rel="noreferrer" className="btn-ghost text-sm mt-5 w-full">Visitar gprolab.org</a>
        </aside>
      </section>
    </Layout>
  );
}
