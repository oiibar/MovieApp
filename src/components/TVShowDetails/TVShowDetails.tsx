import React from "react";
import { TVShow, TVShowVideo } from "@/api/types";
import Header from "@/components/Layout/Header";
import Similar from "@/components/TVShowDetails/Similar";
import Trailers from "@/components/TVShowDetails/Trailers";
import Details from "@/components/TVShowDetails/Details";
interface Props {
  tvShow: TVShow;
  tvShowVideo: TVShowVideo;
  similarTVShows: TVShow[];
}

const TVShowDetails: React.FC<Props> = ({
  tvShow,
  tvShowVideo,
  similarTVShows,
}) => {

  return (
    <main>
      <Header className="absolute top-0 left-0 right-0 z-50 bg-transparent" />
      <Details tvShow={tvShow} />
      <Similar similarTVShows={similarTVShows} />
      <Trailers tvShowVideo={tvShowVideo} />
    </main>
  );
};

export default TVShowDetails;
