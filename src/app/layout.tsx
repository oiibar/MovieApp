import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/styles/index.css";
import Footer from "@/components/Layout/Footer";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "MovieMate",
    template: "%s | MovieMate",
  },
  description: "Discover and search trending and top-rated movies and TV shows, powered by TMDB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
