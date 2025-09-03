import React from "react";
import {
  fetchMovieDetails,
  fetchMovieVideo,
  fetchSimilarMovies,
} from "@/api/movies";
import dynamic from "next/dynamic";
const MovieDetails = dynamic(() => import("@/components/MovieDetails/MovieDetails"));

interface Params {
  params: {
    id: string;
  };
}

const MoviePage: React.FC<Params> = async ({ params }) => {
  const { id } = params;
  const movieId = Number(id);

  const [movie, movieVideo, similarMovies] = await Promise.all([
      fetchMovieDetails(movieId),
      fetchMovieVideo(movieId),
      fetchSimilarMovies(movieId)
  ])

  return (
    <MovieDetails
      movie={movie}
      movieVideo={movieVideo}
      similarMovies={similarMovies.movies}
    />
  );
};

export default MoviePage;
