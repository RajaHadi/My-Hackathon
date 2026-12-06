import { formatPrice } from "@/lib/format";

export type FoodMenuItemData = {
  name: string;
  description: string;
  price: number;
  calories?: string;
};

type FoodMenuItemProps = {
  item: FoodMenuItemData;
};

export default function FoodMenuItem({ item }: FoodMenuItemProps) {
  return (
    <article className="flex items-start justify-between gap-4 rounded-lg border border-gray-200 p-4 transition-all duration-200 ease-out hover:border-[#FF9F0D]/60 hover:shadow-md motion-reduce:transition-none">
      <div>
        <h3 className="text-lg font-semibold text-[#FF9F0D]">{item.name}</h3>
        <p className="text-sm text-gray-500">{item.description}</p>
        {item.calories ? (
          <p className="mt-1 text-xs text-gray-400">{item.calories}</p>
        ) : null}
      </div>
      <p className="whitespace-nowrap text-lg font-bold text-orange-500">
        {formatPrice(item.price)}
      </p>
    </article>
  );
}
