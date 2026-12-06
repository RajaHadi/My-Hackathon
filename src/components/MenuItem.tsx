export type MenuItemData = {
  name: string;
  description: string;
  price: string;
  calories?: string;
};

type MenuItemProps = {
  item: MenuItemData;
};

export default function MenuItem({ item }: MenuItemProps) {
  return (
    <li className="group">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-medium text-gray-900 transition-colors duration-150 group-hover:text-[#FF9F0D]">
          {item.name}
        </span>
        <span className="whitespace-nowrap font-bold text-[#FF9F0D]">
          {item.price}
        </span>
      </div>
      <p className="mt-1 text-sm text-gray-600">{item.description}</p>
      {item.calories ? (
        <p className="mt-0.5 text-xs text-gray-500">{item.calories}</p>
      ) : null}
    </li>
  );
}
