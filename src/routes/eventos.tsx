import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Trophy, Users, Mic } from "lucide-react";
import hackaLogo from "@/assets/hacka-logo.jpg";
import hackaTrofeus from "@/assets/hacka-trofeus.jpg";
import hackaParticipantes from "@/assets/hacka-participantes.jpg";
import maker1 from "@/assets/sertao-maker-1.jpg";
import maker2 from "@/assets/sertao-maker-2.jpg";
import oficinaEquipe from "@/assets/oficina-equipe.jpg";
import oficinaPratica from "@/assets/oficina-pratica.jpg";
import eja from "@/assets/eja-certificados.jpg";
import cidadania from "@/assets/cidadania-digital.jpg";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos e Participações — SerTão Conectado" },
      { name: "description", content: "Hacka Sertão, Sertão Maker, oficinas e cursos do SerTão Conectado." },
    ],
  }),
  component: EventosPage,
});

function EventosPage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">Eventos & participações</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">Atuação no território, em rede.</h1>
          <p className="mt-5 text-white/85 max-w-2xl">Hackathons, oficinas, cursos e eventos que conectam pesquisa, comunidades e inovação social.</p>
        </div>
      </header>

      {/* Hacka Sertão */}
      <section className="section-pad">
        <div className="container-prose grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <img src={hackaLogo} alt="Hacka Sertão" className="h-20 w-auto object-contain mb-5" loading="lazy" />
            <span className="eyebrow">Hackathon</span>
            <h2 className="mt-3 text-3xl font-bold">Hacka Sertão</h2>
            <p className="mt-4">Evento de três dias (sexta à noite, sábado integral e encerramento no domingo) reunindo equipes para estudar e prototipar soluções de redes comunitárias e conectividade significativa.</p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex gap-2"><Users size={18} className="text-conexao shrink-0" /> Aproximadamente 80 participantes</li>
              <li className="flex gap-2"><Mic size={18} className="text-conexao shrink-0" /> Especialistas: Vitória Souza (ISOC Brasil), Cristiana Gonzales (APC), Julião Braga, Marcelo Saldanha (IBEBrasil)</li>
              <li className="flex gap-2"><Trophy size={18} className="text-conexao shrink-0" /> Pitches finais avaliados por banca, com premiações para os três melhores</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src={hackaParticipantes} alt="Participantes" className="rounded-xl object-cover aspect-square col-span-2" loading="lazy" />
            <img src={hackaTrofeus} alt="Troféus do Hacka Sertão" className="rounded-xl object-cover aspect-square col-span-2" loading="lazy" />
          </div>
        </div>
        <div className="container-prose mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { p: "1º lugar", c: "var(--ocre)" },
            { p: "2º lugar", c: "var(--conexao)" },
            { p: "3º lugar", c: "var(--petroleo)" },
          ].map((p) => (
            <div key={p.p} className="card-soft p-6 text-center">
              <Trophy size={28} className="mx-auto mb-2" style={{ color: p.c }} />
              <div className="font-semibold text-petroleo">{p.p}</div>
              <div className="text-xs text-muted-foreground mt-1">Hacka Sertão</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sertão Maker */}
      <section className="section-pad bg-white border-y border-border">
        <div className="container-prose grid lg:grid-cols-2 gap-10 items-center">
          <div className="grid grid-cols-2 gap-3 order-last lg:order-first">
            <img src={maker1} alt="Sertão Maker" className="rounded-xl object-cover aspect-[4/3] col-span-2" loading="lazy" />
            <img src={maker2} alt="Palestrante Sertão Maker" className="rounded-xl object-cover aspect-[4/3]" loading="lazy" />
            <img src={oficinaEquipe} alt="Equipe na oficina" className="rounded-xl object-cover aspect-[4/3]" loading="lazy" />
          </div>
          <div>
            <span className="eyebrow">Evento de referência</span>
            <h2 className="mt-3 text-3xl font-bold">Sertão Maker</h2>
            <p className="mt-4">Encontro de referência em Redes Comunitárias e cultura maker, reunindo estudantes, pesquisadores, comunidades e palestrantes nacionais e regionais.</p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex gap-2"><Users size={18} className="text-conexao shrink-0" /> Mais de 300 participantes</li>
              <li className="flex gap-2"><Mic size={18} className="text-conexao shrink-0" /> Palestrantes do IFSertãoPE — Campus Salgueiro e convidados externos</li>
              <li className="flex gap-2"><Trophy size={18} className="text-conexao shrink-0" /> Oficinas variadas, incluindo a prática "Redes Comunitárias e Inclusão Digital" ministrada pela equipe SerTão Conectado</li>
            </ul>
            <img src={oficinaPratica} alt="Prática na oficina" className="mt-6 rounded-xl w-full aspect-[16/9] object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      {/* EJA + Cidadania */}
      <section className="section-pad">
        <div className="container-prose grid md:grid-cols-2 gap-6">
          <article className="card-soft overflow-hidden">
            <img src={eja} alt="Alunos do EJA com certificados" className="w-full aspect-[16/10] object-cover" loading="lazy" />
            <div className="p-7">
              <span className="eyebrow">Curso</span>
              <h2 className="mt-3 text-xl font-semibold">Letramento Digital para o EJA</h2>
              <ul className="mt-4 text-sm space-y-1 list-disc list-inside">
                <li>Emissão de certificados</li>
                <li>Formação acessível</li>
                <li>Impacto educacional e social</li>
              </ul>
            </div>
          </article>

          <article className="card-soft overflow-hidden">
            <img src={cidadania} alt="Oficina de cidadania digital" className="w-full aspect-[16/10] object-cover" loading="lazy" />
            <div className="p-7">
              <span className="eyebrow">Oficina</span>
              <h2 className="mt-3 text-xl font-semibold">Cidadania Digital</h2>
              <ul className="mt-4 text-sm space-y-1 list-disc list-inside">
                <li>Cidadania e segurança online</li>
                <li>Inclusão digital</li>
                <li>Com emissão de certificados</li>
                <li>Ofertada para turmas do EJA e Ensino Fundamental II</li>
              </ul>
            </div>
          </article>
        </div>
      </section>
    </Layout>
  );
}
