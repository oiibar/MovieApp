import Link from "next/link";
import Button from "@/components/UI/Button";
import Poster from "@/components/Shared/Poster";
import { Movie } from "@/api/types";

interface HomeInfoProps {
  item: Movie;
  priority?: boolean;
}

const HomeInfo: React.FC<HomeInfoProps> = ({ item, priority }) => {
  const href = `/movies/${item.id}`;

  return (
    <div className="container bg-transparent pb-28 pt-48 flex flex-col md:flex-row gap-8 items-center justify-center">
      <div className="flex flex-col gap-8 max-w-lg px-8 md:px-0">
        <h2 className="text-4xl md:text-5xl font-bold">{item.title}</h2>
        <p className="text-sm line-clamp-5">{item.overview}</p>
        <div className="flex gap-2">
          <Button text="View Details" variant="glowing" href={href} />
          <Button text="Watch Trailer" href={`${href}#trailers`} />
        </div>
      </div>
      <Link href={href} className="hidden md:block flex-shrink-0">
        <Poster
          path={item.poster_path}
          alt={item.title}
          width={300}
          height={450}
          priority={priority}
          className="rounded-3xl"
        />
      </Link>
    </div>
  );
};

export default HomeInfo;
