import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { useModalStore } from "@/store/modal";

type Props = {
  name: string;
  id: number;
};

export default function ProductMenu({ name, id }: Props) {

  const { setOpen, setProductId } = useModalStore()
  const handleClick = () => {
    setOpen(true)
    setProductId(id)
  };

  return (
    <Menu as="div" className="relative flex-none">
      <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
        <span className="sr-only">Open options</span>
        <HiOutlineDotsVertical className="size-5" />
      </MenuButton>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        <MenuItem>
          <a
            href={`/admin/products/${id}/edit`}
            className="flex items-center gap-2 px-3 py-2 text-sm text-indigo-500 data-focus:bg-gray-50"
          >
            <FiEdit2 className="size-4" />
            Editar
            <span className="sr-only">, {name}</span>
          </a>
        </MenuItem>

        <MenuItem>
          <button
            onClick={handleClick}
            type="button"
            className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-red-500 data-focus:bg-gray-50"
          >
            <FiTrash2 className="size-4" />
            Eliminar
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
}