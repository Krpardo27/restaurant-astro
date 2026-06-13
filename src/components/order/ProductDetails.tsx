import type { OrderItem } from "@/types";
import { formatPrice } from "@/utils";
import { IoAdd, IoRemove, IoTrashOutline } from "react-icons/io5";
import { useOrderStore } from "@/store/order";
import SizeSelector from "./SizeSelector";

type Props = {
  item: OrderItem;
};

const MIN_ITEMS = 1

export default function ProductDetails({ item }: Props) {

  const isDecreaseDisabled = item.quantity === MIN_ITEMS
  const { deleteItem, increaseQuantity, decreaseQuantity } = useOrderStore()


  return (
    <article
      className="
        bg-white
        rounded-2xl
        border border-zinc-100
        shadow-sm
        p-5
        transition-all
        hover:shadow-md
      "
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-zinc-900">{item.name}</h3>
          <p className="mt-1 text-amber-500 text-xl font-black">
            {formatPrice(item.price)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => deleteItem(item)}
          className="
            p-2
            rounded-full
            text-red-500
            hover:bg-red-50
            transition-colors
            cursor-pointer
          "
        >
          <IoTrashOutline size={22} />
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-4">

        {item.size && (
          <SizeSelector item={item} />
        )}

        <div className="flex items-center justify-between">

          {/* Cantidad */}
          <div
            className="
        flex items-center
        rounded-2xl
        border
        border-zinc-200
        bg-zinc-50
        overflow-hidden
      "
          >
            <button
              type="button"
              onClick={() => decreaseQuantity(item)}
              disabled={isDecreaseDisabled}
              className="
          w-11
          h-11
          flex
          items-center
          justify-center
          hover:bg-zinc-100
          transition
          disabled:opacity-40
        "
            >
              <IoRemove size={18} />
            </button>

            <span
              className="
          min-w-12
          text-center
          font-bold
          text-lg
        "
            >
              {item.quantity}
            </span>

            <button
              type="button"
              onClick={() => increaseQuantity(item)}
              className="
          w-11
          h-11
          flex
          items-center
          justify-center
          hover:bg-zinc-100
          transition
        "
            >
              <IoAdd size={18} />
            </button>
          </div>

          {/* Subtotal */}
          <div className="text-right">
            <p className="text-sm text-zinc-500">Subtotal</p>
            <p className="text-xl font-black text-zinc-900">
              {formatPrice(item.subtotal)}
            </p>
          </div>

        </div>
      </div>
    </article>
  );
}
