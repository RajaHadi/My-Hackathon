"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import F1 from "../../../public/FooterImg/Mask Group.png";
import F2 from "../../../public/FooterImg/Mask Group (1).png";
import F3 from "../../../public/FooterImg/Mask Group (2).png";

const usefulLinks = [
  { label: "About", href: "/About" },
  { label: "Blog", href: "/Blog" },
  { label: "Menu", href: "/Menu" },
  { label: "Shop", href: "/Shop" },
  { label: "Cart", href: "/Cart" },
  { label: "Contact", href: "/#contact" },
];

const helpLinks = [
  { label: "FAQ", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Reporting", href: "#" },
  { label: "Documentation", href: "#" },
  { label: "Support Policy", href: "#" },
  { label: "Privacy", href: "#" },
];

const recentPosts = [
  { image: F1, date: "20 Feb 2022", title: "Keep Your Business" },
  { image: F2, date: "20 Feb 2022", title: "Keep Your Business" },
  { image: F3, date: "20 Feb 2022", title: "Keep Your Business" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setMessage("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <footer id="contact" className="bg-black py-8 text-white">
      <div className="container mx-auto flex flex-col items-center justify-between border-b border-gray-700 px-4 pb-8 md:flex-row">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">
            <span className="text-[#FF9F0D]">St</span>ill You Need Our Support?
          </h2>
          <p className="mt-2 text-sm">
            Dont wait make a smart &amp; logical quote here. Its pretty easy.
          </p>
        </div>

        <form
          onSubmit={handleSubscribe}
          aria-label="Newsletter subscription"
          className="mt-4 w-full md:mt-0 md:w-auto"
        >
          <div className="flex">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter Your Email"
              className="w-full rounded-l-md bg-[#FF9F0D] px-4 py-2 text-black placeholder-black/70 focus:outline-none focus:ring-2 focus:ring-white md:w-auto"
            />
            <button
              type="submit"
              className="rounded-r-md bg-white px-4 py-2 font-semibold text-[#FF9F0D] transition-colors hover:bg-gray-100"
            >
              Subscribe Now
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-1 min-h-[1rem] text-xs text-[#FF9F0D]">
            {message}
          </p>
        </form>
      </div>

      <div className="container mx-auto mt-8 grid gap-8 px-4 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold">About Us</h3>
          <p className="mt-4 text-sm">
            Corporate clients and leisure travelers have been relying on
            Groundlink for dependable safe and professional chauffeured car
            service in major cities across the world
          </p>
          <div className="mt-4">
            <h4 className="font-semibold">Opening Hours</h4>
            <p>Mon - Sat: 9:00 - 6:00</p>
            <p>Sunday: Closed</p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold">Useful Links</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {usefulLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-[#FF9F0D]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold">Help?</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {helpLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-[#FF9F0D]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold">Recent Posts</h3>
          <ul className="mt-4 space-y-4">
            {recentPosts.map((post, index) => (
              <li key={index} className="flex items-center text-sm">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded">
                  <Image
                    src={post.image}
                    alt=""
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400">{post.date}</p>
                  <p>{post.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container mx-auto mt-8 border-t border-gray-700 px-4 pt-4 text-center">
        <p className="text-sm">
          Copyright &copy; 2025 by Bolan Restaurant. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
