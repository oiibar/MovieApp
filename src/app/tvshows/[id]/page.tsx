import React from "react";
import {
  fetchSimilarTVShows,
  fetchTVShowDetails,
  fetchTVShowVideo,
} from "@/api/tvShows";
import dynamic from "next/dynamic";
const TVShowDetails = dynamic(
  () => import("@/components/TVShowDetails/TVShowDetails")
);

interface Params {
  params: {
    id: string;
  };
}

const SeriesPage: React.FC<Params> = async ({ params }) => {
  const { id } = params;
  const tvShowId = Number(id);

    const [tvShow, tvShowVideo, similarTVShows] = await Promise.all([
        fetchTVShowDetails(tvShowId),
        fetchTVShowVideo(tvShowId),
        fetchSimilarTVShows(tvShowId),
    ]);

  return (
    <TVShowDetails
      tvShow={tvShow}
      tvShowVideo={tvShowVideo}
      similarTVShows={similarTVShows.tvShows}
    />
  );
};

export default SeriesPage;
