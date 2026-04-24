import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { client } from "@/sanity/lib/client";
import { profileQuery } from "@/sanity/lib/queries";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arghyadip Sinha - Graphic Design Portfolio",
  description: "Personal portfolio for Arghyadip Sinha, a freelance graphic designer.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await client.fetch(profileQuery).catch(() => null);
  const name = profile?.name || "Arghyadip Sinha";

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.className} antialiased min-h-screen flex flex-col selection:bg-black selection:text-white bg-[#FFFCFE]`}
      >
        <Navbar name={name} />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
