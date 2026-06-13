import type { OrderItem } from "@/types";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(amount);
}

export function toLowerFirstChar(str: string) {
  return str.charAt(0).toLowerCase();
}

export const calculateTotal = (order: OrderItem[]) => {
  return order.reduce((total, item) => total + item.price * item.quantity, 0);
};

export function formatOrder(order: OrderItem[]) {
  let contents = "";
  order.map((item) => {
    contents += `<li><span class="font-bold">${item.quantity} x</span> - ${item.name} ${item.size ? `(${item.size})` : ""}  - ${formatPrice(item.price)}</li>`;
  });

  return contents;
}

export function nullToEmptyString(arg: unknown) {
  if (arg === null || arg === undefined) {
    return "";
  }

  return arg;
}

export const currentPage = (href: string, category: string) => href === category
