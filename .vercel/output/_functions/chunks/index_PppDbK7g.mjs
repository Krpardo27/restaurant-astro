import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { ba as renderTemplate, aW as maybeRenderHead } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { $ as $$AdminProductsLayout, a as $$ProductsTable } from './AdminProductsLayout_Bei4wjab.mjs';
import { a as ProductsSchema } from './index_tBljCNSy.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Index;
  const PRODUCTS_PER_PAGE = 10;
  const PAGE = Astro2.url.searchParams.get("page") ?? "1";
  const res = await fetch(
    `${undefined                       }/restaurant_products?per_page=${PRODUCTS_PER_PAGE}&page=${PAGE}`
  );
  if (!res.ok) {
    return Astro2.redirect("/admin/products?page=1");
  }
  const data = await res.json();
  const products = ProductsSchema.parse(data);
  const totalPages = res.headers.get("X-WP-TotalPages");
  return renderTemplate`${renderComponent($$result, "AdminProductsLayout", $$AdminProductsLayout, { "title": "Administrar Productos", "page": +PAGE, "totalPages": +totalPages }, { "before-products-table": async ($$result2) => renderTemplate`${maybeRenderHead()}<div class="mt-10"> <a href="/admin/products/new" class="bg-amber-400 hover:bg-amber-500 transition-colors px-5 py-2 rounded font-bold">Nuevo Producto</a> </div>`, "default": async ($$result2) => renderTemplate`  ${renderComponent($$result2, "ProductsTable", $$ProductsTable, { "products": products })} ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/products/index.astro", void 0);
const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/products/index.astro";
const $$url = "/admin/products";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
