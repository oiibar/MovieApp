"use server";
// Server actions let client components browse/search TMDB without
// shipping the API key to the browser.
import { fetchTrendingMovies, searchMovies } from "./movies";
import { fetchTrendingTVShows, searchTVShows } from "./tvShows";

// TMDB caps paginated endpoints at 500 pages.
const clampPage = (page: number) => Math.min(Math.max(1, Math.floor(page) || 1), 500);

export async function getMovies(query: string, page: number) {
    const q = query.trim();
    return q ? searchMovies(q, clampPage(page)) : fetchTrendingMovies(clampPage(page));
}

export async function getTVShows(query: string, page: number) {
    const q = query.trim();
    return q ? searchTVShows(q, clampPage(page)) : fetchTrendingTVShows(clampPage(page));
}
