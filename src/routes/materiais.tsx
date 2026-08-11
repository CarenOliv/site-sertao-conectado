import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import {
  Radio,
  Youtube,
  BookOpen,
  Sparkles,
  ExternalLink,
} from "lucide-react";

import ebookGestao from "@/assets/capa ebook1.jpg";
import ebookConfiguracao from "@/assets/capa ebookPratica.jpg";
import hq from "@/assets/hq-capa.jpg";

export const Route = createFileRoute("/materiais")({
  head: () => ({
    meta: [
      {
        title: "Materiais — SerTão Conectado",
      },
      {
        name: "description",
        content:
          "E-books, HQs, podcasts e vídeos sobre redes comunitárias e inclusão digital.",
      },
    ],
  }),
  component: MateriaisPage,
});

const futuros = [
  "Novos e-books",
  "Cartilhas",
  "Vídeos educativos",
  "Oficinas gravadas",
  "Cursos livres",
  "Materiais multimídia",
];

function MateriaisPage() {
  return (
    <Layout>
      {/* CABEÇALHO */}
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">
            Materiais disponíveis
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">
            Conhecimento aberto sobre redes comunitárias.
          </h1>

          <p className="mt-5 text-white/85 max-w-2xl">
            E-books, HQs, podcasts e vídeos pensados para comunidades,
            educadores e pesquisadores.
          </p>
        </div>
      </header>

      {/* MATERIAIS */}
      <section className="section-pad container-prose grid md:grid-cols-2 gap-8">
        {/* E-BOOK 1 — GESTÃO */}
        <article className="card-soft overflow-hidden flex flex-col">
          <div className="w-full aspect-[16/10] bg-white flex items-center justify-center overflow-hidden border-b border-border">
            <img
              src={ebookGestao}
              alt="Capa do e-book Internet Comunitária na Prática sobre mobilização, gestão, organização e aspectos legais"
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>

          <div className="p-7 flex flex-col flex-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-ocre flex items-center gap-2">
              <BookOpen size={14} />
              E-book
            </div>

            <h2 className="mt-2 text-xl font-semibold">
              Internet Comunitária na Prática: Mobilização, Gestão,
              Organização e Aspectos Legais
            </h2>

            <p className="mt-3 text-sm">
              Guia prático para aprender como mobilizar a comunidade,
              organizar a gestão e compreender os aspectos necessários para
              regularizar uma rede comunitária de internet.
            </p>

            <div className="mt-auto pt-5">
              <span className="inline-flex items-center rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-petroleo border border-border">
                Em breve
              </span>
            </div>
          </div>
        </article>

        {/* E-BOOK 2 — CONFIGURAÇÃO */}
        <article className="card-soft overflow-hidden flex flex-col">
          <div className="w-full aspect-[16/10] bg-white flex items-center justify-center overflow-hidden border-b border-border">
            <img
              src={ebookConfiguracao}
              alt="Capa do e-book Internet Comunitária na Prática sobre configuração de equipamentos Ubiquiti e MikroTik"
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>

          <div className="p-7 flex flex-col flex-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-ocre flex items-center gap-2">
              <BookOpen size={14} />
              E-book
            </div>

            <h2 className="mt-2 text-xl font-semibold">
              Internet Comunitária na Prática: Configuração de Equipamentos
              Ubiquiti e MikroTik
            </h2>

            <p className="mt-3 text-sm">
              Guia técnico e didático para aprender, de forma prática, a
              configurar equipamentos utilizados em redes comunitárias.
            </p>

            <div className="mt-auto pt-5">
              <span className="inline-flex items-center rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-petroleo border border-border">
                Em breve
              </span>
            </div>
          </div>
        </article>

        {/* HQ EDUCATIVA */}
        <article className="card-soft overflow-hidden flex flex-col">
          <div className="w-full aspect-[16/10] bg-white flex items-center justify-center overflow-hidden border-b border-border">
            <img
              src={hq}
              alt="Capa da HQ Redes Comunitárias de Internet"
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>

          <div className="p-7 flex flex-col flex-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-ocre flex items-center gap-2">
              <Sparkles size={14} />
              HQ educativa — ANATEL
            </div>

            <h2 className="mt-2 text-xl font-semibold">
              Redes Comunitárias de Internet
            </h2>

            <p className="mt-3 text-sm">
              História em quadrinhos produzida em parceria com a ANATEL para
              auxiliar comunidades interessadas em construir uma Rede
              Comunitária, em linguagem acessível e visual.
            </p>
          </div>
        </article>

        {/* CIMCAST */}
        <article className="card-soft p-7 flex flex-col">
          <div className="h-12 w-12 rounded-xl bg-petroleo text-white flex items-center justify-center mb-4">
            <Radio size={22} />
          </div>

          <div className="text-xs font-semibold uppercase tracking-wider text-ocre">
            Podcast
          </div>

          <h2 className="mt-2 text-xl font-semibold">CIMCast</h2>

          <p className="mt-3 text-sm">
            Uma nova produção sobre conectividade, inovação e comunidades. O
            CIMCast contará com conversas, experiências e conteúdos
            relacionados à tecnologia e ao desenvolvimento dos territórios.
          </p>

          <div className="mt-auto pt-5">
            <span className="inline-flex items-center rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-petroleo border border-border">
              Lançamento em breve
            </span>
          </div>
        </article>

        {/* PLAYLIST */}
        <article className="card-soft p-7 flex flex-col md:col-span-2">
          <div className="h-12 w-12 rounded-xl bg-petroleo text-white flex items-center justify-center mb-4">
            <Youtube size={22} />
          </div>

          <div className="text-xs font-semibold uppercase tracking-wider text-ocre">
            Playlist de vídeos
          </div>

          <h2 className="mt-2 text-xl font-semibold">
            Configuração de equipamentos
          </h2>

          <p className="mt-3 text-sm max-w-2xl">
            Tutoriais práticos que demonstram a configuração de equipamentos
            utilizados na implantação e no funcionamento de redes
            comunitárias.
          </p>

          <div className="mt-auto pt-5">
            <a
              href="https://www.youtube.com/watch?v=r2WpRytoBPk&list=PLEcpNK9oe1EU"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost text-sm"
            >
              Assistir à playlist
              <ExternalLink size={16} />
            </a>
          </div>
        </article>
      </section>

      {/* MATERIAIS FUTUROS */}
      <section className="section-pad bg-white border-t border-border">
        <div className="container-prose text-center max-w-3xl mx-auto">
          <span className="eyebrow">Em produção</span>

          <h2 className="mt-4 text-3xl font-bold">Futuros materiais</h2>

          <p className="mt-3">
            A biblioteca está em expansão contínua. Em breve, novos formatos e
            conteúdos:
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {futuros.map((material) => (
              <span
                key={material}
                className="px-4 py-2 rounded-full bg-secondary text-petroleo text-sm font-medium border border-border"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}