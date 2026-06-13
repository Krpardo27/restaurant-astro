import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { ba as renderTemplate, aW as maybeRenderHead } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { $ as $$Layout, L as Logo } from './Layout_CIAGVnhn.mjs';

const $$Pickup = createComponent(($$result, $$props, $$slots) => {
  const title = "Últimas Órdenes Listas";
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="bg-amber-400 min-h-screen py-20"> <div class="max-w-5xl mx-auto p-20 shadow bg-white rounded-2xl space-y-10 flex flex-col items-center"> <h1 class="text-4xl font-black uppercase">Órdenes Listas</h1> ${renderComponent($$result2, "Logo", Logo, {})} ${renderComponent($$result2, "PickUpDisplay", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "@/components/order/PickUpDisplay", "client:component-export": "default" })} </div> </main> ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/pickup.astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/pickup.astro";
const $$url = "/pickup";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Pickup,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
