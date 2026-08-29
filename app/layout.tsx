import type { Metadata } from "next";
import { Baloo_2, Figtree, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RupaWorks — inspiring creative youth",
  description:
    "RupaWorks is a Bandung, Indonesia highschool student collective running free art workshops for younger students at partner schools.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${baloo.variable} ${figtree.variable} ${jetbrains.variable} h-full`}
    >
      <body className="grain min-h-full">{children}</body>
    </html>
  );
}
