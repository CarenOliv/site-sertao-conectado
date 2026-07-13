import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Layout } from "./Layout-D-YmML5L.mjs";
import { e as ebookCapa, h as hqCapa } from "./hq-capa-DhZM67Ki.mjs";
import { B as BookOpen, S as Sparkles, R as Radio, Y as Youtube } from "../_libs/lucide-react.mjs";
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
const futuros = ["Novos ebooks", "Cartilhas", "Vídeos educativos", "Oficinas gravadas", "Cursos livres", "Materiais multimídia"];
function MateriaisPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-petroleo text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow !bg-white/15 !text-white/90", children: "Materiais disponíveis" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl", children: "Conhecimento aberto sobre redes comunitárias." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-white/85 max-w-2xl", children: "Ebooks, HQs, podcast e vídeos pensados para comunidades, educadores e pesquisadores." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "section-pad container-prose grid md:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "card-soft overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ebookCapa, alt: "Ebook", className: "w-full aspect-[16/10] object-cover", loading: "lazy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-semibold uppercase tracking-wider text-ocre flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 }),
            " Ebook"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-xl font-semibold", children: "Internet Comunitária na Prática" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", children: "Guia técnico e didático sobre planejamento, instalação e configuração de equipamentos para redes comunitárias — voltado a quem está dando os primeiros passos em conectividade compartilhada." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "card-soft overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: hqCapa, alt: "HQ ANATEL", className: "w-full aspect-[16/10] object-cover", loading: "lazy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-semibold uppercase tracking-wider text-ocre flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 14 }),
            " HQ educativa — ANATEL"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-xl font-semibold", children: "Redes Comunitárias de Internet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", children: "História em quadrinhos produzida em parceria com a ANATEL para auxiliar comunidades interessadas em construir uma Rede Comunitária, em linguagem acessível e visual." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "card-soft p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-petroleo text-white flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { size: 22 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-ocre", children: "Podcast" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-xl font-semibold", children: "Podcast SerTão Conectado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", children: "Conversas com especialistas, pesquisadores e lideranças comunitárias sobre conectividade, tecnologia e território." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://www.youtube.com/@gprolab", target: "_blank", rel: "noreferrer", className: "btn-ghost mt-5 text-sm", children: "Ouvir no YouTube" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "card-soft p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-petroleo text-white flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { size: 22 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-ocre", children: "Vídeos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-xl font-semibold", children: "Configuração de equipamentos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", children: "Tutoriais práticos demonstrando a configuração dos equipamentos utilizados em redes comunitárias." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://www.youtube.com/@gprolab", target: "_blank", rel: "noreferrer", className: "btn-ghost mt-5 text-sm", children: "Assistir no YouTube" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad bg-white border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose text-center max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", children: "Em produção" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-3xl font-bold", children: "Futuros materiais" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3", children: "A biblioteca está em expansão contínua. Em breve, novos formatos e conteúdos:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7 flex flex-wrap justify-center gap-2", children: futuros.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-4 py-2 rounded-full bg-secondary text-petroleo text-sm font-medium border border-border", children: f }, f)) })
    ] }) })
  ] });
}
export {
  MateriaisPage as component
};
