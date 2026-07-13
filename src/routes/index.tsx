import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import {
  ArrowRight, Wifi, Users, GraduationCap, BookOpen,
  Radio, Compass, HeartHandshake, Sprout, Lightbulb, MapPin, Network,
  ChevronDown, Trophy, Newspaper,
} from "lucide-react";
import { useState } from "react";
import hero from "@/assets/hero-sertao.png";
import logoGpro from "@/assets/logo-gpro.jpg";
import comunidade from "@/assets/hacka-participantes.jpg";
import ebookCapa from "@/assets/ebook-capa.jpg";
import hqCapa from "@/assets/hq-capa.jpg";
import jince from "@/assets/jince-1.jpg";
import gproYoutube from "@/assets/gpro-youtube.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SerTão Conectado — Núcleo de Redes Comunitárias" },
      { name: "description", content: "Inclusão digital, conectividade significativa e redes comunitárias no Sertão Pernambucano." },
    ],
  }),
  component: HomePage,
});

const valores = [
  { icon: Wifi, label: "Inclusão digital" },
  { icon: Network, label: "Tecnologia comunitária" },
  { icon: GraduationCap, label: "Educação acessível" },
  { icon: HeartHandshake, label: "Colaboração" },
  { icon: Sprout, label: "Desenvolvimento social" },
  { icon: Compass, label: "Autonomia comunitária" },
  { icon: Lightbulb, label: "Inovação social" },
  { icon: MapPin, label: "Compromisso com o território" },
];

const objetivos = [
  {
    icon: Wifi,
    title: "Democratizar o acesso à internet",
    desc: "Promover alternativas de conectividade em regiões com acesso limitado, articulando soluções técnicas viáveis para a realidade do semiárido.",
  },
  {
    icon: Network,
    title: "Fortalecer Redes Comunitárias",
    desc: "Estimular modelos colaborativos de gestão e compartilhamento da conectividade, com protagonismo das próprias comunidades.",
  },
  {
    icon: Users,
    title: "Capacitar comunidades",
    desc: "Oferecer formação tecnológica acessível, oficinas práticas e conteúdos educativos sobre redes, segurança e cidadania digital.",
  },
  {
    icon: BookOpen,
    title: "Produzir conhecimento",
    desc: "Ampliar a presença de conteúdos sobre Redes Comunitárias na internet e no meio acadêmico, fortalecendo o campo de pesquisa.",
  },
];

const faqs = [
  {
    q: "O que é uma Rede Comunitária?",
    a: "É uma infraestrutura de internet construída, mantida e gerida coletivamente por uma comunidade. Diferente de provedores tradicionais, segue uma lógica colaborativa e sem fins lucrativos, garantindo que a conectividade atenda às necessidades reais do território.",
  },
  {
    q: "O projeto fornece internet?",
    a: "O SerTão Conectado não é um provedor. Atuamos no fortalecimento de iniciativas comunitárias de conectividade, na formação tecnológica e na produção de conteúdos educativos que apoiam comunidades a estruturar suas próprias redes.",
  },
  {
    q: "O que é conectividade significativa?",
    a: "É um conceito que vai além de \"ter internet\": envolve qualidade da conexão, dispositivos adequados, habilidades digitais, segurança e conteúdos relevantes — para que o acesso se traduza em direitos, autonomia e oportunidades.",
  },
  {
    q: "Como participar das atividades?",
    a: "Acompanhe nosso Instagram @sertao__conectado e o canal do GPRO no YouTube. Oficinas, cursos e eventos são divulgados periodicamente, com inscrições abertas a estudantes, educadores e comunidades.",
  },
];

const noticias = [
  { tag: "Artigo", title: "Redes Comunitárias e inclusão digital no semiárido", desc: "Como modelos colaborativos de conectividade transformam territórios historicamente desatendidos." },
  { tag: "Conceito", title: "Conectividade significativa: por que ela importa?", desc: "Para além do acesso: dispositivos, habilidades, qualidade e relevância dos conteúdos." },
  { tag: "Técnico", title: "Como funcionam as Redes Comunitárias?", desc: "Topologias, equipamentos e governança — uma introdução prática para iniciantes." },
  { tag: "Formação", title: "Formação tecnológica e autonomia comunitária", desc: "O papel da educação técnica no protagonismo das comunidades sobre suas redes." },
];

function HomePage() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="" className="h-full w-full object-cover" width={1920} height={1280} />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--petroleo)]/95 via-[var(--petroleo)]/80 to-[var(--petroleo)]/40" />
        </div>
        <div className="relative container-prose pt-24 pb-28 md:pt-32 md:pb-36 text-white fade-in">
          <span className="eyebrow !bg-white/15 !text-white/90">Núcleo de Redes Comunitárias</span>
          <h1 className="mt-5 text-4xl md:text-6xl font-display font-bold !text-white max-w-3xl leading-[1.05]">
            Conectando comunidades, <br className="hidden md:block" />
            fortalecendo o <span className="text-ocre">Sertão</span>.
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/85 max-w-2xl">
            O <strong className="text-white">SerTão Conectado</strong> democratiza o acesso à tecnologia
            no Sertão Pernambucano por meio de redes comunitárias, formação técnica e produção de
            conteúdos educativos acessíveis.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/sobre" className="btn-primary">Conheça o Projeto <ArrowRight size={18} /></Link>
            <Link to="/materiais" className="btn-ghost !text-white !border-white/30 hover:!bg-white/10 hover:!text-white">Ver materiais</Link>
          </div>
        </div>
      </section>

      {/* VINCULAÇÃO */}
      <section className="container-prose -mt-12 relative z-10">
        <div className="card-soft p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <img src={logoGpro} alt="GPRO" className="h-20 w-20 rounded-xl object-contain bg-white p-2" width={80} height={80} loading="lazy" />
          <div className="flex-1 text-center md:text-left">
            <div className="eyebrow">Vinculação institucional</div>
            <p className="mt-2 text-petroleo">
              Iniciativa vinculada ao <strong>Grupo de Pesquisa em Redes de Computadores, Otimização e Automação (GPRO)</strong>,
              em parceria com instituições públicas e comunidades do semiárido.
            </p>
          </div>
          <a href="https://www.gprolab.org/" target="_blank" rel="noreferrer" className="btn-ghost text-sm">Visitar GPRO</a>
        </div>
      </section>

      {/* SOBRE */}
      <section className="section-pad">
        <div className="container-prose grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow">Sobre o projeto</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">Mais que internet: autonomia para o território.</h2>
            <p className="mt-5 text-base leading-relaxed">
              O SerTão Conectado é uma iniciativa voltada à promoção da inclusão digital, democratização
              do acesso à internet e fortalecimento de redes comunitárias no Sertão Pernambucano.
            </p>
            <p className="mt-4 text-base leading-relaxed">
              Ampliamos o acesso à <strong>conectividade significativa</strong> por meio da tecnologia
              comunitária, da formação técnica e da produção de conteúdos educativos acessíveis.
              Mais do que fornecer acesso, fortalecemos a participação coletiva na construção,
              manutenção e gestão das redes.
            </p>
            <Link to="/sobre" className="mt-7 inline-flex items-center gap-2 text-conexao font-semibold hover:gap-3 transition-all">
              Saiba mais sobre o projeto <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 grid-net opacity-60 rounded-3xl" />
            <img src={comunidade} alt="Atividade comunitária do SerTão Conectado" className="relative rounded-2xl shadow-xl object-cover w-full aspect-[4/3]" loading="lazy" />
          </div>
        </div>
      </section>

      {/* MISSÃO / VISÃO */}
      <section className="section-pad bg-white border-y border-border">
        <div className="container-prose grid md:grid-cols-2 gap-8">
          <div className="card-soft p-8">
            <div className="h-12 w-12 rounded-xl bg-[color-mix(in_oklab,var(--conexao)_15%,transparent)] flex items-center justify-center text-conexao mb-5">
              <Radio size={22} />
            </div>
            <h3 className="text-2xl font-bold">Missão</h3>
            <p className="mt-3">
              Promover inclusão digital e conectividade significativa por meio do fortalecimento de
              redes comunitárias, da capacitação tecnológica e da democratização do acesso à informação,
              respeitando os saberes e as necessidades de cada território.
            </p>
          </div>
          <div className="card-soft p-8">
            <div className="h-12 w-12 rounded-xl bg-[color-mix(in_oklab,var(--ocre)_18%,transparent)] flex items-center justify-center text-ocre mb-5">
              <Compass size={22} />
            </div>
            <h3 className="text-2xl font-bold">Visão</h3>
            <p className="mt-3">
              Ser uma referência nacional na produção e disseminação de conteúdos, pesquisas e
              iniciativas voltadas às Redes Comunitárias e à inclusão digital em territórios
              periféricos e rurais.
            </p>
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className="section-pad">
        <div className="container-prose">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">Valores</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">O que nos move</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {valores.map((v) => (
              <div key={v.label} className="card-soft p-5 text-center">
                <div className="mx-auto h-11 w-11 rounded-full bg-[color-mix(in_oklab,var(--conexao)_12%,transparent)] flex items-center justify-center text-conexao mb-3">
                  <v.icon size={20} />
                </div>
                <div className="text-sm font-semibold text-petroleo">{v.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBJETIVOS */}
      <section className="section-pad bg-white border-y border-border">
        <div className="container-prose">
          <div className="max-w-2xl">
            <span className="eyebrow">Objetivos</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">Quatro frentes de atuação</h2>
            <p className="mt-3">
              Estratégias complementares que combinam infraestrutura, formação, produção de conhecimento
              e articulação comunitária.
            </p>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {objetivos.map((o) => (
              <div key={o.title} className="card-soft p-7 flex gap-4">
                <div className="h-12 w-12 shrink-0 rounded-xl bg-petroleo text-white flex items-center justify-center">
                  <o.icon size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm">{o.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MATERIAIS preview */}
      <section className="section-pad">
        <div className="container-prose">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="eyebrow">Materiais disponíveis</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold">Conteúdos educativos abertos</h2>
              <p className="mt-3">Ebooks, HQs, podcasts e vídeos para apoiar comunidades, educadores e pesquisadores interessados em redes comunitárias.</p>
            </div>
            <Link to="/materiais" className="btn-ghost text-sm">Ver todos os materiais <ArrowRight size={16} /></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <article className="card-soft overflow-hidden">
              <img src={ebookCapa} alt="Capa do Ebook" className="w-full aspect-[3/4] object-cover" loading="lazy" />
              <div className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-ocre">Ebook</div>
                <h3 className="mt-2 text-base font-semibold">Internet Comunitária na Prática</h3>
                <p className="mt-2 text-sm">Planejamento, instalação e configuração de equipamentos de internet.</p>
              </div>
            </article>
            <article className="card-soft overflow-hidden">
              <img src={hqCapa} alt="Capa da HQ" className="w-full aspect-[3/4] object-cover" loading="lazy" />
              <div className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-ocre">HQ educativa</div>
                <h3 className="mt-2 text-base font-semibold">Redes Comunitárias de Internet</h3>
                <p className="mt-2 text-sm">Produzida em parceria com a ANATEL para auxiliar comunidades na construção de redes.</p>
              </div>
            </article>
            <article className="card-soft overflow-hidden flex flex-col">
              <div className="aspect-[3/4] bg-gradient-to-br from-petroleo to-conexao flex items-center justify-center">
                <Radio className="text-white/80" size={64} />
              </div>
              <div className="p-5">
                {/* <img src={gproYoutube} alt="Canal GPRO no YouTube" className="w-full h-52 object-cover rounded-xl mb-4" loading="lazy"/> */}
                <div className="text-xs font-semibold uppercase tracking-wider text-ocre">Podcast & Vídeos</div>
                <h3 className="mt-2 text-base font-semibold">Canal GPRO no YouTube</h3>
                <p className="mt-2 text-sm">Episódios do Podcast SerTão Conectado e tutoriais de configuração de equipamentos.</p>
              </div>
            </article>
          </div>
        </div>  
      </section>

      {/* PREMIAÇÕES preview */}
      <section className="section-pad bg-white border-y border-border">
        <div className="container-prose grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow">Premiações e reconhecimentos</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">Trabalho reconhecido nacionalmente</h2>
            <p className="mt-4">
              O SerTão Conectado conquistou o <strong>3º Lugar na JINCE/JID 2025</strong> na modalidade
              PIBEX de Extensão Nível 3, reafirmando o compromisso do projeto com a inclusão digital
              e a pesquisa aplicada.
            </p>
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-[color-mix(in_oklab,var(--ocre)_15%,transparent)] text-ocre px-4 py-2 text-sm font-semibold">
              <Trophy size={16} /> 3º Lugar — JINCE/JID 2025
            </div>
            <div className="mt-6">
              <Link to="/premiacoes" className="btn-ghost text-sm">Ver todas as premiações <ArrowRight size={16} /></Link>
            </div>
          </div>
          <img src={jince} alt="Equipe com prêmio JINCE/JID 2025" className="rounded-2xl shadow-xl aspect-[4/3] object-cover w-full" loading="lazy" />
        </div>
      </section>

      {/* EQUIPE preview */}
      <section className="section-pad">
        <div className="container-prose text-center max-w-2xl mx-auto">
          <span className="eyebrow">Equipe</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Pesquisadoras, pesquisadores e bolsistas</h2>
          <p className="mt-3">Uma equipe interdisciplinar formada por docentes, pesquisadores e estudantes do IFSertãoPE — Campus Salgueiro.</p>
          <Link to="/equipe" className="mt-6 inline-flex items-center gap-2 text-conexao font-semibold hover:gap-3 transition-all">
            Conheça a equipe <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* BLOG */}
      <section className="section-pad bg-white border-y border-border">
        <div className="container-prose">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="eyebrow">Blog e notícias</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold">Últimas publicações</h2>
            </div>
            <Link to="/blog" className="btn-ghost text-sm">Ver tudo <ArrowRight size={16} /></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {noticias.map((n) => (
              <article key={n.title} className="card-soft p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-conexao mb-3">
                  <Newspaper size={14} /> {n.tag}
                </div>
                <h3 className="text-base font-semibold leading-snug">{n.title}</h3>
                <p className="mt-2 text-sm">{n.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CTA */}
      <section className="section-pad">
        <div className="container-prose">
          <div className="rounded-3xl bg-petroleo text-white p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 grid-net opacity-20" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold !text-white">Vamos conectar comunidades juntos?</h2>
              <p className="mt-4 text-white/85">Tem interesse em parcerias, pesquisa ou levar oficinas para sua comunidade? Fale com a gente.</p>
              <Link to="/contato" className="btn-primary mt-8">Entre em contato <ArrowRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-pad">
      <div className="container-prose grid lg:grid-cols-[1fr_1.4fr] gap-10">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Perguntas frequentes</h2>
          <p className="mt-4">Respostas rápidas para as dúvidas mais comuns sobre o projeto e as redes comunitárias.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <button
              key={f.q}
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left card-soft p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold text-petroleo">{f.q}</span>
                <ChevronDown size={18} className={`text-conexao transition-transform ${open === i ? "rotate-180" : ""}`} />
              </div>
              {open === i && <p className="mt-3 text-sm">{f.a}</p>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
