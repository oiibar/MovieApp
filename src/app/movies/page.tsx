import type { Metadata } from "next";
import { fetchTrendingMovies } from "@/api/movies";
import Movies from "@/components/MoviePage/Movies";

export const metadata: Metadata = { title: "Movies" };

const MoviesPage = async () => {
  const trendingMovies = await fetchTrendingMovies(1);

  return <Movies trendingMovies={trendingMovies} />;
};

export default MoviesPage;
