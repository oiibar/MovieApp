import React from "react";
import { TVShowVideo } from "@/api/types";

interface Props {
    tvShowVideo: TVShowVideo;
}

const MAX_VIDEOS = 6;

const Trailers: React.FC<Props> = ({ tvShowVideo }) => {
    // Only YouTube videos can be embedded; show official trailers first.
    const videos = (tvShowVideo?.results ?? [])
        .filter((video) => video.site === "YouTube")
        .sort((a, b) => Number(b.type === "Trailer") - Number(a.type === "Trailer"))
        .slice(0, MAX_VIDEOS);

    return (
        <section id="trailers" className="w-full container pb-28 pt-10 scroll-mt-8">
            <h2 className="text-3xl font-bold mb-4">Watch Trailers</h2>
            {videos.length === 0 ? (
                <p className="text-[#a0a0a0]">No trailers available.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {videos.map((video) => (
                        <iframe
                            key={video.id}
                            src={`https://www.youtube-nocookie.com/embed/${video.key}`}
                            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowFullScreen
                            loading="lazy"
                            className="w-full aspect-video rounded-lg"
                            title={video.name}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default Trailers;
