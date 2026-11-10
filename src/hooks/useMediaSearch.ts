"use client";
import { useEffect, useRef, useState } from "react";
import useDebounce from "@/hooks/useDebounce";

interface Paginated {
    page: number;
    total_pages: number;
}

/**
 * Debounced search + pagination over a server-provided first page.
 * `fetchPage` receives the trimmed query (empty = trending) and page number.
 */
export function useMediaSearch<T extends Paginated>(
    initialData: T,
    fetchPage: (query: string, page: number) => Promise<T>,
    errorMessage = "Something went wrong while loading results."
) {
    const [query, setQuery] = useState("");
    const [pageState, setPageState] = useState({ query: "", page: 1 });
    const [data, setData] = useState<T>(initialData);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const debouncedQuery = useDebounce(query.trim(), 400);
    const isFirstRender = useRef(true);

    // Page is tied to the query it was chosen for; a new search starts at page 1.
    const page = pageState.query === debouncedQuery ? pageState.page : 1;
    const setPage = (newPage: number) => {
        setPageState({ query: debouncedQuery, page: newPage });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    useEffect(() => {
        // First page of trending results is already rendered on the server.
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        let ignore = false;
        setIsLoading(true);
        setError(null);

        fetchPage(debouncedQuery, page)
            .then((results) => {
                if (!ignore) setData(results);
            })
            .catch(() => {
                if (!ignore) setError(errorMessage);
            })
            .finally(() => {
                if (!ignore) setIsLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [debouncedQuery, page, fetchPage, errorMessage]);

    return {
        query,
        setQuery,
        page,
        setPage,
        totalPages: Math.min(data.total_pages, 500),
        data,
        isLoading,
        error,
    };
}
