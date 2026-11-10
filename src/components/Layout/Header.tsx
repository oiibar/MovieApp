"use client";
import Image from "next/image";
import logo from "@/assets/logo.png";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface HeaderProps {
  className?: string;
  style?: React.CSSProperties;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/tvshows", label: "TV Shows" },
];

const Header: React.FC<HeaderProps> = ({ className = "", style }) => {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`bg-cover bg-center bg-no-repeat ${className}`}
      style={style}
    >
      <nav className="container py-6 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image src={logo} alt="MovieMate logo" width={50} height={50} priority />
          <span className="text-2xl hidden md:block ml-2">MovieMate</span>
        </Link>
        <ul className="flex gap-4 font-bold">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`inline-block hover:scale-110 text-sm transition-transform duration-150 ${
                  isActive(href) ? "border-b-2 border-orange" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
