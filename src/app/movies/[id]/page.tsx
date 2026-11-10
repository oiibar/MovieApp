import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchMovieDetails,
  fetchMovieVideo,
  fetchSimilarMovies,
} from "@/api/movies";
import { isNotFound } from "@/api/tmdbClient";
import MovieDetails from "@/components/MovieDetails/MovieDetails";

interface Params {
  params: {
    id: string;
  };
}

const parseId = (id: string) => {
  const movieId = Number(id);
  if (!Number.isInteger(movieId) || movieId <= 0) notFound();
  return movieId;
};

const getMovie = async (movieId: number) => {
  try {
    return await fetchMovieDetails(movieId);
  } catch (error) {
    if (isNotFound(error)) notFound();
    throw error;
  }
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const movie = await getMovie(parseId(params.id));
  return { title: movie.title, description: movie.overview };
}

const MoviePage = async ({ params }: Params) => {
  const movieId = parseId(params.id);

  // Resolve details first so an unknown id renders 404 instead of failing on related requests.
  const movie = await getMovie(movieId);
  const [movieVideo, similarMovies] = await Promise.all([
    fetchMovieVideo(movieId),
    fetchSimilarMovies(movieId),
  ]);

  return (
    <MovieDetails
      movie={movie}
      movieVideo={movieVideo}
      similarMovies={similarMovies.movies}
    />
  );
};

export default MoviePage;
