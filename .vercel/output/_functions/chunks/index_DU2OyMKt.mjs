import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { ba as renderTemplate, aW as maybeRenderHead } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { r as renderScript } from './script_CSkpclPe.mjs';
import { $ as $$AuthLayout } from './AuthLayout_CJQRRJRo.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "AuthLayout", $$AuthLayout, { "title": "Comenzar Nueva Orden" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<button id="guest-login" class="border border-amber-400 hover:bg-amber-400 px-5 py-3 cursor-pointer rounded-lg mx-auto text-2xl uppercase font-black">
Presiona aquí
</button> ` })} ${renderScript($$result, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/index.astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
