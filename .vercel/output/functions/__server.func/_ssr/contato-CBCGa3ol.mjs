import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Layout } from "./Layout-D-YmML5L.mjs";
import { a as Mail, I as Instagram, Y as Youtube, b as MapPin } from "../_libs/lucide-react.mjs";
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
function ContatoPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-petroleo text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-prose py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow !bg-white/15 !text-white/90", children: "Contato" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-4xl md:text-5xl font-bold !text-white max-w-3xl", children: "Vamos conversar?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-white/85 max-w-2xl", children: "Parcerias, pesquisa, oficinas, imprensa — fale com a equipe do SerTão Conectado." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "section-pad container-prose grid md:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-soft p-8 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold", children: "Canais" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "mailto:contato@sertaoconectado.org", className: "flex items-start gap-3 hover:text-conexao", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "text-ocre mt-0.5", size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-petroleo", children: "E-mail" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: "contato@sertaoconectado.org" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://www.instagram.com/sertao__conectado", target: "_blank", rel: "noreferrer", className: "flex items-start gap-3 hover:text-conexao", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "text-ocre mt-0.5", size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-petroleo", children: "Instagram" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: "@sertao__conectado" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://www.youtube.com/@gprolab", target: "_blank", rel: "noreferrer", className: "flex items-start gap-3 hover:text-conexao", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "text-ocre mt-0.5", size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-petroleo", children: "YouTube" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: "Canal GPRO" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "text-ocre mt-0.5", size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-petroleo", children: "Endereço" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
              "IFSertãoPE — Campus Salgueiro",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "BR 232, Km 504, sentido Recife",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "Zona Rural — Petrolina/PE — 56300-000"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "card-soft p-8 space-y-4", onSubmit: (e) => e.preventDefault(), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold", children: "Envie uma mensagem" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-semibold text-petroleo", children: "Nome" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-[var(--conexao)]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-semibold text-petroleo", children: "E-mail" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", className: "mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-[var(--conexao)]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-semibold text-petroleo", children: "Mensagem" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 5, className: "mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:ring-2 focus:ring-[var(--conexao)]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-primary w-full", children: "Enviar mensagem" })
      ] })
    ] })
  ] });
}
export {
  ContatoPage as component
};
