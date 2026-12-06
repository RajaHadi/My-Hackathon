import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter, Great_Vibes } from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bolan Restaurant — Q-Commerce Food Platform",
  description:
    "Browse the menu, discover chefs, and order freshly prepared food delivered fast.",
};

const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tree = (
    <html lang="en" className={`${inter.variable} ${greatVibes.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );

  if (!clerkEnabled) {
    return tree;
  }

  return <ClerkProvider>{tree}</ClerkProvider>;
}
