import React from "react";
import { format, parseISO } from "date-fns";
import { FaStar } from "react-icons/fa";
import { TVShow } from "@/api/types";
import { tmdbImage } from "@/api/tmdbClient";
import Poster from "@/components/Shared/Poster";

interface Props {
    tvShow: TVShow;
}

const Details: React.FC<Props> = ({ tvShow }) => {
    const formattedDate = tvShow.first_air_date
        ? format(parseISO(tvShow.first_air_date), "MMM d, yyyy")
        : "Unknown date";
    const backdrop = tmdbImage(tvShow.backdrop_path, "original");
    const genres = tvShow.genres?.map((genre) => genre.name).join(", ");

    return (
        <div
            className="relative w-full min-h-screen bg-cover bg-center"
            style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
        >
            <div className="absolute inset-0 bg-black opacity-80" />
            <div className="container pb-28 pt-48 flex justify-center items-center relative z-10">
                <section className="flex gap-8 p-2 items-center">
                    <Poster
                        path={tvShow.poster_path}
                        alt={tvShow.name}
                        width={256}
                        height={384}
                        priority
                        className="rounded-2xl hidden md:block flex-shrink-0"
                    />
                    <div className="flex flex-col gap-6 max-w-lg">
                        <h1 className="text-4xl md:text-5xl font-bold">{tvShow.name}</h1>
                        <div className="text-sm flex flex-wrap gap-4 items-center">
                            <p>{formattedDate}</p>
                            {genres && <p>{genres}</p>}
                            <p className="flex items-center gap-1">
                                <FaStar className="text-amber-300" aria-hidden />
                                {tvShow.vote_average.toFixed(1)}/10
                            </p>
                        </div>
                        <p className="text-sm">
                            {tvShow.overview || "No overview available."}
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Details;
