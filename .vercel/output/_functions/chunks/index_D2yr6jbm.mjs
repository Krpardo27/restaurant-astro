import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import './params-and-props_BFBy1J_Y.mjs';
import 'clsx';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Index;
  return Astro2.redirect("/admin/orders/pending");
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/orders/index.astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/orders/index.astro";
const $$url = "/admin/orders";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
