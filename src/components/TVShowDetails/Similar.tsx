import React from "react";
import { TVShow } from "@/api/types";
import MoviesList from "@/components/MoviePage/MoviesList";

interface Props {
    similarTVShows: TVShow[];
}

const Similar: React.FC<Props> = ({ similarTVShows }) => {
    if (similarTVShows.length === 0) return null;

    return (
        <section className="w-full container pt-10 flex flex-col gap-10">
            <MoviesList listTitle="Similar TV Shows" media={similarTVShows} type="tvshows" showViewMore={false} />
        </section>
    );
};

export default Similar;
