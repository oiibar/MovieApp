import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/styles/index.css";
import dynamic from "next/dynamic";
const Footer = dynamic(() => import("@/components/Layout/Footer"));

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MovieMate",
  description: "MoviePage App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
