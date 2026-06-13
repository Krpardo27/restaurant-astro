import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { ba as renderTemplate, aW as maybeRenderHead } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { $ as $$Image } from './_astro_assets_DGgKnAP4.mjs';
import { $ as $$Layout, L as Logo } from './Layout_CIAGVnhn.mjs';

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Página no Encontrada - 404" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="min-h-screen bg-[#faf6f0] flex flex-col items-center justify-center p-6 text-center selection:bg-amber-200"> <div class="max-w-md w-full space-y-10 flex flex-col items-center"> <div class="w-24 h-auto opacity-80 hover:opacity-100 transition-opacity"> ${renderComponent($$result2, "Image", $$Image, { "src": Logo, "alt": "Logo Cafetería", "class": "w-full h-auto" })} </div> <div class="space-y-3"> <h1 class="text-3xl font-serif font-bold text-stone-800">
¡Ups! Café derramado
</h1> <p class="text-stone-600 text-balance leading-relaxed">
La página que buscas no está en nuestro menú o se ha enfriado por completo. Tal vez el barista se equivocó de orden.
</p> </div> <div class="flex items-center justify-center space-x-2 w-1/3 opacity-40"> <div class="h-[1px] bg-stone-400 flex-1"></div> <div class="w-1.5 h-1.5 rounded-full bg-amber-700"></div> <div class="h-[1px] bg-stone-400 flex-1"></div> </div> <div class="w-full pt-2 flex flex-col sm:flex-row gap-3 justify-center"> <a href="/" class="inline-flex justify-center items-center px-6 py-3 rounded-full bg-amber-800 text-amber-50 font-medium hover:bg-amber-900 shadow-sm transition-colors text-sm">
Volver al Inicio
</a> </div> </div> </main> ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/404.astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$404,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
