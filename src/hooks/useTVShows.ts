"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TVShowListResult } from "@/api/types";
import { fetchTrendingTVShows, searchTVShows } from "@/api/tvShows";
import useDebounce from "@/hooks/useDebounce";

export function useTVShows(initialTVShows: TVShowListResult) {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [tvShowsToDisplay, setTVShowsToDisplay] = useState<TVShowListResult>(initialTVShows || []);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const debouncedQuery = useDebounce(query, 300);
    const router = useRouter();

    useEffect(() => {
        if (!debouncedQuery.trim() && page < 1) return;

        const fetchTVShows = async () => {
            setIsLoading(true);
            setError(null);

            try {
                let results: TVShowListResult;

                if (!debouncedQuery.trim()) {
                    results = await fetchTrendingTVShows(page);
                } else {
                    results = await searchTVShows(debouncedQuery, page);
                }
                setTVShowsToDisplay(results);
            } catch {
                setError("An error occurred while fetching TV shows.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchTVShows();
    }, [debouncedQuery, page]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/tvshows/${encodeURIComponent(query.trim())}`);
        }
    };

    return {
        query,
        setQuery,
        page,
        setPage,
        tvShowsToDisplay,
        isLoading,
        error,
        handleSubmit,
    };
}
