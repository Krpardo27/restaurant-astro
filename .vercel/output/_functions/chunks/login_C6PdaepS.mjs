import { c as createComponent } from './astro-component_CwHzYdr8.mjs';
import 'piccolore';
import { aW as maybeRenderHead, b7 as renderSlot, ba as renderTemplate, a6 as addAttribute } from './params-and-props_BFBy1J_Y.mjs';
import { a as isInputError, i as isActionError, r as renderComponent } from './entrypoint_CFHhvMLP.mjs';
import { a as actions } from './server_BmF5gHXz.mjs';
import { $ as $$AuthLayout } from './AuthLayout_CJQRRJRo.mjs';
import 'clsx';

const $$ErrorMessage = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<p class="text-center my-2 bg-red-600 text-white font-bold p-2 uppercase text-sm w-full"> ${renderSlot($$result, $$slots["default"])} </p>`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/components/ui/ErrorMessage.astro", void 0);

const $$Login = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Login;
  const result = Astro2.getActionResult(actions.auth.signIn);
  const inputErrors = isInputError(result?.error) ? result.error.fields : {};
  const actionError = isActionError(result?.error) ? result.error.message : null;
  if (result?.data && !result.error) {
    return Astro2.redirect("/admin");
  }
  return renderTemplate`${renderComponent($$result, "AuthLayout", $$AuthLayout, { "title": "Iniciar Sesión" }, { "default": ($$result2) => renderTemplate`${actionError && renderTemplate`${renderComponent($$result2, "ErrorMessage", $$ErrorMessage, {}, { "default": ($$result3) => renderTemplate`${actionError}` })}`}${maybeRenderHead()}<form${addAttribute(actions.auth.signIn, "action")} method="POST" class="space-y-5 mt-6 w-full" novalidate>  <div> <label for="username" class="block text-sm font-medium mb-2">
Usuario
</label> <input type="text" name="username" id="username" autocomplete="username" placeholder="Ingresa tu usuario" required class="w-full rounded-xl px-4 py-3 text-sm transition placeholder:/40 border focus:outline-hidden focus:outline-0 focus:border-amber-400 focus:ring-amber-400/20 disabled:opacity-50 disabled:cursor-not-allowed"> ${inputErrors.username && renderTemplate`${renderComponent($$result2, "ErrorMessage", $$ErrorMessage, {}, { "default": ($$result3) => renderTemplate`${inputErrors.username.join(", ")}` })}`} </div>  <div> <label for="password" class="block text-sm font-medium mb-2">
Contraseña
</label> <input type="password" name="password" id="password" autocomplete="current-password" placeholder="••••••••" required class="w-full rounded-xl px-4 py-3 text-sm transition placeholder:/40 border focus:outline-hidden focus:outline-0 focus:border-amber-400 focus:ring-amber-400/20 disabled:opacity-50 disabled:cursor-not-allowed"> ${inputErrors.password && renderTemplate`${renderComponent($$result2, "ErrorMessage", $$ErrorMessage, {}, { "default": ($$result3) => renderTemplate`${inputErrors.password.join(", ")}` })}`} </div> <div class="pt-2"> <button type="submit" class="flex w-full justify-center items-center rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white border border-[#dedede]/15 shadow-xl shadow-black/40 hover:bg-[#1c1c1c] hover:border-amber-400/50 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400/20">
Iniciar Sesión
</button> </div> </form> ` })}`;
}, "C:/Users/kpard/Desktop/restaurant-astro/src/pages/auth/login.astro", void 0);

const $$file = "C:/Users/kpard/Desktop/restaurant-astro/src/pages/auth/login.astro";
const $$url = "/auth/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
