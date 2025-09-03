import { fetchFromTMDB } from "./tmdbClient";
import { Movie, MoviesResponse, MovieVideo, MovieListResult } from "./types";

// Top Rated
export const fetchTopRatedMovies = async (page = 1): Promise<MovieListResult> => {
    const data = await fetchFromTMDB<MoviesResponse>(
        "movie/top_rated",
        { page },
        { next: { revalidate: 3600 } }
    );
    return {
        movies: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// Trending
export const fetchTrendingMovies = async (page = 1): Promise<MovieListResult> => {
    const data = await fetchFromTMDB<MoviesResponse>(
        "trending/movie/day",
        { page },
        { next: { revalidate: 3600 } }
    );
    return {
        movies: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// Search
export const searchMovies = async (query: string, page = 1): Promise<MovieListResult> => {
    const data = await fetchFromTMDB<MoviesResponse>("search/movie", { query, page });
    return {
        movies: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// Similar Movies
export const fetchSimilarMovies = async (id: number, page = 1): Promise<MovieListResult> => {
    const data = await fetchFromTMDB<MoviesResponse>(`movie/${id}/similar`, { page });
    return {
        movies: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// MoviePage HomeInfo (single movie is fine as-is)
export const fetchMovieDetails = (id: number): Promise<Movie> =>
    fetchFromTMDB<Movie>(`movie/${id}`);

// MoviePage Video (also fine as-is)
export const fetchMovieVideo = (id: number): Promise<MovieVideo> =>
    fetchFromTMDB<MovieVideo>(`movie/${id}/videos`);
