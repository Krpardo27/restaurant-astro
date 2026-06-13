import { FaShoppingCart } from "react-icons/fa";
import { useOrderStore } from "@/store/order";

export default function ShowOrderButton() {

  const { toggleOrderDrawer, order } = useOrderStore();

  const totalItems = order.reduce((total, item) => total + item.quantity, 0);

  return (
    <button
      onClick={() => toggleOrderDrawer()}
      type="button"
      className="fixed bottom-5 right-5 p-4 bg-amber-400 rounded-full shadow-lg hover:bg-amber-500 transition-colors duration-300 z-50"
    >
      <FaShoppingCart className="size-8 text-gray-800" />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </button>
  );
}
