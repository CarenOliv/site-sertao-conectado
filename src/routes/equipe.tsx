import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Linkedin, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/equipe")({
  head: () => ({
    meta: [
      { title: "Equipe — SerTão Conectado" },
      { name: "description", content: "Conheça a equipe de docentes, pesquisadores e bolsistas do SerTão Conectado." },
    ],
  }),
  component: EquipePage,
});

const team = [
  {
    nome: "Prof. Dr. Marcelo Anderson Batista dos Santos",
    role: "Coordenador",
    desc: "Lidera o GPRO/CNPq e coordena o primeiro Núcleo de Extensão em Redes Comunitárias do Brasil. Docente do IFSertãoPE e doutor em Ciência da Computação pela UFPE.",
  },
  {
    nome: "Yanne Pereira de Andrade Santos",
    role: "Coord. Lab. Maker",
    desc: "Coordena o Laboratório Maker do IFSertãoPE — Campus Salgueiro. Arquiteta e urbanista, educadora e artista visual, une o técnico e o sensível em projetos de arte, cidade e educação.",
  },
  { nome: "Alanny Barbosa Cavalcante", role: "Bolsista — Pesquisadora", desc: "Pesquisadora do GPRO e bolsista do projeto. Graduanda em Sistemas para Internet." },
  { nome: "Caren Beatriz Silva Oliveira", role: "Bolsista — Pesquisadora", desc: "Pesquisadora do GPRO e bolsista do projeto. Graduanda em Sistemas para Internet." },
  { nome: "Isaías Robson Pereira Gomes", role: "Bolsista — Pesquisador", desc: "Pesquisador do GPRO e bolsista do projeto. Graduando em Sistemas para Internet." },
  { nome: "Maria Valéria Nunes Matias", role: "Voluntária — Pesquisadora", desc: "Pesquisadora do GPRO e voluntária do projeto. Graduanda em Sistemas para Internet." },
  { nome: "Ingrid Gabrielly Pereira Matias", role: "Voluntária — Pesquisadora", desc: "Pesquisadora do GPRO e voluntária do projeto. Graduanda em Sistemas para Internet." },
  { nome: "Ana Beatriz Rodrigues de Oliveira", role: "Voluntária — Pesquisadora", desc: "Pesquisadora do GPRO e voluntária do projeto. Graduanda em Sistemas para Internet." },
];

function initials(name: string) {
  const parts = name.replace(/Prof\.?|Dr\.?|Dra\.?/gi, "").trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}

function EquipePage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">Equipe</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">Quem faz o SerTão Conectado acontecer.</h1>
          <p className="mt-5 text-white/85 max-w-2xl">Docentes, pesquisadores, bolsistas e voluntários do GPRO / IFSertãoPE.</p>
        </div>
      </header>

      <section className="section-pad container-prose grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((m) => (
          <article key={m.nome} className="card-soft p-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-petroleo to-conexao text-white font-semibold flex items-center justify-center text-lg">
                {initials(m.nome)}
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold text-ocre">{m.role}</div>
                <h3 className="font-semibold text-petroleo leading-tight mt-1">{m.nome}</h3>
              </div>
            </div>
            <p className="mt-4 text-sm">{m.desc}</p>
            <div className="mt-5 flex gap-2 text-xs text-muted-foreground">
              <a href="#" className="inline-flex items-center gap-1 hover:text-conexao"><ExternalLink size={13} /> Lattes</a>
              <a href="#" className="inline-flex items-center gap-1 hover:text-conexao"><Linkedin size={13} /> LinkedIn</a>
            </div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
