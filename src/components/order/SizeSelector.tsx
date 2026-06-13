import type { OrderItem } from "@/types";
import { useOrderStore } from '@/store/order'
import { Radio, RadioGroup } from "@headlessui/react";
import { IoCafeOutline } from "react-icons/io5";

const sizes = [
  { name: "Chico" },
  { name: "Mediano" },
  { name: "Grande" },
];

type Props = {
  item: OrderItem;
};

export default function SizeSelector({ item }: Props) {

  const { updateItemSize } = useOrderStore()
  const selectedSize = sizes.find(
    (size) => size.name === item.size
  );

  const handleChange = (value: { name: string }) => {
    updateItemSize(item, value.name)
  }

  return (
    <RadioGroup
      value={selectedSize}
      onChange={handleChange}
      className="flex flex-wrap gap-2"
    >
      {sizes.map((size) => (
        <Radio
          key={size.name}
          value={size}
          className="
            group
            cursor-default
            rounded-full
            border
            border-zinc-200
            bg-white
            px-4
            py-2
            transition-all
            data-checked:border-amber-500
            data-checked:bg-amber-500
            data-checked:text-white
          "
        >
          <div className="flex items-center gap-2">
            <IoCafeOutline
              size={16}
              className="
                text-zinc-500
                group-data-checked:text-white
              "
            />

            <span className="font-medium text-sm">
              {size.name}
            </span>
          </div>
        </Radio>
      ))}
    </RadioGroup>
  );
}