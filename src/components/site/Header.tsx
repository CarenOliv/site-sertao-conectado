import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-sertao.png";

const links = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/materiais", label: "Materiais" },
  { to: "/eventos", label: "Eventos" },
  { to: "/premiacoes", label: "Premiações" },
  { to: "/equipe", label: "Equipe" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-[color-mix(in_oklab,var(--sertao-bg)_85%,transparent)] border-b border-[color-mix(in_oklab,var(--petroleo)_8%,transparent)]">
      <div className="container-prose flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="SerTão Conectado"
            className="h-14 w-auto object-contain"
            width={256}
            height={56}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-3 py-2 text-sm font-medium text-petroleo/80 hover:text-conexao rounded-full transition-colors"
              activeProps={{
                className:
                  "px-3 py-2 text-sm font-semibold text-conexao bg-[color-mix(in_oklab,var(--conexao)_10%,transparent)] rounded-full",
              }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-petroleo"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-prose py-3 flex flex-col">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-petroleo font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}