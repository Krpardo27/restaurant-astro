import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { LuPackage } from "react-icons/lu";

const navigation = [
  {
    name: "Órdenes",
    href: "/admin/orders",
    icon: HiOutlineClipboardDocumentList,
    bgColor: "bg-teal-500",
  },
  {
    name: "Productos",
    href: "/admin/products",
    icon: LuPackage,
    bgColor: "bg-indigo-500",
  },
];

export default function AdminSidebar() {
  const currentPath = window.location.pathname;

  const isActive = (href: string) => {
    if (href === "/admin") return currentPath === href;
    return currentPath.startsWith(href);
  };

  return (
    <nav className="mt-10 flex-1">
      <ul className="space-y-2">
        {navigation.map((item) => {
          const active = isActive(item.href);

          return (
            <li key={item.href}>
              <a
                href={item.href}
                className={`
                  group flex items-center gap-3 rounded-xl p-3
                  transition-colors duration-200
                  ${
                    active
                      ? "bg-gray-200 font-semibold"
                      : "hover:bg-gray-100"
                  }
                `}
              >
                <item.icon
                  className={`
                    h-10 w-10 rounded-lg p-2 text-white
                    ${item.bgColor}
                  `}
                />

                <span>{item.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}