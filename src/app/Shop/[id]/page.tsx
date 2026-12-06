"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "../../../sanity/lib/client";
import { formatPrice } from "@/lib/format";
import Navbar from "@/app/Navbar";
import Footer from "@/app/HomeComponents/Footer";

const builder = imageUrlBuilder(client);
const urlFor = (source: unknown) =>
  builder.image(source as never).width(1200).height(900).fit("crop").url();

type Product = {
  _id: string;
  name: string;
  category?: string;
  price?: number;
  originalPrice?: number;
  tags?: string[];
  image?: unknown;
  description?: string;
  available?: boolean;
};

type CartItem = {
  id: string;
  _id?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

export default function ProductDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;

    setProduct(null);
    setError(null);
    setStatus(null);
    setQuantity(1);
    setLoading(true);

    const fetchProduct = async () => {
      try {
        const query = `*[_type == "food" && _id == $id][0]{
          _id, name, category, price, originalPrice, tags, image, description, available
        }`;
        const data = await client.fetch<Product | null>(query, { id });
        if (!active) return;
        if (!data) {
          setError("We couldn't find that product.");
        } else {
          setProduct(data);
        }
      } catch (err) {
        if (!active) return;
        console.error("Failed to fetch product:", err);
        setError("We couldn't load this product. Please try again later.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  const imageUrl = useMemo(
    () => (product?.image ? urlFor(product.image) : null),
    [product]
  );

  const price = product?.price ?? 0;
  const originalPrice = product?.originalPrice;
  const onSale = typeof originalPrice === "number" && originalPrice > price;
  const discount =
    typeof originalPrice === "number" && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;
  const soldOut = product?.available === false;

  const addToCart = () => {
    if (!product || soldOut) return;

    try {
      const existingCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      ) as CartItem[];

      const index = existingCart.findIndex(
        (item) => item.id === product._id || item._id === product._id
      );

      if (index >= 0) {
        existingCart[index] = {
          ...existingCart[index],
          quantity: (existingCart[index].quantity || 1) + quantity,
        };
      } else {
        existingCart.push({
          id: product._id,
          _id: product._id,
          name: product.name,
          price,
          quantity,
          image: imageUrl ?? undefined,
        });
      }

      localStorage.setItem("cart", JSON.stringify(existingCart));
      setStatus(`${quantity} × ${product.name} added to your cart.`);
    } catch (err) {
      console.error("Error adding product to cart:", err);
      setStatus("Failed to add this product to your cart.");
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#FF9F0D]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/Shop"
                  className="transition-colors hover:text-[#FF9F0D]"
                >
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-gray-900" aria-current="page">
                {product?.name ?? "Product detail"}
              </li>
            </ol>
          </nav>

          {loading ? (
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12" aria-busy="true">
              <div className="aspect-[4/3] animate-pulse rounded-2xl bg-gray-200" />
              <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                <div className="h-10 w-3/4 animate-pulse rounded bg-gray-200" />
                <div className="h-8 w-1/3 animate-pulse rounded bg-gray-200" />
                <div className="h-24 w-full animate-pulse rounded bg-gray-200" />
                <div className="h-12 w-full animate-pulse rounded-full bg-gray-200" />
              </div>
            </div>
          ) : error || !product ? (
            <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
              <h1 className="text-2xl font-bold text-gray-900">
                Product not found
              </h1>
              <p className="mt-2 text-gray-500">
                {error ?? "This item is no longer available."}
              </p>
              <Link
                href="/Shop"
                className="mt-6 inline-flex rounded-full bg-[#FF9F0D] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#ff8700]"
              >
                Back to Shop
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-sm lg:aspect-auto">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    No image available
                  </div>
                )}
                {onSale ? (
                  <span className="absolute left-4 top-4 rounded-full bg-[#FF9F0D] px-3 py-1 text-xs font-bold text-black">
                    Sale
                  </span>
                ) : null}
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                {product.category ? (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9F0D]">
                    {product.category}
                  </p>
                ) : null}
                <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                  {product.name}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-3xl font-bold text-[#FF9F0D]">
                    {formatPrice(price)}
                  </span>
                  {onSale ? (
                    <span className="text-lg text-gray-400 line-through">
                      {formatPrice(originalPrice ?? 0)}
                    </span>
                  ) : null}
                  {onSale ? (
                    <span className="rounded-full bg-[#FF9F0D]/15 px-2.5 py-1 text-xs font-bold text-[#FF9F0D]">
                      Save {discount}%
                    </span>
                  ) : null}
                </div>

                <p className="mt-6 leading-relaxed text-gray-600">
                  {product.description ??
                    "A freshly prepared dish made with quality ingredients and served with care."}
                </p>

                {product.tags?.length ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="flex items-center rounded-full border border-gray-300 bg-white">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      disabled={quantity <= 1}
                      className="grid h-11 w-11 place-items-center rounded-l-full text-xl text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      &minus;
                    </button>
                    <span
                      className="w-10 text-center font-semibold text-gray-900"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        setQuantity((value) => Math.min(99, value + 1))
                      }
                      disabled={quantity >= 99}
                      className="grid h-11 w-11 place-items-center rounded-r-full text-xl text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={addToCart}
                    disabled={soldOut}
                    className="rounded-full bg-[#FF9F0D] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#ff8700] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {soldOut ? "Sold out" : "Add to Cart"}
                  </button>

                  <Link
                    href="/Cart"
                    className="rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:border-[#FF9F0D] hover:text-[#FF9F0D]"
                  >
                    View Cart
                  </Link>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 min-h-[1.25rem] text-sm font-medium text-green-600"
                >
                  {status}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-200 pt-6 text-sm">
                  <div>
                    <dt className="text-gray-500">Category</dt>
                    <dd className="mt-1 font-medium text-gray-900">
                      {product.category ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-gray-500">Availability</dt>
                    <dd className="mt-1 font-medium text-gray-900">
                      {soldOut ? "Out of stock" : "In stock"}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
