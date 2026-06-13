import type { OrderContent } from "@/types";
import { formatPrice } from "@/utils";
import { orderStatusOptions } from "@/utils/constants";
import { actions } from "astro:actions";
import { toast } from "react-toastify";
import { mutate, type KeyedMutator } from "swr";

type Props = {
  order: OrderContent
  mutate: KeyedMutator<OrderContent[]>
};

export default function OrderCard({ order, mutate }: Props) {

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const status = e.target.value

    const { id } = order
    const { data, error } = await actions.orders.updateStatus({ status, id })

    if (data && !error) {
      toast.success(data.message)
      mutate()
    }
  }


  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <header className="grid grid-cols-2 text-sm text-gray-600">
        <p>
          Orden{" "}
          <span className="font-bold text-gray-900">
            #{order.id}
          </span>
        </p>

        <p className="text-right">
          Cliente: {order.name}
        </p>
      </header>

      <section className="space-y-2">
        <h3 className="font-semibold text-gray-900">
          Contenido
        </h3>

        <div
          className="prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: order.contents }}
        />
      </section>

      <select
        onChange={handleChange}
        defaultValue={order.status}
        value={order.status}
        className="w-full rounded-lg border border-gray-300 p-2 text-center focus:border-amber-500 focus:outline-none"
      >
        {orderStatusOptions.map((status) => (
          <option
            key={status.value}
            value={status.value}
          >
            {status.label}
          </option>
        ))}
      </select>

      <footer className="text-right">
        <span className="text-sm text-gray-500">
          Total
        </span>

        <p className="text-xl font-bold text-amber-500">
          {formatPrice(order.total)}
        </p>
      </footer>
    </article>
  );
}