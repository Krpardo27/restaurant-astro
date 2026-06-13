import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { aW as maybeRenderHead, ba as renderTemplate, b7 as renderSlot } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { $ as $$Layout, L as Logo } from './Layout_CIAGVnhn.mjs';
import 'clsx';
import { r as renderScript } from './script_CSkpclPe.mjs';

const $$LogoutButton = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<button class="bg-red-500 hover:bg-red-600 text-lg text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer rounded-xl" id="logout-button">Cerrar Sesión</button> ${renderScript($$result, "C:/Users/kpard/Desktop/restaurant-astro/src/components/ui/LogoutButton.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/ui/LogoutButton.astro", void 0);

const $$AdminLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$AdminLayout;
  const { title } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Panel de Administración: ${title}` }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="md:flex"> <aside class="md:w-[320px] md:h-screen bg-white border-r border-gray-200 flex flex-col p-5"> <div class="flex justify-center"> ${renderComponent($$result2, "Logo", Logo, {})} </div> ${renderComponent($$result2, "AdminSidebar", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "@/components/admin/AdminSidebar", "client:component-export": "default" })} ${renderComponent($$result2, "LogoutButton", $$LogoutButton, {})} </aside> <main class="md:flex-1 md:h-screen md:overflow-y-scroll p-5"> <h1 class="text-2xl my-10">${title}</h1> ${renderSlot($$result2, $$slots["default"])} </main> </div> ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/layouts/AdminLayout.astro", void 0);

export { $$AdminLayout as $ };
