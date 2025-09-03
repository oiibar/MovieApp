const apiKey = process.env.NEXT_PUBLIC_API_KEY!;
const baseURL = "https://api.themoviedb.org/3";

export async function fetchFromTMDB<T>(
    endpoint: string,
    params?: Record<string, any>,
    options?: RequestInit & { next?: { revalidate?: number } }
): Promise<T> {
    const url = new URL(`${baseURL}/${endpoint}`);
    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("language", "en-US");
    if (params) {
        Object.entries(params).forEach(([key, value]) =>
            url.searchParams.set(key, String(value))
        );
    }


    try {
        const res = await fetch(url.toString(), {
            ...options,
            cache: "no-store",
        });
        if (!res.ok) {
            throw new Error(`TMDB fetch failed: ${res.status}`);
        }
        return (await res.json()) as T;
    } catch (error) {
        console.error(`Failed to fetch ${endpoint}`, error);
        throw error;
    }
}
