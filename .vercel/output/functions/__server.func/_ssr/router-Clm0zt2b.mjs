import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { j as jsxRuntimeExports } from "../_libs/react.mjs";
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
const appCss = "/assets/styles-CykTmxcs.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SerTão Conectado — Núcleo de Redes Comunitárias" },
      { name: "description", content: "Projeto de extensão voltado à inclusão digital, conectividade significativa e fortalecimento de redes comunitárias no Sertão Pernambucano." },
      { name: "author", content: "GPRO / IFSertãoPE" },
      { property: "og:title", content: "SerTão Conectado — Núcleo de Redes Comunitárias" },
      { property: "og:description", content: "Inclusão digital, conectividade significativa e redes comunitárias no Sertão Pernambucano." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$7 = () => import("./sobre-ekeQXIt5.mjs");
const Route$8 = createFileRoute("/sobre")({
  head: () => ({
    meta: [{
      title: "Sobre — SerTão Conectado"
    }, {
      name: "description",
      content: "Conheça o SerTão Conectado: missão, visão, valores e atuação no Sertão Pernambucano."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const BASE_URL = "";
const paths = ["/", "/sobre", "/materiais", "/eventos", "/premiacoes", "/equipe", "/blog", "/contato"];
const Route$7 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...paths.map((p) => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`),
          `</urlset>`
        ].join("\n");
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      }
    }
  }
});
const $$splitComponentImporter$6 = () => import("./premiacoes-CB2ZOyb8.mjs");
const Route$6 = createFileRoute("/premiacoes")({
  head: () => ({
    meta: [{
      title: "Premiações e Reconhecimentos — SerTão Conectado"
    }, {
      name: "description",
      content: "Reconhecimentos do projeto SerTão Conectado, incluindo a JINCE/JID 2025."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./materiais-CDGSbx78.mjs");
const Route$5 = createFileRoute("/materiais")({
  head: () => ({
    meta: [{
      title: "Materiais — SerTão Conectado"
    }, {
      name: "description",
      content: "Ebooks, HQs, podcasts e vídeos sobre redes comunitárias e inclusão digital."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./eventos-w-9QbviY.mjs");
const Route$4 = createFileRoute("/eventos")({
  head: () => ({
    meta: [{
      title: "Eventos e Participações — SerTão Conectado"
    }, {
      name: "description",
      content: "Hacka Sertão, Sertão Maker, oficinas e cursos do SerTão Conectado."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./equipe-C09GC86T.mjs");
const Route$3 = createFileRoute("/equipe")({
  head: () => ({
    meta: [{
      title: "Equipe — SerTão Conectado"
    }, {
      name: "description",
      content: "Conheça a equipe de docentes, pesquisadores e bolsistas do SerTão Conectado."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./contato-CBCGa3ol.mjs");
const Route$2 = createFileRoute("/contato")({
  head: () => ({
    meta: [{
      title: "Contato — SerTão Conectado"
    }, {
      name: "description",
      content: "Entre em contato com o SerTão Conectado."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./blog-D19VWSzD.mjs");
const Route$1 = createFileRoute("/blog")({
  head: () => ({
    meta: [{
      title: "Blog — SerTão Conectado"
    }, {
      name: "description",
      content: "Publicações sobre redes comunitárias, inclusão digital e conectividade significativa."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-B3uLClqQ.mjs");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "SerTão Conectado — Núcleo de Redes Comunitárias"
    }, {
      name: "description",
      content: "Inclusão digital, conectividade significativa e redes comunitárias no Sertão Pernambucano."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SobreRoute = Route$8.update({
  id: "/sobre",
  path: "/sobre",
  getParentRoute: () => Route$9
});
const SitemapDotxmlRoute = Route$7.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$9
});
const PremiacoesRoute = Route$6.update({
  id: "/premiacoes",
  path: "/premiacoes",
  getParentRoute: () => Route$9
});
const MateriaisRoute = Route$5.update({
  id: "/materiais",
  path: "/materiais",
  getParentRoute: () => Route$9
});
const EventosRoute = Route$4.update({
  id: "/eventos",
  path: "/eventos",
  getParentRoute: () => Route$9
});
const EquipeRoute = Route$3.update({
  id: "/equipe",
  path: "/equipe",
  getParentRoute: () => Route$9
});
const ContatoRoute = Route$2.update({
  id: "/contato",
  path: "/contato",
  getParentRoute: () => Route$9
});
const BlogRoute = Route$1.update({
  id: "/blog",
  path: "/blog",
  getParentRoute: () => Route$9
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const rootRouteChildren = {
  IndexRoute,
  BlogRoute,
  ContatoRoute,
  EquipeRoute,
  EventosRoute,
  MateriaisRoute,
  PremiacoesRoute,
  SitemapDotxmlRoute,
  SobreRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
