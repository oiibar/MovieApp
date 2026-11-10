import { Movie, TVShow, MediaType } from "@/api/types";
import MovieListItem from "@/components/MoviePage/MovieListItem";

const MediaGrid = ({
    medias,
    isLoading,
    error,
    type,
}: {
    medias: (Movie | TVShow)[];
    isLoading: boolean;
    error: string | null;
    type: MediaType;
}) => {
    if (error) return <div className="text-center text-red-500 text-2xl">{error}</div>;
    if (!isLoading && medias.length === 0)
        return <div className="text-center text-2xl">Nothing found.</div>;

    return (
        <div
            aria-busy={isLoading}
            className={`flex justify-center flex-wrap gap-4 transition-opacity ${
                isLoading ? "opacity-50 pointer-events-none" : ""
            }`}
        >
            {medias.map((media) => (
                <MovieListItem
                    key={media.id}
                    id={media.id}
                    title={"title" in media ? media.title : media.name}
                    posterPath={media.poster_path}
                    type={type}
                />
            ))}
        </div>
    );
};

export default MediaGrid;
