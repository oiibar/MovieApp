import { fetchFromTMDB } from "./tmdbClient";
import { Movie, MoviesResponse, MovieVideo, MovieListResult } from "./types";

const toListResult = (data: MoviesResponse): MovieListResult => ({
    movies: data.results,
    page: data.page,
    total_pages: data.total_pages,
    total_results: data.total_results,
});

export const fetchTopRatedMovies = async (page = 1): Promise<MovieListResult> =>
    toListResult(await fetchFromTMDB<MoviesResponse>("movie/top_rated", { page }));

export const fetchTrendingMovies = async (page = 1): Promise<MovieListResult> =>
    toListResult(await fetchFromTMDB<MoviesResponse>("trending/movie/day", { page }));

export const searchMovies = async (query: string, page = 1): Promise<MovieListResult> =>
    toListResult(await fetchFromTMDB<MoviesResponse>("search/movie", { query, page }));

export const fetchSimilarMovies = async (id: number, page = 1): Promise<MovieListResult> =>
    toListResult(await fetchFromTMDB<MoviesResponse>(`movie/${id}/similar`, { page }));

export const fetchMovieDetails = (id: number): Promise<Movie> =>
    fetchFromTMDB<Movie>(`movie/${id}`);

export const fetchMovieVideo = (id: number): Promise<MovieVideo> =>
    fetchFromTMDB<MovieVideo>(`movie/${id}/videos`);
