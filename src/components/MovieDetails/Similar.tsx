import React from "react";
import { Movie } from "@/api/types";
import MoviesList from "@/components/MoviePage/MoviesList";

interface Props {
    similarMovies: Movie[];
}

const Similar: React.FC<Props> = ({ similarMovies }) => {
    if (similarMovies.length === 0) return null;

    return (
        <section className="w-full container pt-10 flex flex-col gap-10">
            <MoviesList listTitle="Similar Movies" media={similarMovies} type="movies" showViewMore={false} />
        </section>
    );
};

export default Similar;
