import useSWR from "swr";
import type { OrderContent } from "@/types";
import OrderCard from "./OrderCard";

type Props = {
  status: string;
};

export default function OrderList({ status }: Props) {
  const url = `/api/orders/${status}`
  const fetcher = () => fetch(url).then(res => res.json()).then(data => data)
  const config = { refreshInterval: 60 * 1000 }
  const { data, error, isLoading, mutate } = useSWR<OrderContent[]>(url, fetcher, config)


  if (isLoading) {
    return (
      <p className="text-center text-gray-500">
        Cargando órdenes...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-500">
        Error al cargar las órdenes
      </p>
    );
  }

  if (!data?.length) {
    return (
      <p className="text-center text-gray-500">
        No hay órdenes para mostrar
      </p>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {data.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          mutate={mutate}
        />
      ))}
    </div>
  );
}