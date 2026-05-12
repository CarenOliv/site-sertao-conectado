import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Mail, MapPin, Instagram, Youtube } from "lucide-react";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — SerTão Conectado" },
      { name: "description", content: "Entre em contato com o SerTão Conectado." },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">Contato</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">Vamos conversar?</h1>
          <p className="mt-5 text-white/85 max-w-2xl">Parcerias, pesquisa, oficinas, imprensa — fale com a equipe do SerTão Conectado.</p>
        </div>
      </header>

      <section className="section-pad container-prose grid md:grid-cols-2 gap-8">
        <div className="card-soft p-8 space-y-5">
          <h2 className="text-2xl font-bold">Canais</h2>
          <a href="mailto:contato@sertaoconectado.org" className="flex items-start gap-3 hover:text-conexao">
            <Mail className="text-ocre mt-0.5" size={20} />
            <div><div className="font-semibold text-petroleo">E-mail</div><div className="text-sm">contato@sertaoconectado.org</div></div>
          </a>
          <a href="https://www.instagram.com/sertao__conectado" target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-conexao">
            <Instagram className="text-ocre mt-0.5" size={20} />
            <div><div className="font-semibold text-petroleo">Instagram</div><div className="text-sm">@sertao__conectado</div></div>
          </a>
          <a href="https://www.youtube.com/@gprolab" target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-conexao">
            <Youtube className="text-ocre mt-0.5" size={20} />
            <div><div className="font-semibold text-petroleo">YouTube</div><div className="text-sm">Canal GPRO</div></div>
          </a>
          <div className="flex items-start gap-3">
            <MapPin className="text-ocre mt-0.5" size={20} />
            <div>
              <div className="font-semibold text-petroleo">Endereço</div>
              <div className="text-sm">IFSertãoPE — Campus Salgueiro<br />BR 232, Km 504, sentido Recife<br />Zona Rural — Petrolina/PE — 56300-000</div>
            </div>
          </div>
        </div>

        <form className="card-soft p-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <h2 className="text-2xl font-bold">Envie uma mensagem</h2>
          <div>
            <label className="text-sm font-semibold text-petroleo">Nome</label>
            <input className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-[var(--conexao)]" />
          </div>
          <div>
            <label className="text-sm font-semibold text-petroleo">E-mail</label>
            <input type="email" className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-[var(--conexao)]" />
          </div>
          <div>
            <label className="text-sm font-semibold text-petroleo">Mensagem</label>
            <textarea rows={5} className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-[var(--conexao)]" />
          </div>
          <button type="submit" className="btn-primary w-full">Enviar mensagem</button>
        </form>
      </section>
    </Layout>
  );
}
