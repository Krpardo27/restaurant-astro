import { g as guestCredentials } from './dal_BXgQl4Lj.mjs';
import './server_BmF5gHXz.mjs';
import { n as nullToEmptyString, f as formatOrder, c as calculateTotal } from './index_BsAxfkvO.mjs';
import * as z from 'zod/v4';
import { d as defineAction, A as ActionError } from './entrypoint_CFHhvMLP.mjs';
import { O as OrderItemSchema, U as UploadedImageSchema } from './index_tBljCNSy.mjs';

const auth = {
  signInAsGuest: defineAction({
    handler: async (input, ctx) => {
      const res = await fetch(`${undefined                        }`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(guestCredentials)
      });
      const json = await res.json();
      ctx.cookies.set("RESTAURANT_TOKEN", json.token, {
        httpOnly: true,
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7
      });
      return true;
    }
  }),
  signIn: defineAction({
    accept: "form",
    input: z.object({
      username: z.preprocess(
        nullToEmptyString,
        z.string().min(1, { message: "El Usuario no puede ir vacio" })
      ),
      password: z.preprocess(
        nullToEmptyString,
        z.string().min(1, { message: "El Password no puede ir vacio" })
      )
    }),
    handler: async (input, ctx) => {
      const res = await fetch(undefined                        , {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
      });
      const data = await res.json();
      if (data.code === "[jwt_auth] invalid_username") {
        throw new ActionError({
          message: "El Usuario no existe",
          code: "UNAUTHORIZED"
        });
      }
      if (data.code === "[jwt_auth] incorrect_password") {
        throw new ActionError({
          message: "Password Incorrecto",
          code: "UNAUTHORIZED"
        });
      }
      ctx.cookies.set("RESTAURANT_TOKEN", data.token, {
        httpOnly: true,
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7
      });
      return true;
    }
  }),
  signOut: defineAction({
    handler: (_, ctx) => {
      ctx.cookies.delete("RESTAURANT_TOKEN", {
        path: "/"
      });
    }
  })
};

const orders = {
  createOrder: defineAction({
    accept: "json",
    input: z.object({
      name: z.string().min(1, { message: "El nombre es obligatorio" }),
      order: z.array(OrderItemSchema)
    }),
    handler: async (input, ctx) => {
      const token = ctx.cookies.get("RESTAURANT_TOKEN")?.value;
      const content = formatOrder(input.order);
      const total = calculateTotal(input.order);
      const res = await fetch(`${undefined                       }/restaurant_order`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: `Orden de: ${input.name}`,
          content,
          status: "publish",
          acf: {
            total,
            status: "pending",
            name: input.name
          }
        })
      });
      const { id } = await res.json();
      return {
        message: `Orden Creada Correctamente ID: ${id}`
      };
    }
  }),
  updateStatus: defineAction({
    accept: "json",
    input: z.object({
      id: z.number(),
      status: z.string()
    }),
    handler: async (input, ctx) => {
      if (ctx.locals.user.role !== "administrator") {
        throw new ActionError({
          message: "Hubo un error al actualizar la orden",
          code: "BAD_REQUEST"
        });
      }
      const token = ctx.cookies.get("RESTAURANT_TOKEN")?.value;
      const url = `${undefined                       }/restaurant_order/${input.id}`;
      const res = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          acf: {
            status: input.status
          }
        })
      });
      await res.json();
      return {
        message: "Actualizado Correctamente"
      };
    }
  })
};

const CommonFields = {
  title: z.preprocess(
    nullToEmptyString,
    z.string().trim().min(1, { message: "El Título no puede ir vacío" })
  ),
  featured_media: z.preprocess(
    nullToEmptyString,
    z.coerce.number().min(1, { message: "La Imagen no puede ir vacia" })
  ),
  restaurant_category: z.number({ message: "Categoría no válida" }).min(1, { message: "Categoría no válida" })
};
const FixedPriceSchema = z.object({
  variable_price: z.literal("false"),
  price: z.number({ message: "El Precio no es válido" }).min(1, { message: "Precio no válido" }),
  ...CommonFields
});
const VariablePriceSchema = z.object({
  variable_price: z.literal("true"),
  small: z.number({ message: "Precio chico requerido" }),
  medium: z.number({ message: "Precio mediano requerido" }),
  large: z.number({ message: "Precio grande requerido" }),
  ...CommonFields
});
const AddProductActionSchema = z.discriminatedUnion("variable_price", [
  FixedPriceSchema,
  VariablePriceSchema
]);
const EditFixedPriceSchema = FixedPriceSchema.extend({
  id: z.number().min(1, { message: "ID no válido" })
});
const EditVariablePriceSchema = VariablePriceSchema.extend({
  id: z.number().min(1, { message: "ID no válido" })
});
const EditProductActionSchema = z.discriminatedUnion("variable_price", [
  EditFixedPriceSchema,
  EditVariablePriceSchema
]);

const products = {
  addProduct: defineAction({
    accept: "form",
    input: AddProductActionSchema,
    handler: async (input, ctx) => {
      const body = {
        title: input.title,
        restaurant_category: input.restaurant_category,
        featured_media: input.featured_media,
        status: "publish",
        ...input.variable_price === "true" ? {
          acf: {
            variable_price: input.variable_price,
            small: {
              size: "Chico",
              price: input.small
            },
            medium: {
              size: "Mediano",
              price: input.medium
            },
            large: {
              size: "Grande",
              price: input.large
            }
          }
        } : {
          acf: {
            variable_price: input.variable_price,
            price: input.price
          }
        }
      };
      const token = ctx.cookies.get("RESTAURANT_TOKEN")?.value;
      const url = `${undefined                       }/restaurant_products`;
      console.log(JSON.stringify(body, null, 2));
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });
      await res.json();
      return {
        message: "El producto se ha creado correctamente"
      };
    }
  }),
  updateProduct: defineAction({
    accept: "form",
    input: EditProductActionSchema,
    handler: async (input, ctx) => {
      const body = {
        title: input.title,
        restaurant_category: input.restaurant_category,
        featured_media: input.featured_media,
        status: "publish",
        ...input.variable_price === "true" ? {
          acf: {
            variable_price: input.variable_price,
            small: {
              size: "Chico",
              price: input.small
            },
            medium: {
              size: "Mediano",
              price: input.medium
            },
            large: {
              size: "Grande",
              price: input.large
            }
          }
        } : {
          acf: {
            variable_price: input.variable_price,
            price: input.price
          }
        }
      };
      const token = ctx.cookies.get("RESTAURANT_TOKEN")?.value;
      const url = `${undefined                       }/restaurant_products/${input.id}`;
      console.log(JSON.stringify(body, null, 2));
      const res = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });
      await res.json();
      return {
        message: "Producto actualizado correctamente"
      };
    }
  }),
  deleteProduct: defineAction({
    accept: "json",
    input: z.object({
      id: z.number().min(1, { message: "ID no válido" })
    }),
    handler: async (input, ctx) => {
      const token = ctx.cookies.get("RESTAURANT_TOKEN")?.value;
      const url = `${undefined                       }/restaurant_products/${input.id}`;
      console.log(JSON.stringify(null));
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      await res.json();
      return {
        message: "Producto eliminado correctamente"
      };
    }
  })
};

const upload = {
  uploadImage: defineAction({
    accept: "form",
    handler: async (input, ctx) => {
      const token = ctx.cookies.get("RESTAURANT_TOKEN")?.value;
      const url = `${undefined                       }/media`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: input
      });
      if (!res.ok) {
        throw new ActionError({
          message: "Hubo un error al subir la imagen",
          code: "BAD_REQUEST"
        });
      }
      const json = await res.json();
      const image = UploadedImageSchema.parse(json);
      return image;
    }
  })
};

const server = {
  auth,
  orders,
  upload,
  products
};

export { server };
