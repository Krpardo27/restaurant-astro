import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { ba as renderTemplate, aW as maybeRenderHead, b7 as renderSlot } from './params-and-props_BFBy1J_Y.mjs';
import { r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { a as $$Picture } from './_astro_assets_DGgKnAP4.mjs';
import { $ as $$Layout, L as Logo } from './Layout_CIAGVnhn.mjs';

const authImg = new Proxy({"src":"/_astro/auth.DMn4cFs_.jpg","width":1500,"height":841,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/kpard/Desktop/restaurant-astro/src/assets/auth.jpg";
							}
							
							return target[name];
						}
					});

const $$AuthLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$AuthLayout;
  const { title } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="flex min-h-full"> <div class="flex flex-1 px-4 sm:px-6 lg:px-20 xl:px-24 py-12 lg:flex-none"> <div class="mx-auto w-full max-w-sm lg:w-96 space-y-5 lg:py-20 flex flex-col items-center"> ${renderComponent($$result2, "Logo", Logo, { "class": "w-48" })} <h2 class="mt-5 font-black text-4xl text-center text-gray-900 tracking-tight"> ${title} </h2> ${renderSlot($$result2, $$slots["default"])} </div> </div> <div class="relative hidden flex-1 lg:block"> ${renderComponent($$result2, "Picture", $$Picture, { "src": authImg, "alt": "Auth Image", "width": 1200, "height": 800, "class": "absolute inset-0 size-full object-cover", "formats": ["avif", "webp", "jpg"] })} </div> </div> ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/layouts/AuthLayout.astro", void 0);

export { $$AuthLayout as $ };
