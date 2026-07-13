import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Layout } from "./Layout-D-YmML5L.mjs";
import { E as ExternalLink, L as Linkedin } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const team = [{
  nome: "Prof. Dr. Marcelo Anderson Batista dos Santos",
  role: "Coordenador",
  desc: "Lidera o GPRO/CNPq e coordena o primeiro Núcleo de Extensão em Redes Comunitárias do Brasil. Docente do IFSertãoPE e doutor em Ciência da Computação pela UFPE."
}, {
  nome: "Yanne Pereira de Andrade Santos",
  role: "Coord. Lab. Maker",
  desc: "Coordena o Laboratório Maker do IFSertãoPE — Campus Salgueiro. Arquiteta e urbanista, educadora e artista visual, une o técnico e o sensível em projetos de arte, cidade e educação."
}, {
  nome: "Alanny Barbosa Cavalcante",
  role: "Bolsista — Pesquisadora",
  desc: "Pesquisadora do GPRO e bolsista do projeto. Graduanda em Sistemas para Internet."
}, {
  nome: "Caren Beatriz Silva Oliveira",
  role: "Bolsista — Pesquisadora",
  desc: "Pesquisadora do GPRO e bolsista do projeto. Graduanda em Sistemas para Internet."
}, {
  nome: "Isaías Robson Pereira Gomes",
  role: "Bolsista — Pesquisador",
  desc: "Pesquisador do GPRO e bolsista do projeto. Graduando em Sistemas para Internet."
}, {
  nome: "Maria Valéria Nunes Matias",
  role: "Voluntária — Pesquisadora",
  desc: "Pesquisadora do GPRO e voluntária do projeto. Graduanda em Sistemas para Internet."
}, {
  nome: "Ingrid Gabrielly Pereira Matias",
  role: "Voluntária — Pesquisadora",
  desc: "Pesquisadora do GPRO e voluntária do projeto. Graduanda em Sistemas para Internet."
}, {
  nome: "Ana Beatriz Rodrigues de Oliveira",
  role: "Voluntária — Pesquisadora",
  desc: "Pesquisadora do GPRO e voluntária do projeto. Graduanda em Sistemas para Internet."
}];
function initials(name) {
  const parts = name.replace(/Prof\.?|Dr\.?|Dra\.?/gi, "").trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}
function EquipePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-petroleo text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow !bg-white/15 !text-white/90", children: "Equipe" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl", children: "Quem faz o SerTão Conectado acontecer." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-white/85 max-w-2xl", children: "Docentes, pesquisadores, bolsistas e voluntários do GPRO / IFSertãoPE." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad container-prose grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: team.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "card-soft p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-full bg-gradient-to-br from-petroleo to-conexao text-white font-semibold flex items-center justify-center text-lg", children: initials(m.nome) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider font-semibold text-ocre", children: m.role }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-petroleo leading-tight mt-1", children: m.nome })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm", children: m.desc }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "inline-flex items-center gap-1 hover:text-conexao", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 13 }),
          " Lattes"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "inline-flex items-center gap-1 hover:text-conexao", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { size: 13 }),
          " LinkedIn"
        ] })
      ] })
    ] }, m.nome)) })
  ] });
}
export {
  EquipePage as component
};
