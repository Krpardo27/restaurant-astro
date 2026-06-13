import { useOrderStore } from "@/store/order";
import type { SelectedProduct } from "@/types";
import { toast } from "react-toastify";

type Props = {
  product: SelectedProduct;
};

export default function AddProductButton({ product }: Props) {
  const { addItem } = useOrderStore();

  const handleClick = () => {
    addItem(product);
    toast.success(`${product.name} agregado al pedido!`);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-5 p-3 w-full bg-black text-white rounded-xl hover:bg-amber-400 transition-colors duration-300 uppercase cursor-pointer "
    >
      Agregar
    </button>
  );
}
