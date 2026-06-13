import { useOrderStore } from "@/store/order";
import type { SelectedProduct } from "@/types";
import { toast } from "react-toastify";

type Props = {
  product: SelectedProduct;
};

export default function AddProductVariantButton({ product }: Props) {
  const { addItem } = useOrderStore();

  const handleClick = () => {
    addItem(product);

    const sizeClasses = {
      chico: "bg-green-100 text-green-700",
      mediano: "bg-blue-100 text-blue-700",
      grande: "bg-red-100 text-red-700",
    };

    toast.success(
      <div className="flex items-center gap-2">
        <span>{product.name}</span>

        <span
          className={`px-2 py-1 rounded-full text-xs font-bold ${
            sizeClasses[
              product.size?.toLowerCase() as keyof typeof sizeClasses
            ] ?? "bg-zinc-100 text-zinc-700"
          }`}
        >
          {product.size}
        </span>
      </div>,
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="p-3 w-full bg-black text-white rounded-xl hover:bg-amber-400 transition-colors duration-300 uppercase cursor-pointer leading-2"
    >
      +
    </button>
  );
}
