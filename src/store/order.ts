import type {
  OrderItem,
  ProductWithVariablePrice,
  SelectedProduct,
} from "@/types";
import { toLowerFirstChar } from "@/utils";
import { create } from "zustand";

type Store = {
  order: OrderItem[];
  toggleOrderDrawer: () => void;
  isOrderDrawerOpen: boolean;
  addItem: (product: SelectedProduct) => void;
  deleteItem: (product: OrderItem) => void;
  increaseQuantity: (product: OrderItem) => void;
  decreaseQuantity: (product: OrderItem) => void;
  updateItemSize: (product: OrderItem, newSize: OrderItem["size"]) => void;
};

export const useOrderStore = create<Store>()((set, get) => ({
  isOrderDrawerOpen: false,
  order: [],
  toggleOrderDrawer: () => {
    set((state) => ({ isOrderDrawerOpen: !state.isOrderDrawerOpen }));
  },
  addItem: (product) => {
    const currentOrder = get().order;

    // Revisar si el producto es variable
    const hasSize = Boolean(product.size);
    const key = hasSize
      ? `${product.id}-${toLowerFirstChar(product.size!)}`
      : undefined;

    // Encontrar el producto duplicado
    const isMatch = (item: OrderItem) =>
      hasSize ? item.key === key : item.id === product.id;
    const existingItem = currentOrder.find(isMatch);

    let order: OrderItem[];

    if (existingItem) {
      order = currentOrder.map((item) =>
        isMatch(item)
          ? {
              ...item,
              quantity: item.quantity + 1,
              subtotal: item.price * (item.quantity + 1),
            }
          : item,
      );
    } else {
      // Verificar si el producto ya existe en el pedido
      const newItem = {
        ...product,
        quantity: 1,
        subtotal: product.price,
        key,
      };

      order = [...currentOrder, newItem];
    }

    set({ order });
  },
  deleteItem: (product) => {
    const order = get().order.filter((item) =>
      product.key ? item.key !== product.key : item.id !== product.id,
    );
    set({ order });
  },
  increaseQuantity: (product) => {
    const isMatch = (item: OrderItem) =>
      product.key ? item.key === product.key : item.id === product.id;

    const order = get().order.map((item) =>
      isMatch(item)
        ? {
            ...item,
            quantity: item.quantity + 1,
            subtotal: item.price * (item.quantity + 1),
          }
        : item,
    );
    set({ order });
  },
  decreaseQuantity: (product) => {
    const isMatch = (item: OrderItem) =>
      product.key ? item.key === product.key : item.id === product.id;

    const order = get().order.map((item) =>
      isMatch(item)
        ? {
            ...item,
            quantity: item.quantity - 1,
            subtotal: item.price * (item.quantity - 1),
          }
        : item,
    );
    set({ order });
  },
  updateItemSize: async (product, newSize) => {
    if (!product.key || !newSize) return;

    const newKey = `${product.id}-${toLowerFirstChar(newSize)}`;

    // No hacer nada si es el mismo tamaño
    if (product.key === newKey) return;

    const res = await fetch(`/api/products/${product.id}`);
    const data = (await res.json()) as ProductWithVariablePrice;

    const updateData = Object.values(data.acf)
      .filter(
        (value): value is { size: string; price: number } =>
          typeof value === "object" &&
          value !== null &&
          "size" in value &&
          "price" in value,
      )
      .find((value) => value.size === newSize);

    if (!updateData) return;

    const order = get().order;

    // Buscar si ya existe ese tamaño
    const existingItem = order.find((item) => item.key === newKey);

    let updatedOrder: OrderItem[];

    // Ya existe → fusionar
    if (existingItem) {
      updatedOrder = order
        .map((item) => {
          // Item destino
          if (item.key === newKey) {
            const mergedQuantity = item.quantity + product.quantity;

            return {
              ...item,
              quantity: mergedQuantity,
              subtotal: mergedQuantity * item.price,
            };
          }

          return item;
        })
        // eliminar el item original
        .filter((item) => item.key !== product.key);
    } else {
      // No existe → actualizar normalmente
      updatedOrder = order.map((item) => {
        if (item.key !== product.key) return item;

        return {
          ...item,
          size: newSize,
          key: newKey,
          price: updateData.price,
          subtotal: updateData.price * item.quantity,
        };
      });
    }

    set({
      order: updatedOrder,
    });
  },
}));
