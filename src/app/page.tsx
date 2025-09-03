import React, { Suspense } from "react";
import Header from "@/components/Layout/Header";
import HomeHeader from "@/components/HomePage/HomeHeader"
import MoviesList from "@/components/MoviePage/MoviesList";
import { fetchTopRatedTVShows, fetchTrendingTVShows } from "@/api/tvShows";
import { fetchTopRatedMovies, fetchTrendingMovies } from "@/api/movies";

const App: React.FC = async () => {
  const [topRatedMovies, trendingMovies, topRatedTVShows, trendingTVShows] = await Promise.all([
     fetchTopRatedMovies(),
     fetchTrendingMovies(),
      fetchTopRatedTVShows(),
      fetchTrendingTVShows(),
  ]);

  return (
    <main>
      <div className="relative overflow-hidden">
        <Header className="absolute top-0 left-0 right-0 z-50 bg-transparent" />
        <HomeHeader trendingMovies={trendingMovies} />
      </div>
      <div className="container py-20 flex flex-col">
        <section className="flex flex-col gap-20">
          <Suspense
            fallback={<div className="text-center text-2xl">Loading...</div>}
          >
            <MoviesList
              listTitle="Top Rated Movies"
              media={topRatedMovies.movies}
              type="movies"
            />
            <MoviesList
              listTitle="Trending Movies"
              media={trendingMovies.movies}
              type="movies"
            />
            <MoviesList
              listTitle="Top Rated TV Shows"
              media={topRatedTVShows.tvShows}
              type="tvshows"
            />
            <MoviesList
              listTitle="Trending TV Shows"
              media={trendingTVShows.tvShows}
              type="tvshows"
            />
          </Suspense>
        </section>
      </div>
    </main>
  );
};

export default App;
