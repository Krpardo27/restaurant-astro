import * as z from 'zod/v4';

const ImageSchema = z.object({
  url: z.string(),
  width: z.number(),
  height: z.number()
});
const FeaturedImageSchema = z.object({
  thumbnail: ImageSchema,
  medium: ImageSchema,
  medium_large: ImageSchema,
  large: ImageSchema,
  full: ImageSchema
});
const VariablePairSchema = z.object({
  price: z.coerce.number(),
  size: z.string()
});
const VariablePriceSchema = z.object({
  variable_price: z.literal(true),
  small: VariablePairSchema,
  medium: VariablePairSchema,
  large: VariablePairSchema
});
const FixedPriceSchema = z.object({
  variable_price: z.literal(false),
  price: z.coerce.number()
});
const ProductPriceSchema = z.discriminatedUnion("variable_price", [
  VariablePriceSchema,
  FixedPriceSchema
]);
const CategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  acf: z.object({
    icon: z.string()
  })
});
const CategoriesSchema = z.array(CategorySchema);
const ProductSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.object({
    rendered: z.string()
  }),
  featured_media: z.number(),
  featured_images: FeaturedImageSchema,
  acf: ProductPriceSchema,
  restaurant_category: z.object({
    id: z.number(),
    name: z.string(),
    slug: z.string()
  }).nullable()
});
const ProductsSchema = z.array(ProductSchema);
ProductSchema.extend({
  acf: VariablePriceSchema
});
const UploadedImageSchema = z.object({
  id: z.number(),
  source_url: z.string()
});
const SelectedProductSchema = z.object({
  id: z.number(),
  name: z.string().min(1, { message: "El nombre del producto es obligatorio" }),
  price: z.number().min(1, { message: "Precio no válido" }),
  size: z.optional(z.string().min(1, { message: "Tamaño no válido" }))
});
const OrderItemSchema = SelectedProductSchema.extend({
  quantity: z.number().min(1, { message: "Cantidad no válida" }),
  subtotal: z.number().min(1, { message: "Cantidad no válida" }),
  key: z.optional(z.string().min(1, { message: "Cantidad no válida" }))
});
z.object({
  id: z.number(),
  title: z.string(),
  contents: z.string(),
  status: z.string(),
  total: z.number(),
  name: z.string()
});
VariablePriceSchema.omit({ variable_price: true });

export { CategoriesSchema as C, OrderItemSchema as O, ProductSchema as P, UploadedImageSchema as U, ProductsSchema as a };
