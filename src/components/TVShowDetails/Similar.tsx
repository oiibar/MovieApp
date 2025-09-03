import React from "react";
import { TVShow } from "@/api/types";
import MoviesList from "@/components/MoviePage/MoviesList";
interface Props {
    similarTVShows: TVShow[];
}

const Similar: React.FC<Props> = ({similarTVShows}) => {
    if(similarTVShows.length === 0) return <div>No similar tv shows found</div>

    return (
        <section className="w-full container pb-28 pt-10 flex flex-col gap-10">
            <MoviesList
                listTitle="Similar TV Shows"
                media={similarTVShows}
                type="tvshows"
            />
        </section>
    );
};

export default Similar;
