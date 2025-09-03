import React from "react";
import { TVShow } from "@/api/types";
import { FaStar } from "react-icons/fa";
import { format } from "date-fns";
interface Props {
    tvShow: TVShow;
}

const Details: React.FC<Props> = ({tvShow}) => {
    const formattedDate = tvShow.first_air_date
        ? format(new Date(tvShow.first_air_date), "MMM d, yyyy")
        : "Unknown date";

    return (
        <div
            className="relative w-full h-screen bg-cover bg-center"
            style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original/${tvShow.backdrop_path})`,
            }}
        >
            <div className="absolute inset-0 bg-black opacity-80"></div>
            <div className="container pb-28 pt-48 flex flex-col gap-20 justify-center items-center relative z-10">
                <section className="flex gap-4 p-2 bg-opacity-80 rounded-lg shadow-lg items-center">
                    <img
                        src={`https://image.tmdb.org/t/p/w200/${tvShow.poster_path}`}
                        className="rounded-2xl h-96 w-full object-cover hidden md:block"
                        alt={tvShow.name}
                    />
                    <div className="flex flex-col gap-6 max-w-lg">
                        <h2 className="text-5xl font-bold">{tvShow.name}</h2>
                        <div className="text-sm flex gap-4 items-center">
                            <p>{formattedDate}</p>
                            <div className="text-sm">
                                {tvShow.genres.map((genre) => genre.name).join(", ")}
                            </div>
                            <p className="flex items-center gap-1">
                                <FaStar className="text-amber-300" />
                                {Math.round(tvShow.vote_average * 10) / 10}/10
                            </p>
                        </div>
                        <p className="text-sm">
                            {tvShow.overview || "No overview available"}
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Details;
