import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { aW as maybeRenderHead, ba as renderTemplate, bk as unescapeHTML, a6 as addAttribute, b7 as renderSlot } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { a as $$Picture } from './_astro_assets_DGgKnAP4.mjs';
import { t as toLowerFirstChar, b as formatPrice } from './index_BsAxfkvO.mjs';
import { a as ProductsSchema, C as CategoriesSchema } from './index_tBljCNSy.mjs';
import 'clsx';
import { r as renderScript } from './script_CSkpclPe.mjs';
import { L as Logo, $ as $$Layout } from './Layout_CIAGVnhn.mjs';

const $$PriceVariants = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$PriceVariants;
  const { product } = Astro2.props;
  const keys = ["small", "medium", "large"];
  return renderTemplate`${maybeRenderHead()}<div class="mt-5 space-y-5"> ${keys.map((key) => {
    const variant = product.acf[key];
    return renderTemplate`<dl class="flex justify-between items-center text-lg font-bold"> <dt class="text-xl uppercase">${toLowerFirstChar(variant.size)}:</dt> <dd class="flex items-center gap-5"> <span class="font-black text-amber-400 text-3xl"> ${formatPrice(variant.price)} </span> ${renderComponent($$result, "AddProductVariantButton", null, { "client:only": "react", "product": {
      id: product.id,
      name: product.title.rendered,
      price: variant.price,
      size: variant.size
    }, "client:component-hydration": "only", "client:component-path": "C:/Users/kpard/Desktop/restaurant-astro/src/components/products/AddProductVariantButton", "client:component-export": "default" })} </dd> </dl>`;
  })} </div>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/products/PriceVariants.astro", void 0);

const $$ProductCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$ProductCard;
  const { product } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="border border-gray-200"> ${renderComponent($$result, "Picture", $$Picture, { "src": product.featured_images.full.url, "alt": product.title.rendered, "width": product.featured_images.full.width, "height": product.featured_images.full.height, "formats": ["avif", "webp", "jpeg"] })} <div class="p-5"> ${product.restaurant_category && renderTemplate`<span class="text-xs font-bold uppercase tracking-wider text-amber-500 block mb-1"> ${product.restaurant_category.name} </span>`} <h3 class="text-xl font-black h-20">${unescapeHTML(product.title.rendered)}</h3> ${product.acf.variable_price ? renderTemplate`${renderComponent($$result, "PriceVariants", $$PriceVariants, { "product": product })}` : renderTemplate`<p class="mt-2 font-black text-amber-400 text-4xl"> ${formatPrice(product.acf.price)} </p>
        ${renderComponent($$result, "AddProductButton", null, { "client:only": "react", "product": {
    id: product.id,
    name: product.title.rendered,
    price: product.acf.price
  }, "client:component-hydration": "only", "client:component-path": "C:/Users/kpard/Desktop/restaurant-astro/src/components/products/AddProductButton", "client:component-export": "default" })}`} </div> </div>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/products/ProductCard.astro", void 0);

const $$ProductsGrid = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$ProductsGrid;
  const { category } = Astro2.params;
  const url = `${undefined                       }/restaurant_products?restaurant_category_slug=${category}&per_page=20`;
  const res = await fetch(url);
  const json = await res.json();
  const products = ProductsSchema.parse(json);
  return renderTemplate`${maybeRenderHead()}<div class="flex justify-between items-center"> <h1 class="text-3xl my-10 font-bold text-gray-900">
Elige y personaliza tu Pedido a continuación
</h1> ${renderComponent($$result, "ShowOrderButton", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "C:/Users/kpard/Desktop/restaurant-astro/src/components/order/ShowOrderButton", "client:component-export": "default" })} </div> <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 items-stretch"> ${products.map((product) => renderTemplate`${renderComponent($$result, "ProductCard", $$ProductCard, { "product": product })}`)} </div>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/products/ProductsGrid.astro", void 0);

const $$ClientRouter = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$ClientRouter;
  const { fallback = "animate" } = Astro2.props;
  return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>${renderScript($$result, "C:/Users/kpard/Desktop/restaurant-astro/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/node_modules/astro/components/ClientRouter.astro", void 0);

const $$CategoryCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$CategoryCard;
  const { category } = Astro2.props;
  const currentCategory = () => category.slug === Astro2.params.category;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(`${currentCategory() ? "bg-amber-400" : ""} flex items-center gap-3 p-3 border-t border-gray-200 last-of-type:border-b cursor-pointer hover:bg-gray-100 transition-colors`, "class")}> ${renderComponent($$result, "Picture", $$Picture, { "src": category.acf.icon, "alt": `Imagen de categoria ${category.name}`, "width": 300, "height": 300, "class": "w-20 h-20" })} <a${addAttribute(`/order/${category.slug}`, "href")} class="text-lg text-gray-800 font-bold"> ${category.name} </a> </div>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/categories/CategoryCard.astro", void 0);

const $$CategoriesSidebar = createComponent(async ($$result, $$props, $$slots) => {
  const res = await fetch(`${undefined                       }/restaurant_categories?acf_format=standard`);
  const json = await res.json();
  const categories = CategoriesSchema.parse(json);
  return renderTemplate`${maybeRenderHead()}<aside class="md:w-80 md:h-screen border-r border-gray-200"> <div class="flex justify-center p-5"> ${renderComponent($$result, "Logo", Logo, {})} </div> ${categories.map((category) => renderTemplate`${renderComponent($$result, "CategoryCard", $$CategoryCard, { "category": category })}`)} </aside>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/categories/CategoriesSidebar.astro", void 0);

const $$OrderLayout = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "ClientRouter", $$ClientRouter, {})} ${renderComponent($$result, "Layout", $$Layout, { "title": "Quiosco de Pedidos" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="md:flex"> ${renderComponent($$result2, "CategoriesSidebar", $$CategoriesSidebar, {})} <main class="md:flex-1 md:h-screen md:overflow-y-scroll p-5"> ${renderSlot($$result2, $$slots["default"])} </main> ${renderComponent($$result2, "OrderDrawer", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "@/components/order/OrderDrawer", "client:component-export": "default" })} </div> ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/layouts/OrderLayout.astro", void 0);

const $$category = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "OrderLayout", $$OrderLayout, {}, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ProductsGrid", $$ProductsGrid, {})} ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/order/[category].astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/order/[category].astro";
const $$url = "/order/[category]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$category,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
