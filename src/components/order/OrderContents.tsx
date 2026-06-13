import { useOrderStore } from "@/store/order";
import ProductDetails from "./ProductDetails";
import { calculateTotal, formatPrice } from "@/utils";
import SubmitOrderForm from "./SubmitOrderForm";

export default function OrderContents() {
  const { order } = useOrderStore();

  const total = calculateTotal(order);

  return (
    <>
      {order.length === 0 ? (
        <p className="text-gray-600 text-center mt-10">
          No hay productos en el pedido. Agrega algunos para verlos aquí.
        </p>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {order.map((item) => {
              const key = item.size ? `${item.size}-${item.id}` : item.id;

              return <ProductDetails key={key} item={item} />;
            })}

            {/* Footer */}
            <div className="border-t border-gray-200 p-6">
              <div className="mb-4 flex items-center justify-between text-lg font-bold">
                <span>Total a pagar: {formatPrice(total)}</span>
              </div>

              <SubmitOrderForm />
            </div>
          </div>
        </>
      )}
    </>
  );
}
