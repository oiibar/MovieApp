import React from "react";
import { Movie, MovieVideo } from "@/api/types";
interface Props {
    movieVideo: MovieVideo;
}

const Trailers: React.FC<Props> = ({movieVideo}) => {
    const videos = movieVideo?.results || [];
    if(videos.length === 0) return <div>No trailers found</div>

    return (
        <section className="w-full container pb-28 pt-10">
            <h2 className="text-3xl font-bold mb-4">Watch Trailers</h2>
            <div className="flex flex-wrap justify-center gap-4">
                {videos.map((video) => (
                    <iframe
                        key={video.id}
                        src={`https://www.youtube-nocookie.com/embed/${video.key}`}
                        frameBorder="0"
                        allowFullScreen
                        className="w-full sm:w-1/2 lg:w-1/3 h-64"
                        title={video.name}
                    />
                ))}
            </div>
        </section>
    );
};

export default Trailers;
