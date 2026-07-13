import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Layout } from "./Layout-D-YmML5L.mjs";
import { N as Newspaper, d as ArrowRight } from "../_libs/lucide-react.mjs";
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
const posts = [{
  tag: "Artigo",
  title: "Redes Comunitárias e inclusão digital no semiárido",
  desc: "Como modelos colaborativos de conectividade transformam territórios historicamente desatendidos pelos provedores tradicionais.",
  date: "12 Mai 2026"
}, {
  tag: "Conceito",
  title: "Conectividade significativa: por que ela importa?",
  desc: "Para além do acesso: dispositivos adequados, habilidades digitais, qualidade da conexão e relevância dos conteúdos.",
  date: "02 Mai 2026"
}, {
  tag: "Técnico",
  title: "Como funcionam as Redes Comunitárias?",
  desc: "Topologias, equipamentos, frequências e governança — uma introdução prática para quem está começando.",
  date: "20 Abr 2026"
}, {
  tag: "Formação",
  title: "Formação tecnológica e autonomia comunitária",
  desc: "O papel da educação técnica no protagonismo das comunidades sobre suas próprias redes e dados.",
  date: "08 Abr 2026"
}];
function BlogPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-petroleo text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow !bg-white/15 !text-white/90", children: "Blog & notícias" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl", children: "Reflexões, pesquisas e bastidores do projeto." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad container-prose grid md:grid-cols-2 gap-6", children: posts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "card-soft p-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-conexao", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Newspaper, { size: 13 }),
          " ",
          p.tag
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: p.date })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-xl font-semibold", children: p.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", children: p.desc }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "mt-5 inline-flex items-center gap-2 text-conexao font-semibold text-sm hover:gap-3 transition-all", children: [
        "Ler artigo ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 15 })
      ] })
    ] }, p.title)) })
  ] });
}
export {
  BlogPage as component
};
