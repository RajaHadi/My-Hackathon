"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "../../../sanity/lib/client";
import { formatPrice } from "@/lib/format";
import Navbar from "@/app/Navbar";
import Footer from "@/app/HomeComponents/Footer";

const builder = imageUrlBuilder(client);
const urlFor = (source: unknown) =>
  builder.image(source as never).width(1200).height(800).fit("crop").url();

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
  const router = useRouter();

  useEffect(() => {
    let active = true;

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

  const addToCart = () => {
    if (!product) return;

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
          quantity: (existingCart[index].quantity || 1) + 1,
        };
      } else {
        existingCart.push({
          id: product._id,
          _id: product._id,
          name: product.name,
          price: product.price ?? 0,
          quantity: 1,
          image: product.image ? urlFor(product.image) : undefined,
        });
      }

      localStorage.setItem("cart", JSON.stringify(existingCart));
      setStatus(`${product.name} has been added to your cart.`);
    } catch (err) {
      console.error("Error adding product to cart:", err);
      setStatus("Failed to add this product to your cart.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="bg-black">
        <h1 className="p-10 text-center text-3xl font-bold text-white sm:text-5xl">
          Product Detail
        </h1>
      </div>

      <main className="mt-10 min-h-screen bg-gray-100 p-4">
        <button
          type="button"
          className="mb-4 rounded-xl bg-[#FF9F0D] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#ff8700]"
          onClick={() => router.back()}
        >
          Go Back
        </button>

        {loading ? (
          <div className="rounded-lg bg-white p-4 shadow-md">
            <div className="h-60 w-full animate-pulse rounded bg-gray-200" />
            <div className="mt-4 h-6 w-1/2 animate-pulse rounded bg-gray-200" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-gray-200" />
            <div className="mt-3 h-4 w-1/4 animate-pulse rounded bg-gray-200" />
          </div>
        ) : error || !product ? (
          <div className="rounded-lg bg-white p-8 text-center shadow-md">
            <p className="text-lg font-semibold text-red-500">
              {error ?? "Product not found."}
            </p>
            <button
              type="button"
              onClick={() => router.push("/Shop")}
              className="mt-4 rounded-lg bg-[#FF9F0D] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#ff8700]"
            >
              Back to Shop
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
            <div className="relative h-60 w-full overflow-hidden rounded-md bg-gray-100">
              {product.image ? (
                <Image
                  src={urlFor(product.image)}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center text-gray-400">
                  No image available
                </div>
              )}
            </div>

            <h2 className="mt-4 text-2xl font-bold">{product.name}</h2>
            <p className="text-lg text-gray-600">{product.description}</p>
            <div className="mt-2 flex items-center gap-3">
              <p className="text-xl text-[#FF9F0D]">
                {formatPrice(product.price ?? 0)}
              </p>
              {typeof product.originalPrice === "number" &&
              product.originalPrice > (product.price ?? 0) ? (
                <p className="text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              ) : null}
            </div>

            {product.category ? (
              <p className="mt-2 text-gray-700">Category: {product.category}</p>
            ) : null}

            <div className="mt-4">
              <h3 className="text-lg font-bold">Tags:</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags?.length ? (
                  product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-gray-200 px-2 py-1 text-sm text-gray-700"
                    >
                      {tag}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500">No tags available</span>
                )}
              </div>
            </div>

            <button
              type="button"
              className="mt-6 rounded bg-[#FF9F0D] px-4 py-2 font-bold text-white transition-colors hover:bg-[#ff8700]"
              onClick={addToCart}
            >
              Add to Cart
            </button>

            <p
              role="status"
              aria-live="polite"
              className="mt-3 min-h-[1.25rem] text-sm font-medium text-green-600"
            >
              {status}
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
