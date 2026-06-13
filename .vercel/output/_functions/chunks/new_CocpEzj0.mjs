import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { ba as renderTemplate, aW as maybeRenderHead } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { r as renderScript } from './script_CSkpclPe.mjs';
import { $ as $$ProductForm } from './ProductForm_BrOXZMgJ.mjs';
import { $ as $$AdminLayout } from './AdminLayout_CvReBNyJ.mjs';

const $$New = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Nuevo Producto" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<form class="mx-auto max-w-4xl"> ${renderComponent($$result2, "ProductForm", $$ProductForm, {})} <div class="mt-6 flex items-center justify-end gap-x-6"> <button type="submit" class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Crear Producto</button> </div> </form> ` })} ${renderScript($$result, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/products/new.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/products/new.astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/products/new.astro";
const $$url = "/admin/products/new";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$New,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
