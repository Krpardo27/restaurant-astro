import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { aW as maybeRenderHead, a6 as addAttribute, ba as renderTemplate, b7 as renderSlot } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import 'clsx';
import { a as currentPage } from './index_BsAxfkvO.mjs';
import { $ as $$AdminLayout } from './AdminLayout_CvReBNyJ.mjs';

const orderStatusOptions = [
  { label: "Pendientes", value: "pending" },
  { label: "Preparando", value: "in_progress" },
  { label: "Canceladas", value: "cancelled" },
  { label: "Completadas", value: "completed" }
];

const $$OrderStatusNav = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$OrderStatusNav;
  const current = Astro2.url.pathname;
  return renderTemplate`${maybeRenderHead()}<nav class="flex gap-5"> ${orderStatusOptions.map((status) => renderTemplate`<a${addAttribute(`/admin/orders/${status.value}`, "href")}${addAttribute(`${currentPage(`/admin/orders/${status.value}`, current) ? "bg-indigo-600" : "bg-indigo-400"}  hover:bg-indigo-500 transition-colors p-2 text-white rounded`, "class")}> ${status.label} </a>`)} </nav>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/admin/OrderStatusNav.astro", void 0);

const $$AdminOrdersLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$AdminOrdersLayout;
  const { title } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": title }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h2 class="text-xl mb-5">Filtrar Ordenes:</h2> ${renderComponent($$result2, "OrderStatusNav", $$OrderStatusNav, {})} <div class="mt-10"> ${renderSlot($$result2, $$slots["default"])} </div> ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/layouts/AdminOrdersLayout.astro", void 0);

const $$status = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$status;
  const { status } = Astro2.params;
  const currentStatus = orderStatusOptions.filter((s) => s.value === status)[0];
  return renderTemplate`${renderComponent($$result, "AdminOrdersLayout", $$AdminOrdersLayout, { "title": `Administrar Ordenes - ${currentStatus.label}` }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "OrderList", null, { "client:only": "react", "status": currentStatus.value, "client:component-hydration": "only", "client:component-path": "@/components/admin/orders/OrderList", "client:component-export": "default" })} ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/orders/[status].astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/admin/orders/[status].astro";
const $$url = "/admin/orders/[status]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$status,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
