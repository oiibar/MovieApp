import Image from "next/image";
import logo from "@/assets/logo.png";
import bg from "@/assets/bg.jpg";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/tvshows", label: "TV Shows" },
];

const Footer: React.FC = () => {
  return (
    <footer
      className="bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg.src})` }}
    >
      <div className="container flex flex-col justify-center items-center gap-10 py-16 text-center">
        <Link href="/" className="flex items-center">
          <Image src={logo} alt="MovieMate logo" width={50} height={50} />
          <span className="text-2xl ml-2">MovieMate</span>
        </Link>
        <ul className="flex gap-8 text-sm sm:text-lg text-primary">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="hover:text-orange">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs font-medium text-[#a0a0a0] max-w-md">
          This product uses the{" "}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-orange"
          >
            TMDB
          </a>{" "}
          API but is not endorsed or certified by TMDB.
        </p>
        <p className="font-medium text-primary">© {new Date().getFullYear()} MovieMate</p>
      </div>
    </footer>
  );
};

export default Footer;
