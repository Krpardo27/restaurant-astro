import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { aW as maybeRenderHead, ba as renderTemplate, b6 as renderHead, b7 as renderSlot } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import 'clsx';
/* empty css                 */

const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Header;
  const { subtitle } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<header class="min-h-72 relative pb-72"> <div class="inset-0 absolute bg-center bg-cover"></div> <div class="absolute inset-0 bg-black/60"></div> <div class="relative max-w-7xl mx-auto py-5"> <div class="flex flex-col items-center lg:flex-row lg:justify-between"></div> <h1 class="text-4xl font-black uppercase text-white text-center mt-12"> ${subtitle} </h1> </div> </header>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/ui/Header.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<footer> <h2>Footer</h2> </footer>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/ui/Footer.astro", void 0);

const $$MainLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$MainLayout;
  const { title, subtitle } = Astro2.props;
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Cafetería desde 1939: ${title}</title><link rel="icon" type="image/svg-xml" href="/favicon.svg">${renderHead()}</head> <body class="bg-coffee-100"> ${renderComponent($$result, "Header", $$Header, { "subtitle": subtitle })} <main class="bg-white p-20 max-w-7xl mx-auto lg:-mt-20 relative"> ${renderSlot($$result, $$slots["default"])} </main> ${renderComponent($$result, "Footer", $$Footer, {})} </body></html>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/layouts/MainLayout.astro", void 0);

const $$Home = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Inicio", "subtitle": "Disfruta de una deliciosa taza de café" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1 class="text-5xl">Inicio</h1>
a href="nosotros">Ir a nosotros
` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/home.astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/home.astro";
const $$url = "/home";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Home,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
