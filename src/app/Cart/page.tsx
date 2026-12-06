"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import Footer from "../HomeComponents/Footer";
import Navbar from "../Navbar";
import { formatPrice } from "@/lib/format";

type CartItem = {
  id: string;
  _id?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

export default function ShoppingCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const parsedCart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

    const initializedCart = parsedCart.map((item) => ({
      ...item,
      id: item._id || item.id,
      price: Number(item.price) || 0,
      quantity: Math.max(1, Number(item.quantity) || 1),
    }));

    setCartItems(initializedCart);
    setReady(true);
  }, []);

  const persist = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem("cart", JSON.stringify(items));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingCharge = cartItems.length > 0 ? 10 : 0;
  const totalAmount = subtotal + shippingCharge;

  const removeItem = (id: string) => {
    persist(cartItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    const safeQuantity = Number.isFinite(quantity) ? Math.max(1, Math.floor(quantity)) : 1;
    persist(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: safeQuantity } : item
      )
    );
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100">
        <header className="bg-black p-6 text-center text-white">
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
        </header>

        <div className="mx-auto mt-10 max-w-5xl rounded-lg bg-white p-4 shadow-lg sm:p-6">
          {!ready ? (
            <p className="py-10 text-center text-gray-500">Loading your cart…</p>
          ) : cartItems.length === 0 ? (
            <div className="py-10 text-center text-gray-500">
              <h2 className="text-xl font-semibold">Your cart is empty!</h2>
              <p className="mt-2 text-sm">Browse the menu and add something tasty.</p>
              <Link
                href="/Shop"
                className="mt-6 inline-block rounded-md bg-[#FF9F0D] px-6 py-2 font-semibold text-white transition-colors hover:bg-[#ff8700]"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <caption className="sr-only">Items in your shopping cart</caption>
                  <thead>
                    <tr className="border-b border-gray-300 text-left text-sm sm:text-base">
                      <th scope="col" className="p-2 sm:p-4">Product</th>
                      <th scope="col" className="p-2 sm:p-4">Price</th>
                      <th scope="col" className="p-2 sm:p-4">Quantity</th>
                      <th scope="col" className="p-2 sm:p-4">Total</th>
                      <th scope="col" className="p-2 sm:p-4">Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-gray-200 text-sm sm:text-base"
                      >
                        <td className="flex items-center p-2 sm:p-4">
                          <div className="mr-2 h-12 w-12 flex-shrink-0 overflow-hidden rounded-md bg-gray-100 sm:mr-4 sm:h-16 sm:w-16">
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
                          <span className="max-w-[200px] truncate md:max-w-none">
                            {item.name}
                          </span>
                        </td>
                        <td className="p-2 sm:p-4">{formatPrice(item.price)}</td>
                        <td className="p-2 sm:p-4">
                          <label htmlFor={`qty-${item.id}`} className="sr-only">
                            Quantity for {item.name}
                          </label>
                          <input
                            id={`qty-${item.id}`}
                            type="number"
                            value={item.quantity}
                            onChange={(event) =>
                              updateQuantity(item.id, Number(event.target.value))
                            }
                            className="w-12 border p-1 text-center sm:w-16 sm:p-2"
                            min={1}
                          />
                        </td>
                        <td className="p-2 sm:p-4">
                          {formatPrice(item.price * item.quantity)}
                        </td>
                        <td className="p-2 sm:p-4">
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name} from cart`}
                            className="rounded p-1 text-red-500 transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-col gap-4 md:flex-row">
                <div className="w-full md:w-1/2">
                  <label htmlFor="coupon" className="sr-only">
                    Coupon code
                  </label>
                  <input
                    id="coupon"
                    type="text"
                    placeholder="Enter coupon code"
                    className="w-full rounded-md border p-3 text-sm focus:border-[#FF9F0D] focus:outline-none focus:ring-2 focus:ring-[#FF9F0D]/30 sm:text-base"
                  />
                  <button
                    type="button"
                    className="mt-2 w-full rounded-md bg-[#FF9F0D] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#ff8700] sm:text-base md:w-auto"
                  >
                    Apply
                  </button>
                </div>

                <div className="w-full rounded-md bg-gray-100 p-4 shadow-md sm:p-6 md:w-1/2">
                  <h2 className="text-lg font-semibold">Total Bill</h2>
                  <div className="mt-2 flex justify-between">
                    <span>Cart Subtotal:</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="mt-2 flex justify-between">
                    <span>Shipping Charge:</span>
                    <span>{formatPrice(shippingCharge)}</span>
                  </div>
                  <div className="mt-4 flex justify-between text-lg font-bold">
                    <span>Total Amount:</span>
                    <span>{formatPrice(totalAmount)}</span>
                  </div>
                  <Link
                    href="/CheckOut"
                    className="mt-4 block w-full rounded-md bg-[#FF9F0D] py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-[#ff8700] sm:text-base"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
