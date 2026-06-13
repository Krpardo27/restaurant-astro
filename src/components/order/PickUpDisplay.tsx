import useSWR from "swr";
import type { OrderContent } from "@/types";

export default function PickUpDisplay() {
  const url = `/api/orders/completed?per_page=5`;
  const fetcher = () =>
    fetch(url).then((res) => res.json().then((data) => data));
  const config = { refreshInterval: 1000 * 5};
  const { data, isLoading, error } = useSWR<OrderContent[]>(
    url,
    fetcher,
    config,
  );

  if (isLoading) return "Cargando...";

  if (data) {
    return data?.length === 0 ? (
      <p className="text-center">No hay órdenes listas</p>
    ) : (
      <div className="grid grid-cols-1 gap-5 w-full">
        {data.map((order) => (
          <div className="shadow p-5 border border-gray-200">
            <p className="text-2xl">ID: {order.id}</p>
            <p className="text-3xl">Cliente: {order.name}</p>
          </div>
        ))}
      </div>
    );
  }
}
