const baseURL = "https://api.themoviedb.org/3";
const imageBaseURL = "https://image.tmdb.org/t/p";

// Cache TMDB responses for an hour; detail and list data change rarely.
const DEFAULT_REVALIDATE = 3600;

export class TMDBError extends Error {
    constructor(public status: number, endpoint: string) {
        super(`TMDB request to "${endpoint}" failed with status ${status}`);
        this.name = "TMDBError";
    }
}

export async function fetchFromTMDB<T>(
    endpoint: string,
    params?: Record<string, string | number>,
    revalidate = DEFAULT_REVALIDATE
): Promise<T> {
    // Server-only variable: never exposed to the browser bundle.
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
        throw new Error("TMDB_API_KEY is not set. Copy .env.example to .env.local and add your key.");
    }

    const url = new URL(`${baseURL}/${endpoint}`);
    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("language", "en-US");
    if (params) {
        Object.entries(params).forEach(([key, value]) =>
            url.searchParams.set(key, String(value))
        );
    }

    const res = await fetch(url, { next: { revalidate } });
    if (!res.ok) {
        throw new TMDBError(res.status, endpoint);
    }
    return (await res.json()) as T;
}

export const isNotFound = (error: unknown) =>
    error instanceof TMDBError && error.status === 404;

export const tmdbImage = (path: string | null | undefined, size = "w342") =>
    path ? `${imageBaseURL}/${size}${path}` : null;
