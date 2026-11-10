import React from "react";
import Link from "next/link";
import Poster from "@/components/Shared/Poster";
import { MediaType } from "@/api/types";

interface MovieListItemProps {
  id: number;
  title: string;
  posterPath: string | null;
  type: MediaType;
}

const MovieListItem: React.FC<MovieListItemProps> = ({
  id,
  title,
  posterPath,
  type,
}) => (
  <Link
    href={`/${type}/${id}`}
    className="flex flex-col items-center gap-2 group w-48 sm:w-64 flex-shrink-0"
  >
    <div className="w-full overflow-hidden rounded-xl">
      <Poster
        path={posterPath}
        alt={title}
        width={256}
        height={384}
        className="w-full h-72 sm:h-96 rounded-xl transition-transform duration-150 ease-in-out group-hover:scale-105"
      />
    </div>
    <p className="text-center text-sm text-white group-hover:text-orange transition-colors duration-150">
      {title}
    </p>
  </Link>
);

export default MovieListItem;
