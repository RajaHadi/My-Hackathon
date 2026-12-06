"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/format";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

const SHIPPING_COST = 0;
const DISCOUNT_RATE = 0.25;
const TAX_RATE = 0.1;

export default function Checkout() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [ready, setReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const parsedCart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

    const validCart = parsedCart.map((item) => ({
      ...item,
      id: item.id || (item as { _id?: string })._id || "",
      price: Number(item.price) || 0,
      quantity: Math.max(1, Number(item.quantity) || 1),
    }));

    setCartItems(validCart);
    setSubtotal(
      validCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    );
    setReady(true);
  }, []);

  const discountedSubtotal = subtotal * (1 - DISCOUNT_RATE);
  const tax = discountedSubtotal * TAX_RATE;
  const total = discountedSubtotal + tax + SHIPPING_COST;

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;
    const totalInCents = Math.round(total * 100);
    router.push(`/payment?amount=${totalInCents}`);
  };

  const fields = [
    { id: "firstName", label: "First name", type: "text", placeholder: "First name", required: true },
    { id: "lastName", label: "Last name", type: "text", placeholder: "Last name", required: false },
    { id: "email", label: "Email address", type: "email", placeholder: "Email address", required: true },
    { id: "phone", label: "Phone number", type: "tel", placeholder: "Phone number", required: true },
    { id: "company", label: "Company", type: "text", placeholder: "Company", required: false },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6 py-16">
      <div className="w-full max-w-5xl rounded-lg bg-white p-8 shadow-lg">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-[20px] font-bold">Shipping Address</h2>
            <form onSubmit={(event) => event.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                {fields.slice(0, 2).map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="sr-only">
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                    />
                  </div>
                ))}
              </div>

              {fields.slice(2).map((field) => (
                <div key={field.id} className="mt-4">
                  <label htmlFor={field.id} className="sr-only">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                  />
                </div>
              ))}

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="country" className="sr-only">
                    Country
                  </label>
                  <select
                    id="country"
                    className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                  >
                    <option>Choose country</option>
                    <option>Pakistan</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="city" className="sr-only">
                    City
                  </label>
                  <select
                    id="city"
                    className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                  >
                    <option>Choose city</option>
                    <option>Karachi</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="zip" className="sr-only">
                    Zip code
                  </label>
                  <input
                    id="zip"
                    type="text"
                    placeholder="Zip code"
                    className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                  />
                </div>
                <div>
                  <label htmlFor="address1" className="sr-only">
                    Address 1
                  </label>
                  <input
                    id="address1"
                    type="text"
                    placeholder="Address 1"
                    className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="address2" className="sr-only">
                  Address 2
                </label>
                <input
                  id="address2"
                  type="text"
                  placeholder="Address 2"
                  className="w-full rounded-lg border border-gray-300 p-3 focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30"
                />
              </div>
            </form>
          </div>

          <div>
            <h2 className="mb-6 text-lg font-semibold">Order Summary</h2>
            <div className="space-y-4">
              {!ready ? (
                <p className="text-sm text-gray-500">Loading your order…</p>
              ) : cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <div
                    key={item.id || index}
                    className="flex items-center justify-between border-b pb-4"
                  >
                    <div className="h-16 w-16 overflow-hidden rounded-lg bg-gray-100">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                          N/A
                        </div>
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <h3 className="text-[16px] font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                      <p className="text-sm font-bold">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No items in the cart.{" "}
                  <Link href="/Shop" className="font-medium text-[#FF9F0D] hover:underline">
                    Browse the shop
                  </Link>
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <div className="flex justify-between text-sm">
                <p>Sub-total</p>
                <p>{formatPrice(subtotal)}</p>
              </div>
              <div className="flex justify-between text-sm">
                <p>Shipping</p>
                <p>{SHIPPING_COST === 0 ? "Free" : formatPrice(SHIPPING_COST)}</p>
              </div>
              <div className="flex justify-between text-sm">
                <p>Discount</p>
                <p>{DISCOUNT_RATE * 100}%</p>
              </div>
              <div className="flex justify-between text-sm">
                <p>Tax</p>
                <p>{formatPrice(tax)}</p>
              </div>
              <div className="mt-4 flex justify-between text-lg font-bold">
                <p>Total</p>
                <p>{formatPrice(total)}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={cartItems.length === 0}
              className="mt-6 w-full rounded-lg bg-[#FF9F0D] px-6 py-2 text-white transition-colors hover:bg-[#ff8700] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Place an order
            </button>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link href="/Cart" className="text-gray-500 underline">
            Back to cart
          </Link>
        </div>
      </div>
    </div>
  );
}
