import { fetchFromTMDB } from "./tmdbClient";
import { TVShow, TVShowResponse, TVShowVideo, TVShowListResult } from "./types";

const toListResult = (data: TVShowResponse): TVShowListResult => ({
    tvShows: data.results,
    page: data.page,
    total_pages: data.total_pages,
    total_results: data.total_results,
});

export const fetchTopRatedTVShows = async (page = 1): Promise<TVShowListResult> =>
    toListResult(await fetchFromTMDB<TVShowResponse>("tv/top_rated", { page }));

export const fetchTrendingTVShows = async (page = 1): Promise<TVShowListResult> =>
    toListResult(await fetchFromTMDB<TVShowResponse>("trending/tv/day", { page }));

export const searchTVShows = async (query: string, page = 1): Promise<TVShowListResult> =>
    toListResult(await fetchFromTMDB<TVShowResponse>("search/tv", { query, page }));

export const fetchSimilarTVShows = async (id: number, page = 1): Promise<TVShowListResult> =>
    toListResult(await fetchFromTMDB<TVShowResponse>(`tv/${id}/similar`, { page }));

export const fetchTVShowDetails = (id: number): Promise<TVShow> =>
    fetchFromTMDB<TVShow>(`tv/${id}`);

export const fetchTVShowVideo = (id: number): Promise<TVShowVideo> =>
    fetchFromTMDB<TVShowVideo>(`tv/${id}/videos`);
