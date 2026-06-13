function formatPrice(amount) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP"
  }).format(amount);
}
function toLowerFirstChar(str) {
  return str.charAt(0).toLowerCase();
}
const calculateTotal = (order) => {
  return order.reduce((total, item) => total + item.price * item.quantity, 0);
};
function formatOrder(order) {
  let contents = "";
  order.map((item) => {
    contents += `<li><span class="font-bold">${item.quantity} x</span> - ${item.name} ${item.size ? `(${item.size})` : ""}  - ${formatPrice(item.price)}</li>`;
  });
  return contents;
}
function nullToEmptyString(arg) {
  if (arg === null || arg === void 0) {
    return "";
  }
  return arg;
}
const currentPage = (href, category) => href === category;

export { currentPage as a, formatPrice as b, calculateTotal as c, formatOrder as f, nullToEmptyString as n, toLowerFirstChar as t };
