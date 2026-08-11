import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Mail, MapPin, ExternalLink } from "lucide-react";
import logo from "@/assets/logo-sertao.jpg";
import ifpe from "@/assets/apoio-ifpe.jpg";
import extensao from "@/assets/apoio-extensao.jpg";
import gpro from "@/assets/apoio-gpro.jpg";
import apc from "@/assets/apoio-apc.jpg";
import facepe from "@/assets/apoio-facepe.jpg";
import ibe from "@/assets/apoio-ibebrasil.jpg";

const apoios = [
  { src: ifpe, alt: "IFSertãoPE — Campus Salgueiro" },
  { src: extensao, alt: "Extensão em Ação" },
  { src: gpro, alt: "GPRO" },
  { src: apc, alt: "APC" },
  { src: facepe, alt: "FACEPE" },
  { src: ibe, alt: "IBEBrasil" },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-petroleo text-white/90">
      <div className="container-prose py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="SerTão Conectado" className="h-14 w-auto object-contain" width={256} height={56} />
            <div>
              <div className="font-display font-semibold text-white">SerTão Conectado</div>
              <div className="text-xs text-white/70">Núcleo de Redes Comunitárias</div>
            </div>
          </div>
          <p className="text-sm text-white/75 max-w-xs">
            Projeto de extensão vinculado ao Grupo de Pesquisa em Redes de Computadores, Otimização e Automação (GPRO).
          </p>
        </div>

        <div>
          <h4 className="text-white font-display text-sm uppercase tracking-wider mb-4">Contato</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 text-ocre shrink-0" />
              <a
                href="mailto:contato.sertaoconectado@gmail.com"
                className="hover:text-ocre break-all"
              >
                contato.sertaoconectado@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2"><Instagram size={16} className="mt-0.5 text-ocre" /> <a href="https://www.instagram.com/sertao__conectado" target="_blank" rel="noreferrer" className="hover:text-ocre">@sertao__conectado</a></li>
            <li className="flex items-start gap-2"><Youtube size={16} className="mt-0.5 text-ocre" /> <a href="https://www.youtube.com/@sertao_conectado" target="_blank" rel="noreferrer" className="hover:text-ocre">Canal do SerTão Conectado</a></li>
            <li className="flex items-start gap-2"><ExternalLink size={16} className="mt-0.5 text-ocre" /> <a href="https://www.gprolab.org/" target="_blank" rel="noreferrer" className="hover:text-ocre">gprolab.org</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display text-sm uppercase tracking-wider mb-4">Localização</h4>
          <p className="flex items-start gap-2 text-sm text-white/85">
            <MapPin size={16} className="mt-0.5 text-ocre shrink-0" />
            <span>
              IFSertãoPE — Campus Salgueiro
              <br />
              BR-232, Km 504, sentido Recife
              <br />
              Zona Rural — Salgueiro/PE — CEP 56000-000
            </span>
          </p>
          {/* <div className="mt-6 flex gap-3">
            <Link to="/contato" className="btn-primary !py-2 !px-4 text-xs">Fale conosco</Link>
          </div> */}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-prose py-8">
          <div className="text-xs uppercase tracking-widest text-white/60 mb-4">Apoio e parcerias</div>
          <div className="flex flex-wrap items-center gap-6">
            {apoios.map((a) => (
              <div key={a.alt} className="bg-white/95 rounded-md px-3 py-2 flex items-center justify-center h-14">
                <img src={a.src} alt={a.alt} className="max-h-10 w-auto object-contain" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-prose py-5 text-xs text-white/60 flex flex-wrap items-center justify-between gap-2">
          <span>© 2026 SerTão Conectado. Todos os direitos reservados.</span>
          
        </div>
      </div>
    </footer>
  );
}
