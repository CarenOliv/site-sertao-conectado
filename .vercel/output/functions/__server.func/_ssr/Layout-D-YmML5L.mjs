import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { X, M as Menu, a as Mail, I as Instagram, Y as Youtube, E as ExternalLink, b as MapPin } from "../_libs/lucide-react.mjs";
const logo$1 = "/assets/logo-sertao-BkKoGGw2.png";
const links = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/materiais", label: "Materiais" },
  { to: "/eventos", label: "Eventos" },
  { to: "/premiacoes", label: "Premiações" },
  { to: "/equipe", label: "Equipe" },
  { to: "/blog", label: "Blog" }
];
function Header() {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-50 backdrop-blur bg-[color-mix(in_oklab,var(--sertao-bg)_85%,transparent)] border-b border-[color-mix(in_oklab,var(--petroleo)_8%,transparent)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose flex items-center justify-between py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo$1, alt: "SerTão Conectado", className: "h-14 w-auto object-contain", width: 256, height: 56 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "leading-tight" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: l.to,
          className: "px-3 py-2 text-sm font-medium text-petroleo/80 hover:text-conexao rounded-full transition-colors",
          activeProps: { className: "px-3 py-2 text-sm font-semibold text-conexao bg-[color-mix(in_oklab,var(--conexao)_10%,transparent)] rounded-full" },
          activeOptions: { exact: l.to === "/" },
          children: l.label
        },
        l.to
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(!open), className: "lg:hidden p-2 text-petroleo", "aria-label": "Menu", children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 22 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 22 }) })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden border-t border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-3 flex flex-col", children: [
      links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: l.to, onClick: () => setOpen(false), className: "py-2.5 text-petroleo font-medium", children: l.label }, l.to)),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contato", onClick: () => setOpen(false), className: "btn-primary mt-3 self-start text-sm", children: "Contato" })
    ] }) })
  ] });
}
const logo = "/assets/logo-sertao-abC-Q3qH.jpg";
const ifpe = "/assets/apoio-ifpe-Bk_d54RA.jpg";
const extensao = "/assets/apoio-extensao-B7WbIQv9.jpg";
const gpro = "/assets/apoio-gpro-B4IgOtoB.jpg";
const apc = "/assets/apoio-apc-BPsdZ59T.jpg";
const facepe = "/assets/apoio-facepe-803WEbO9.jpg";
const ibe = "/assets/apoio-ibebrasil-CJmh3HFJ.jpg";
const apoios = [
  { src: ifpe, alt: "IFSertãoPE — Campus Salgueiro" },
  { src: extensao, alt: "Extensão em Ação" },
  { src: gpro, alt: "GPRO" },
  { src: apc, alt: "APC" },
  { src: facepe, alt: "FACEPE" },
  { src: ibe, alt: "IBEBrasil" }
];
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-16 bg-petroleo text-white/90", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-14 grid gap-10 md:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "SerTão Conectado", className: "h-14 w-auto object-contain", width: 256, height: 56 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-white", children: "SerTão Conectado" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/70", children: "Núcleo de Redes Comunitárias" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/75 max-w-xs", children: "Projeto de extensão vinculado ao Grupo de Pesquisa em Redes de Computadores, Otimização e Automação (GPRO)." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-white font-display text-sm uppercase tracking-wider mb-4", children: "Contato" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16, className: "mt-0.5 text-ocre" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "contato@sertaoconectado.org" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 16, className: "mt-0.5 text-ocre" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://www.instagram.com/sertao__conectado", target: "_blank", rel: "noreferrer", className: "hover:text-ocre", children: "@sertao__conectado" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { size: 16, className: "mt-0.5 text-ocre" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://www.youtube.com/@gprolab", target: "_blank", rel: "noreferrer", className: "hover:text-ocre", children: "YouTube GPRO" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 16, className: "mt-0.5 text-ocre" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://www.gprolab.org/", target: "_blank", rel: "noreferrer", className: "hover:text-ocre", children: "gprolab.org" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-white font-display text-sm uppercase tracking-wider mb-4", children: "Localização" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-start gap-2 text-sm text-white/85", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "mt-0.5 text-ocre shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "IFSertãoPE — Campus Salgueiro",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "BR 232, Km 504, sentido Recife",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "Zona Rural, Petrolina/PE — 56300-000"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-white/60 mb-4", children: "Apoio e parcerias" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-6", children: apoios.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white/95 rounded-md px-3 py-2 flex items-center justify-center h-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: a.src, alt: a.alt, className: "max-h-10 w-auto object-contain", loading: "lazy" }) }, a.alt)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-5 text-xs text-white/60 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "© 2026 SerTão Conectado. Todos os direitos reservados." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Feito no Sertão Pernambucano." })
    ] }) })
  ] });
}
function Layout({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  Layout as L
};
