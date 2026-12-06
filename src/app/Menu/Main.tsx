import Image from "next/image";
import MenuItem, { type MenuItemData } from "@/components/MenuItem";
import StarterImg from "../../../public/MenuPageImg/Rectangle 8874.png";
import CourseImg from "../../../public/MenuPageImg/unsplash_-GFCYhoRe48 (1).png";

const starters: MenuItemData[] = [
  {
    name: "Alder Grilled Chinook Salmon",
    price: "425",
    description: "Maple glazed, topped with lemon drizzle",
    calories: "560 Cal",
  },
  {
    name: "Berries and Creme Tart",
    price: "435",
    description: "Gorgeous mix of fresh berries with cream",
    calories: "300 Cal",
  },
  {
    name: "Tormentoso Bush Pizza Pintoage",
    price: "145",
    description: "Grilled onions, avocado, and fresh herbs",
    calories: "400 Cal",
  },
  {
    name: "Spicy Vegan Potato Curry",
    price: "355",
    description: "Smashed yellow potatoes, coconut milk base",
    calories: "350 Cal",
  },
];

const mains: MenuItemData[] = [
  {
    name: "Optic Big Breakfast Combo Menu",
    price: "325",
    description: "Toasted French bread topped with cheese",
    calories: "600 Cal",
  },
  {
    name: "Cashew Chicken With Stir-Fry",
    price: "435",
    description: "Ginger sauce, crispy noodles, cashews",
    calories: "450 Cal",
  },
  {
    name: "Vegetables & Green Salad",
    price: "145",
    description: "Fresh greens, avocado, olives, and feta",
    calories: "250 Cal",
  },
  {
    name: "Spicy Vegan Potato Curry",
    price: "355",
    description: "Smashed yellow potatoes, coconut milk base",
    calories: "350 Cal",
  },
];

export default function Main() {
  return (
    <div className="bg-white px-6 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex justify-center lg:justify-start">
          <Image
            src={StarterImg}
            height={626}
            width={448}
            alt="Starter dish"
            className="w-full max-w-[448px] rounded-lg"
          />
        </div>
        <div>
          <h2 className="mb-4 text-center text-[32px] font-bold sm:text-[48px] lg:text-left">
            Starter Menu
          </h2>
          <ul className="space-y-6">
            {starters.map((item) => (
              <MenuItem key={item.name} item={item} />
            ))}
          </ul>
        </div>
      </div>

      <hr className="my-8 border-gray-300" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-center text-[32px] font-bold sm:text-[48px] lg:text-left">
            Main Course
          </h2>
          <ul className="space-y-6">
            {mains.map((item) => (
              <MenuItem key={item.name} item={item} />
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Image
            src={CourseImg}
            alt="Main course dish"
            className="w-full max-w-[448px] rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
