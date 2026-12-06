"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "../../sanity/lib/client";
import { formatPrice } from "@/lib/format";

const builder = imageUrlBuilder(client);
const urlFor = (source: unknown) =>
  builder.image(source as never).width(600).height(400).fit("crop").url();

type Food = {
  _id: string;
  name?: string;
  category?: string;
  price?: number;
  originalPrice?: number;
  tags?: string[];
  image?: unknown;
  description?: string;
  available?: boolean;
};

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="h-44 w-full animate-pulse bg-gray-200" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export default function Main() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      try {
        const query = `*[_type == "food"]{
          _id, name, category, price, originalPrice, tags, image, description, available
        }`;
        const data = await client.fetch<Food[]>(query);
        if (!active) return;
        const list = Array.isArray(data) ? data : [];
        setFoods(list);
        const highest = list.reduce((max, food) => Math.max(max, food.price ?? 0), 0);
        setMaxPrice(Math.max(10, Math.ceil(highest)));
        setError(null);
      } catch (err) {
        if (!active) return;
        console.error("Failed to fetch data:", err);
        setFoods([]);
        setError("We could not load the menu right now. Please try again later.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchData();
    return () => {
      active = false;
    };
  }, []);

  const priceCeiling = useMemo(() => {
    const highest = foods.reduce((max, food) => Math.max(max, food.price ?? 0), 0);
    return Math.max(10, Math.ceil(highest));
  }, [foods]);

  const categories = useMemo(() => {
    const unique = new Set(
      foods.map((food) => food.category).filter(Boolean) as string[]
    );
    return Array.from(unique).sort();
  }, [foods]);

  const tags = useMemo(() => {
    const unique = new Set(foods.flatMap((food) => food.tags ?? []));
    return Array.from(unique).slice(0, 12);
  }, [foods]);

  const filteredFoods = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let result = foods.filter((food) => {
      const name = (food.name ?? "").toLowerCase();
      const matchesSearch = !query || name.includes(query);
      const matchesCategory =
        selectedCategories.length === 0 ||
        (food.category ? selectedCategories.includes(food.category) : false);
      const matchesPrice = (food.price ?? 0) <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sort === "price-asc") {
      result = [...result].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    } else if (sort === "price-desc") {
      result = [...result].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }

    return result;
  }, [foods, searchQuery, selectedCategories, maxPrice, sort]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  };

  const hasFilters =
    !loading &&
    (searchQuery.trim() !== "" ||
      selectedCategories.length > 0 ||
      maxPrice < priceCeiling);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setMaxPrice(priceCeiling);
    setSort("newest");
  };

  return (
    <div className="mt-14 min-h-screen bg-gray-100 p-4">
      {error ? (
        <div className="mx-auto max-w-md rounded-xl bg-white p-8 text-center shadow">
          <p className="text-lg font-semibold text-red-500">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-[#FF9F0D] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#ff8700]"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="rounded-md border border-gray-300 bg-white p-2 text-sm focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    Sort By: {option.label}
                  </option>
                ))}
              </select>
              <p className="text-sm text-gray-500" aria-live="polite">
                {loading ? "Loading products…" : `${filteredFoods.length} products`}
              </p>
            </div>
            {hasFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-[#FF9F0D] underline-offset-2 hover:underline"
              >
                Clear filters
              </button>
            ) : null}
          </header>

          <div className="flex flex-wrap gap-6">
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:w-3/4">
              {loading ? (
                Array.from({ length: 6 }).map((_, index) => (
                  <SkeletonCard key={index} />
                ))
              ) : filteredFoods.length === 0 ? (
                <div className="col-span-full rounded-xl bg-white p-10 text-center text-gray-500">
                  <p className="text-xl">No products available.</p>
                  {hasFilters ? (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-4 text-sm font-medium text-[#FF9F0D] hover:underline"
                    >
                      Clear filters
                    </button>
                  ) : null}
                </div>
              ) : (
                filteredFoods.map((food) => {
                  const imageUrl = food.image ? urlFor(food.image) : null;
                  const onSale =
                    typeof food.originalPrice === "number" &&
                    typeof food.price === "number" &&
                    food.originalPrice > food.price;

                  return (
                    <Link
                      key={food._id}
                      href={`/Shop/${food._id}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FF9F0D]/40 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={food.name ?? "Food item"}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm text-gray-400">
                            No image available
                          </div>
                        )}
                        {onSale ? (
                          <span className="absolute left-3 top-3 rounded-full bg-[#FF9F0D] px-2 py-0.5 text-xs font-bold text-black">
                            Sale
                          </span>
                        ) : null}
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="text-lg font-bold text-gray-900 transition-colors duration-150 group-hover:text-[#FF9F0D]">
                          {food.name ?? "Untitled item"}
                        </h3>
                        {food.category ? (
                          <p className="text-xs uppercase tracking-wide text-gray-400">
                            {food.category}
                          </p>
                        ) : null}
                        <div className="mt-auto flex items-center gap-2 pt-2">
                          <span className="font-bold text-[#FF9F0D]">
                            {formatPrice(food.price ?? 0)}
                          </span>
                          {onSale ? (
                            <span className="text-sm text-gray-400 line-through">
                              {formatPrice(food.originalPrice ?? 0)}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>

            <aside className="mt-4 w-full lg:mt-0 lg:w-1/4 lg:pl-4">
              <div className="mb-4 mt-3">
                <label htmlFor="product-search" className="sr-only">
                  Search products
                </label>
                <input
                  id="product-search"
                  type="text"
                  placeholder="Search Product"
                  className="w-full rounded-md border border-gray-300 bg-[#FF9F0D1A] p-2 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>

              <div className="mb-4 flex flex-col gap-3">
                <h2 className="mb-2 text-[20px] font-bold">Category</h2>
                {categories.length === 0 && !loading ? (
                  <p className="text-sm text-gray-500">No categories yet.</p>
                ) : (
                  <ul className="flex flex-col gap-4">
                    {categories.map((category) => (
                      <li key={category}>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() => toggleCategory(category)}
                            className="mr-2 h-4 w-4 rounded border-gray-300 accent-[#FF9F0D]"
                          />
                          {category}
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mb-4 pt-4">
                <h2 className="mb-2 text-lg font-bold">Filter by Price</h2>
                <input
                  type="range"
                  min={0}
                  max={priceCeiling}
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                  aria-label={`Maximum price ${formatPrice(maxPrice)}`}
                  className="w-full accent-[#FF9F0D]"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Up to {formatPrice(maxPrice)}
                </p>
              </div>

              <div className="mb-4">
                <h2 className="mb-2 text-[20px] font-bold">Latest Products</h2>
                <ul className="flex flex-col gap-4">
                  {filteredFoods.slice(0, 5).map((food) => (
                    <li key={food._id}>
                      <Link
                        href={`/Shop/${food._id}`}
                        className="text-gray-700 transition-colors hover:text-[#FF9F0D]"
                      >
                        {food.name ?? "Untitled item"} — {formatPrice(food.price ?? 0)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {tags.length > 0 ? (
                <div>
                  <h2 className="mb-2 pt-4 text-lg font-bold">Product Tags</h2>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-gray-200 px-2 py-1 text-sm text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
