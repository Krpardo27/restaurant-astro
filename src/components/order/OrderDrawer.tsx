import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { IoClose } from "react-icons/io5";
import { useOrderStore } from "@/store/order";
import OrderContents from "./OrderContents";

export default function OrderDrawer() {

  const { isOrderDrawerOpen, toggleOrderDrawer } = useOrderStore();

  return (
    <div>
      <Dialog open={isOrderDrawerOpen} onClose={toggleOrderDrawer} className="relative z-50">
        <DialogBackdrop
          transition
          className="
          fixed inset-0 bg-black/50
          transition-opacity duration-300
          data-closed:opacity-0
        "
        />

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="
              pointer-events-none
              fixed inset-y-0 right-0
              flex max-w-full
            "
            >
              <DialogPanel
                transition
                className="
                pointer-events-auto
                w-screen max-w-md
                transform
                bg-white
                shadow-xl
                transition
                duration-300
                ease-in-out
                data-closed:translate-x-full
              "
              >
                <div className="flex h-full flex-col overflow-y-auto">
                  {/* Header */}
                  <div className="border-b border-gray-200 px-6 py-5">
                    <div className="flex items-start justify-between gap-4">
                      <DialogTitle className="text-2xl font-bold text-gray-900">
                        Resumen de Pedido
                      </DialogTitle>

                      <button
                        type="button"
                        onClick={toggleOrderDrawer}
                        className="
                        rounded-lg
                        p-2
                        text-gray-500
                        transition-colors
                        hover:bg-gray-100
                        hover:text-gray-700
                      "
                      >
                        <span className="sr-only">Cerrar panel</span>
                        <IoClose size={28} />
                      </button>
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="flex-1 py-4 mt-6 px-4">
                    <p className="text-gray-600">
                      Aquí puedes renderizar los productos del pedido.
                    </p>
                    <OrderContents />
                  </div>
                </div>
              </DialogPanel>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
}