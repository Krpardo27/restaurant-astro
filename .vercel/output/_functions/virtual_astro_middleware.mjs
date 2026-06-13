import { ap as defineMiddleware, bf as sequence } from './chunks/params-and-props_BFBy1J_Y.mjs';
import 'piccolore';
import 'clsx';
import { v as verifySession } from './chunks/dal_BXgQl4Lj.mjs';

const onRequest$1 = defineMiddleware(async (ctx, next) => {
  const { pathname } = ctx.url;
  const isAdminRoute = pathname.startsWith("/admin");
  const isOrderRoute = pathname.startsWith("/order");
  const isOrderActionsRoute = pathname.startsWith("/_actions/orders");
  const isProtected = isAdminRoute || isOrderRoute || isOrderActionsRoute;
  if (!isProtected) return next();
  const token = ctx.cookies.get("RESTAURANT_TOKEN")?.value ?? "";
  const { user } = await verifySession(token);
  if (!user) {
    return Response.redirect(new URL("/", ctx.url), 302);
  }
  ctx.locals.user = user;
  const { role } = user;
  if (role === "administrator") {
    return next();
  }
  if (role === "restaurant_customer") {
    if (isAdminRoute) {
      ctx.cookies.delete("RESTAURANT_TOKEN", {
        path: "/"
      });
      return Response.redirect(new URL("/", ctx.url), 302);
    }
    return next();
  }
  return new Response("Rol no permitido", { status: 403 });
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
