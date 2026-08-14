import type { Metadata } from "next";
import { Inter, Stack_Sans_Headline } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const stackSansHeadline = Stack_Sans_Headline({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-stack-sans-headline",
});

export const metadata: Metadata = {
  title: "Libernet — The Next Gen Internet",
  description:
    "We are designing a new Internet from the ground up. Libernet is the Web3 the way it should always have been.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${stackSansHeadline.variable} h-full antialiased`}
    >
      <body className="bg-lb-white text-lb-ink font-sans flex min-h-full flex-col overflow-x-hidden font-light">
        {children}
      </body>
    </html>
  );
}
