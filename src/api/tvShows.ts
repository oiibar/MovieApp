import { fetchFromTMDB } from "./tmdbClient";
import { TVShow, TVShowResponse, TVShowVideo, TVShowListResult } from "./types";

// Top Rated
export const fetchTopRatedTVShows = async (page = 1): Promise<TVShowListResult> => {
    const data = await fetchFromTMDB<TVShowResponse>(
        "tv/top_rated",
        { page },
        { next: { revalidate: 3600 } }
    );
    return {
        tvShows: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// Trending
export const fetchTrendingTVShows = async (page = 1): Promise<TVShowListResult> => {
    const data = await fetchFromTMDB<TVShowResponse>(
        "trending/tv/day",
        { page },
        { next: { revalidate: 3600 } }
    );
    return {
        tvShows: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// Search
export const searchTVShows = async (query: string, page = 1): Promise<TVShowListResult> => {
    const data = await fetchFromTMDB<TVShowResponse>("search/tv", { query, page });
    return {
        tvShows: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// Similar
export const fetchSimilarTVShows = async (series_id: number, page = 1): Promise<TVShowListResult> => {
    const data = await fetchFromTMDB<TVShowResponse>(`tv/${series_id}/similar`, { page });
    return {
        tvShows: data.results,
        page: data.page,
        total_pages: data.total_pages,
        total_results: data.total_results,
    };
};

// HomeInfo (single entity)
export const fetchTVShowDetails = (id: number): Promise<TVShow> =>
    fetchFromTMDB<TVShow>(`tv/${id}`);

// Videos (single entity)
export const fetchTVShowVideo = (id: number): Promise<TVShowVideo> =>
    fetchFromTMDB<TVShowVideo>(`tv/${id}/videos`);
