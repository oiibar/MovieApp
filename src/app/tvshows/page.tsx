import type { Metadata } from "next";
import { fetchTrendingTVShows } from "@/api/tvShows";
import TVShows from "@/components/TVShowPage/TVShows";

export const metadata: Metadata = { title: "TV Shows" };

const TVShowsPage = async () => {
  const trendingTVShows = await fetchTrendingTVShows(1);

  return <TVShows trendingTVShows={trendingTVShows} />;
};

export default TVShowsPage;
