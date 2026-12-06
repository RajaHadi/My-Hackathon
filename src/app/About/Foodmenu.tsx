import FoodMenuItem, { type FoodMenuItemData } from "@/components/FoodMenuItem";

const categories = ["Breakfast", "Lunch", "Dinner", "Dessert", "Drink", "Snack"];

const menuItems: FoodMenuItemData[] = [
  {
    name: "Alder Grilled Chinook Salmon",
    description: "Toasted French bread topped with romano, cheddar",
    price: 32.9,
    calories: "500 Cal",
  },
  {
    name: "Berries and Creme Tart",
    description: "Fresh seasonal berries folded into vanilla cream",
    price: 18.5,
    calories: "320 Cal",
  },
  {
    name: "Tormentoso Bush Pizza Pintoage",
    description: "Grilled onions, avocado, and fresh herbs",
    price: 24.0,
    calories: "400 Cal",
  },
  {
    name: "Spicy Vegan Potato Curry",
    description: "Smashed yellow potatoes in a coconut milk base",
    price: 21.5,
    calories: "350 Cal",
  },
  {
    name: "Optic Big Breakfast Combo",
    description: "Toasted French bread topped with cheese and eggs",
    price: 26.0,
    calories: "600 Cal",
  },
  {
    name: "Cashew Chicken With Stir-Fry",
    description: "Ginger sauce, crispy noodles, and roasted cashews",
    price: 28.9,
    calories: "450 Cal",
  },
  {
    name: "Fig and Lemon Cake",
    description: "Maple glazed sponge topped with lemon drizzle",
    price: 14.5,
    calories: "410 Cal",
  },
  {
    name: "Caffè Macchiato",
    description: "Rich espresso topped with a dollop of foamed milk",
    price: 6.5,
    calories: "120 Cal",
  },
];

export default function FoodMenu() {
  return (
    <section aria-labelledby="food-menu-heading" className="mx-auto max-w-4xl p-6 py-12">
      <h2 id="food-menu-heading" className="mb-4 text-center text-4xl font-bold text-gray-900 sm:text-5xl">
        Our Food Menu
      </h2>
      <p className="mb-6 text-center text-gray-500">
        Freshly prepared dishes, made to order with quality ingredients.
      </p>

      <div className="mb-6 flex flex-wrap justify-center gap-4">
        {categories.map((category) => (
          <span
            key={category}
            className="cursor-pointer px-2 text-[16px] font-medium text-gray-600 transition-colors hover:text-orange-500 sm:text-[18px] md:text-[20px]"
          >
            {category}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {menuItems.map((item) => (
          <FoodMenuItem key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
