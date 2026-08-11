import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Trophy, Award } from "lucide-react";
import jince1 from "@/assets/jince-1.jpg";
import jince2 from "@/assets/jince-2.jpg";

export const Route = createFileRoute("/premiacoes")({
  head: () => ({
    meta: [
      { title: "Premiações e Reconhecimentos — SerTão Conectado" },
      { name: "description", content: "Reconhecimentos do projeto SerTão Conectado, incluindo a JINCE/JID 2025." },
    ],
  }),
  component: PremiacoesPage,
});

function PremiacoesPage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">Reconhecimentos</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">Trabalho que transforma — e é reconhecido.</h1>
        </div>
      </header>

      <section className="section-pad container-prose">
        <div className="card-soft p-8 md:p-10 grid lg:grid-cols-[1fr_1.2fr] gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-ocre"><Trophy size={20} /> <span className="font-semibold uppercase tracking-wider text-xs">3º Lugar</span></div>
            <h2 className="mt-3 text-3xl font-bold">JINCE / JID 2025</h2>
            <p className="mt-4">O projeto SerTão Conectado recebeu destaque na <strong>Jornada de Iniciação Científica e Extensão (JINCE/JID 2025)</strong> na modalidade <strong>PIBEX de Extensão Nível 3</strong>, conquistando o 3º lugar na classificação do edital/programa de extensão.</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[color-mix(in_oklab,var(--ocre)_15%,transparent)] text-ocre px-4 py-2 text-sm font-semibold">
              <Award size={16} /> PIBEX Extensão · Nível 3
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-secondary">
              <img
                src={jince1}
                alt="Equipe na JINCE/JID 2025"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>

            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-secondary">
              <img
                src={jince2}
                alt="Equipe do SerTão Conectado na JINCE/JID 2025"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
