import React from "react";
import { Movie, TVShow, MediaType } from "@/api/types";
import Button from "@/components/UI/Button";
import MovieListItem from "@/components/MoviePage/MovieListItem";

interface MoviesListProps {
  listTitle: string;
  media?: (Movie | TVShow)[];
  type: MediaType;
  showViewMore?: boolean;
}

const MoviesList: React.FC<MoviesListProps> = ({
  listTitle,
  media = [],
  type,
  showViewMore = true,
}) => {
  if (media.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">{listTitle}</h3>
        {showViewMore && <Button text="View more" href={`/${type}`} />}
      </div>
      <div className="flex gap-4 overflow-x-auto scrollbar-hidden pb-2">
        {media.map((item) => (
          <MovieListItem
            key={item.id}
            id={item.id}
            title={"title" in item ? item.title : item.name}
            posterPath={item.poster_path}
            type={type}
          />
        ))}
      </div>
    </section>
  );
};

export default MoviesList;
