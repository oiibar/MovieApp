import {Movie, TVShow} from "@/api/types";
import MovieListItem from "@/components/MoviePage/MovieListItem";

const MediaGrid = ({
    medias,
    isLoading,
    error,
    type
}: {
    medias: Movie[] | TVShow[];
    isLoading: boolean;
    error: string | null;
    type: 'movies' | 'tvshows';
}) => {
    if (isLoading) return <div className="text-center text-2xl">Loading...</div>;
    if (error) return <div className="text-center text-red-500 text-2xl">{error}</div>;
    if (medias.length === 0) return <div className="text-center text-2xl">Not found!</div>;

    return (
        <div className="flex justify-center items-center flex-wrap gap-2">
            {medias.map((media) => (
                <MovieListItem
                    key={media.id}
                    id={media.id}
                    title={'title' in media ? media.title : media.name}
                    posterPath={media.poster_path}
                    type={type}
                />
            ))}
        </div>
    );
};

export default MediaGrid;