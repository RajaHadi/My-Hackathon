import Image from "next/image";
import MenuItem, { type MenuItemData } from "@/components/MenuItem";
import Desert from "../../../public/MenuPageImg/unsplash_90HdOlGbjck.png";
import Drink from "../../../public/MenuPageImg/unsplash_akwA-GPF710.png";

const desserts: MenuItemData[] = [
  {
    name: "Fig and lemon cake",
    price: "425",
    description: "Maple glazed, topped with lemon drizzle",
    calories: "560 Cal",
  },
  {
    name: "Creamy mascarpone cake",
    price: "435",
    description: "Gorgeous mix of fresh berries with cream",
    calories: "300 Cal",
  },
  {
    name: "Pastry, blueberries, lemon juice",
    price: "145",
    description: "Grilled onions, avocado, and fresh herbs",
    calories: "400 Cal",
  },
  {
    name: "Pain au chocolat",
    price: "355",
    description: "Smashed yellow potatoes, coconut milk base",
    calories: "350 Cal",
  },
];

const drinks: MenuItemData[] = [
  {
    name: "Caffe macchiato",
    price: "325",
    description: "Toasted French bread topped with cheese",
    calories: "600 Cal",
  },
  {
    name: "Aperol Spritz Capacianno",
    price: "435",
    description: "Ginger sauce, crispy noodles, cashews",
    calories: "450 Cal",
  },
  {
    name: "Caffe Latte Campuri",
    price: "145",
    description: "Fresh greens, avocado, olives, and feta",
    calories: "250 Cal",
  },
  {
    name: "Tormentoso Bush Tea Pintoage",
    price: "355",
    description: "Smashed yellow potatoes, coconut milk base",
    calories: "350 Cal",
  },
];

export default function Lower() {
  return (
    <div className="bg-white px-6 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex justify-center lg:justify-start">
          <Image
            src={Desert}
            height={626}
            width={448}
            alt="Dessert dish"
            className="w-full max-w-[448px] rounded-lg"
          />
        </div>
        <div>
          <h2 className="mb-4 text-center text-[32px] font-bold sm:text-[48px] lg:text-left">
            Deserts
          </h2>
          <ul className="space-y-6">
            {desserts.map((item) => (
              <MenuItem key={item.name} item={item} />
            ))}
          </ul>
        </div>
      </div>

      <hr className="my-8 border-gray-300" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-center text-[32px] font-bold sm:text-[48px] lg:text-left">
            Drinks
          </h2>
          <ul className="space-y-6">
            {drinks.map((item) => (
              <MenuItem key={item.name} item={item} />
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Image
            src={Drink}
            alt="Drink"
            className="w-full max-w-[448px] rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
