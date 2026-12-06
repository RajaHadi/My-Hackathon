"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import SearchIcon from "../../public/NavbarIcons/MagnifyingGlass.png";
import CartIcon from "../../public/NavbarIcons/Handbag.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/Menu", label: "Menu" },
  { href: "/Blog", label: "Blog" },
  { href: "/About", label: "About" },
  { href: "/Shop", label: "Shop" },
  { href: "/#contact", label: "Contact" },
];

const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link href="/" className="text-2xl font-bold text-white">
          Bolan<span className="text-[#FF9F0D]"> Restaurant</span>
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-white/80 transition-colors duration-150 hover:text-[#FF9F0D]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/Shop"
            aria-label="Search products"
            className="hidden rounded-full p-2 transition-colors duration-150 hover:bg-white/10 sm:inline-flex"
          >
            <Image src={SearchIcon} alt="" width={20} height={20} />
          </Link>

          <div className="flex items-center">
            {clerkEnabled ? (
              <>
                <SignedOut>
                  <SignInButton mode="modal">
                    <button
                      type="button"
                      className="rounded-lg bg-[#FF9F0D] px-4 py-1.5 text-sm font-semibold text-white shadow-md transition-all duration-150 ease-out hover:bg-[#ff8700] hover:shadow-lg active:scale-95 motion-reduce:transform-none"
                    >
                      Sign In
                    </button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <UserButton
                    appearance={{
                      elements: {
                        userButtonTrigger:
                          "rounded-full ring-2 ring-[#FF9F0D] ring-offset-2 ring-offset-black",
                      },
                    }}
                  />
                </SignedIn>
              </>
            ) : (
              <span className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white/70">
                Guest
              </span>
            )}
          </div>

          <Link
            href="/Cart"
            aria-label="View cart"
            className="rounded-full p-2 transition-colors duration-150 hover:bg-white/10"
          >
            <Image src={CartIcon} alt="" width={22} height={22} />
          </Link>

          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-md p-2 text-white transition-colors duration-150 hover:bg-white/10 lg:hidden"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!isOpen} className="lg:hidden">
        <ul className="flex flex-col gap-1 border-t border-white/10 px-4 py-3">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-2 text-white/80 transition-colors duration-150 hover:bg-white/5 hover:text-[#FF9F0D]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
