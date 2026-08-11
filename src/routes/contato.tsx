import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Mail, MapPin, Instagram, Youtube } from "lucide-react";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — SerTão Conectado" },
      {
        name: "description",
        content: "Entre em contato com o SerTão Conectado.",
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <Layout>
      <header className="bg-petroleo text-white">
        <div className="container-prose py-20">
          <span className="eyebrow !bg-white/15 !text-white/90">
            Contato
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl">
            Vamos conversar?
          </h1>

          <p className="mt-5 text-white/85 max-w-2xl">
            Parcerias, pesquisa, oficinas, imprensa — fale com a equipe do
            SerTão Conectado.
          </p>
        </div>
      </header>

      <section className="section-pad container-prose">
        <div className="card-soft p-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold">Canais de contato</h2>

          <p className="mt-2 mb-7 text-muted-foreground">
            Entre em contato com a equipe por um dos canais abaixo.
          </p>

          <div className="space-y-6">
            <a
              href="mailto:contato.sertaoconectado@gmail.com"
              className="flex items-start gap-3 hover:text-conexao"
            >
              <Mail className="text-ocre mt-0.5 shrink-0" size={20} />

              <div>
                <div className="font-semibold text-petroleo">E-mail</div>
                <div className="text-sm break-all">
                  contato.sertaoconectado@gmail.com
                </div>
              </div>
            </a>

            <a
              href="https://www.instagram.com/sertao__conectado"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 hover:text-conexao"
            >
              <Instagram className="text-ocre mt-0.5 shrink-0" size={20} />

              <div>
                <div className="font-semibold text-petroleo">Instagram</div>
                <div className="text-sm">@sertao__conectado</div>
              </div>
            </a>

            <a
              href="https://www.youtube.com/@sertao_conectado"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 hover:text-conexao"
            >
              <Youtube className="text-ocre mt-0.5 shrink-0" size={20} />

              <div>
                <div className="font-semibold text-petroleo">YouTube</div>
                <div className="text-sm">Canal SerTão Conectado</div>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <MapPin className="text-ocre mt-0.5 shrink-0" size={20} />

              <div>
                <div className="font-semibold text-petroleo">Endereço</div>

                <div className="text-sm">
                  IFSertãoPE — Campus Salgueiro
                  <br />
                  BR-232, Km 504, sentido Recife
                  <br />
                  Zona Rural — Salgueiro/PE — CEP 56000-000
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}