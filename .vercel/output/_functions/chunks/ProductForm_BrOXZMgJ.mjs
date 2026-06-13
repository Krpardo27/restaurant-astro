import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { aW as maybeRenderHead, a6 as addAttribute, ba as renderTemplate } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import 'clsx';
import { C as CategoriesSchema } from './index_tBljCNSy.mjs';

const $$CategoryField = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$CategoryField;
  const res = await fetch(
    `${undefined                       }/restaurant_categories?acf_format=standard`
  );
  const json = await res.json();
  const categories = CategoriesSchema.parse(json);
  const { currentCategory } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="col-span-full"> <label for="restaurant_category" class="block text-sm/6 font-medium text-gray-900">
Categoría Producto
</label> <div class="mt-2"> <select id="restaurant_category" name="restaurant_category" class="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"> <option value="">Selecciona</option> ${categories.map((category) => renderTemplate`<option${addAttribute(category.id, "value")}${addAttribute(currentCategory === category.id, "selected")}> ${category.name} </option>`)} </select> </div> </div>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/products/CategoryField.astro", void 0);

const $$ProductForm = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$ProductForm;
  const { product } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="space-y-12"> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-300 pb-12"> <div> <h2 class="text-base/7 font-semibold text-gray-900">Producto</h2> <p class="mt-1 text-sm/6 text-gray-600">
Añade información General del Producto
</p> </div> <div class="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6 md:col-span-2"> <div class="col-span-full"> <label for="title" class="block text-sm/6 font-medium text-gray-900">
Nombre del Producto
</label> <div class="mt-2"> <input id="title" name="title" type="text" class="w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" placeholder="Nombre del Producto"${addAttribute(product?.title.rendered, "value")}> </div> </div> ${renderComponent($$result, "UploadImage", null, { "client:only": "react", "label": "Imagen del Producto", "currentImage": product?.featured_images.full.url, "featuredMedia": product?.featured_media, "client:component-hydration": "only", "client:component-path": "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/UploadImage", "client:component-export": "default" })} ${renderComponent($$result, "CategoryField", $$CategoryField, { "currentCategory": product?.restaurant_category?.id })} </div> </div> <div class="grid grid-cols-1 gap-x-8 gap-y-10 border-b border-gray-900/10 pb-12 md:grid-cols-3"> <div> <h2 class="text-base/7 font-semibold text-gray-900">Precios</h2> <p class="mt-1 text-sm/6 text-gray-600">
Elige si el Producto tiene un Precio fijo o variable
</p> </div> ${renderComponent($$result, "VariablePriceCheck", null, { "client:only": "vue", "currentProduct": product?.acf, "client:component-hydration": "only", "client:component-path": "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/products/VariablePriceCheck.vue", "client:component-export": "default" })} </div> </div>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/products/ProductForm.astro", void 0);

export { $$ProductForm as $ };
