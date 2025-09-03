import React from "react";
import Header from "@/components/Layout/Header";
import Similar from '@/components/MovieDetails/Similar';
import Trailers from "@/components/MovieDetails/Trailers";
import Details from "@/components/MovieDetails/Details";
import { Movie, MovieVideo } from "@/api/types";
interface Props {
  movie: Movie;
  movieVideo: MovieVideo;
  similarMovies: Movie[];
}

const MovieDetails: React.FC<Props> = ({
  movie,
  movieVideo,
  similarMovies,
}) => {

  return (
    <main>
        <Header className="absolute top-0 left-0 right-0 z-50 bg-transparent" />
        <Details movie={movie} />
        <Similar similarMovies={similarMovies} />
        <Trailers movieVideo={movieVideo} />
    </main>
  );
};

export default MovieDetails;
