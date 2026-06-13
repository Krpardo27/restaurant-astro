import { defineMiddleware } from "astro:middleware";
import { verifySession } from "./auth/dal";

export const onRequest = defineMiddleware(async (ctx, next) => {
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
        path: "/",
      });
      return Response.redirect(new URL("/", ctx.url), 302);
    }
    return next();
  }

  return new Response("Rol no permitido", { status: 403 });
});
