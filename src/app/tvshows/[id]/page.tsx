import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchSimilarTVShows,
  fetchTVShowDetails,
  fetchTVShowVideo,
} from "@/api/tvShows";
import { isNotFound } from "@/api/tmdbClient";
import TVShowDetails from "@/components/TVShowDetails/TVShowDetails";

interface Params {
  params: {
    id: string;
  };
}

const parseId = (id: string) => {
  const tvShowId = Number(id);
  if (!Number.isInteger(tvShowId) || tvShowId <= 0) notFound();
  return tvShowId;
};

const getTVShow = async (tvShowId: number) => {
  try {
    return await fetchTVShowDetails(tvShowId);
  } catch (error) {
    if (isNotFound(error)) notFound();
    throw error;
  }
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const tvShow = await getTVShow(parseId(params.id));
  return { title: tvShow.name, description: tvShow.overview };
}

const TVShowPage = async ({ params }: Params) => {
  const tvShowId = parseId(params.id);

  // Resolve details first so an unknown id renders 404 instead of failing on related requests.
  const tvShow = await getTVShow(tvShowId);
  const [tvShowVideo, similarTVShows] = await Promise.all([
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

export default TVShowPage;
