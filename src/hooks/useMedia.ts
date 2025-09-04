"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MovieListResult, TVShowListResult } from "@/api/types";
import { fetchTrendingMovies, searchMovies } from "@/api/movies";
import { fetchTrendingTVShows, searchTVShows } from "@/api/tvShows";
import useDebounce from "@/hooks/useDebounce";

export function useMedia(initialMovies: MovieListResult) {
    const [query, setQuery] = useState<string>("");
    const [page, setPage] = useState<number>(1);
    const [moviesToDisplay, setMoviesToDisplay] = useState<MovieListResult>(initialMovies || []);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const debouncedQuery = useDebounce(query, 500);
    const router = useRouter();

    useEffect(() => {
        if (!debouncedQuery.trim() && page < 1) return;

        const fetchMovies = async () => {
            setIsLoading(true);
            setError(null);

            try {
                let results: MovieListResult;

                if (!debouncedQuery.trim()) {
                    results = await fetchTrendingMovies(page);
                } else {
                    results = await searchMovies(debouncedQuery, page);
                }
                setMoviesToDisplay(results);
            } catch {
                setError("An error occurred while fetching movies.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovies();
    }, [debouncedQuery, page]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/movies/${encodeURIComponent(query.trim())}`);
        }
    };

    return {
        query,
        setQuery,
        page,
        setPage,
        moviesToDisplay,
        isLoading,
        error,
        handleSubmit,
    };
}
