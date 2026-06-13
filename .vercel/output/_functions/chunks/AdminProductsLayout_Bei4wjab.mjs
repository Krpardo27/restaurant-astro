import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { aW as maybeRenderHead, a6 as addAttribute, ba as renderTemplate, b7 as renderSlot } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { a as $$Picture } from './_astro_assets_DGgKnAP4.mjs';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { $ as $$AdminLayout } from './AdminLayout_CvReBNyJ.mjs';
import 'clsx';
import { C as CategoriesSchema } from './index_tBljCNSy.mjs';
import { a as currentPage } from './index_BsAxfkvO.mjs';

const $$ProductsTable = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$ProductsTable;
  const { products } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<tbody class="divide-y divide-slate-100 bg-white"> ${products.map((product) => renderTemplate`<tr class="group transition-all duration-200 hover:bg-slate-50"> <td class="px-2 py-4"> <div class="flex items-center gap-4"> ${renderComponent($$result, "Picture", $$Picture, { "src": product.featured_images.medium.url, "alt": `Imagen del Producto ${product.title.rendered}`, "width": product.featured_images.medium.width, "height": product.featured_images.medium.height, "formats": ["avif", "webp"], "class": "size-20 rounded-2xl object-cover ring-1 ring-slate-200 transition-transform duration-200 group-hover:scale-105" })} <div class="min-w-0"> <h3 class="truncate text-sm font-semibold text-slate-900"> ${product.title.rendered} </h3> <p class="mt-1 text-xs text-slate-500">ID #${product.id}</p> </div> </div> </td> <td class="px-6 py-4"> <a${addAttribute(`/admin/products/${product.restaurant_category.slug}`, "href")} class="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"> ${product.restaurant_category.name} </a> </td> <td class="px-6 py-4 text-right"> ${renderComponent($$result, "ProductMenu", null, { "client:only": "react", "name": product.title.rendered, "id": product.id, "client:component-hydration": "only", "client:component-path": "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/products/ProductMenu", "client:component-export": "default" })} </td> </tr>`)} </tbody>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/products/ProductsTable.astro", void 0);

const $$Pagination = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Pagination;
  const { page, totalPages } = Astro2.props;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const { pathname } = Astro2.url;
  return renderTemplate`${maybeRenderHead()}<nav class="mt-10 flex justify-center"> <div class="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"> ${page > 1 && renderTemplate`<a${addAttribute(`${pathname}?page=${page - 1}`, "href")} aria-label="Página anterior" class="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"> ${renderComponent($$result, "LuChevronLeft", LuChevronLeft, { "className": "size-4" })} </a>`} ${pages.map((currentPage) => renderTemplate`<a${addAttribute(`${pathname}?page=${currentPage}`, "href")}${addAttribute([
    "flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-medium transition-all duration-200",
    page === currentPage ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  ], "class:list")}> ${currentPage} </a>`)} ${page < totalPages && renderTemplate`<a${addAttribute(`${pathname}?page=${page + 1}`, "href")} aria-label="Página siguiente" class="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"> ${renderComponent($$result, "LuChevronRight", LuChevronRight, { "className": "size-4" })} </a>`} </div> </nav>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/Pagination.astro", void 0);

const $$CategoriesList = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$CategoriesList;
  const res = await fetch(
    `${undefined                       }/restaurant_categories?acf_format=standard`
  );
  const json = await res.json();
  const categories = CategoriesSchema.parse(json);
  const { category } = Astro2.params;
  return renderTemplate`${maybeRenderHead()}<div class="mb-8"> <h2 class="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
Categorías
</h2> <nav class="flex flex-wrap gap-3"> <a href="/admin/products"${addAttribute([
    "rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200",
    !category ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-500/20" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-600"
  ], "class:list")}>
Todos los productos
</a> ${categories.map((cat) => renderTemplate`<a${addAttribute(`/admin/products/${cat.slug}`, "href")}${addAttribute([
    "rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200",
    currentPage(cat.slug, category) ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-500/20" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-600"
  ], "class:list")}> ${cat.name} </a>`)} </nav> </div>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/CategoriesList.astro", void 0);

const $$AdminProductsLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$AdminProductsLayout;
  const { title, page, totalPages } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": title }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "CategoriesList", $$CategoriesList, {})} ${renderSlot($$result2, $$slots["before-products-table"])} ${maybeRenderHead()}<div class="px-4 sm:px-6 lg:px-8 mt-20 max-w-6xl mx-auto shadow-2xl"> <div class="mt-8 flow-root"> <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8"> <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8 bg-white p-5"> <table class="min-w-full divide-y divide-gray-300"> <thead> <tr> <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">
Imagen
</th> <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">
Producto
</th> <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
Categoría
</th> <th scope="col" class="relative py-3.5 pl-3 pr-4 sm:pr-0"> <span class="sr-only">Acciones</span> </th> </tr> </thead> ${renderSlot($$result2, $$slots["default"])} </table> </div> </div> </div> </div> ${totalPages > 1 && renderTemplate`${renderComponent($$result2, "Pagination", $$Pagination, { "page": page, "totalPages": totalPages })}`}${renderComponent($$result2, "DeleteProductModal", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "@/components/admin/products/DeleteProductModal", "client:component-export": "default" })} ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/layouts/AdminProductsLayout.astro", void 0);

export { $$AdminProductsLayout as $, $$ProductsTable as a };
