import React from "react";
import MoviesList from "@/components/MoviePage/MoviesList";
import { Movie, MovieVideo } from "@/api/types";
interface Props {
    similarMovies: Movie[];
}

const Similar: React.FC<Props> = ({similarMovies}) => {
    if(similarMovies.length === 0) return <div>No similar movies found</div>

    return (
        <section className="w-full container pb-28 pt-10 flex flex-col gap-10">
            <MoviesList
                listTitle="Similar Movies"
                media={similarMovies}
                type="movies"
            />
        </section>
    );
};

export default Similar;