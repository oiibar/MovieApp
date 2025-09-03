"use client";
import React from "react";
import bg from "@/assets/bg.jpg";
import { MovieListResult } from "@/api/types";
import Header from "@/components/Layout/Header";
import SearchForm from "@/components/Shared/SearchForm";
import MediaGrid from "@/components/MoviePage/MediaGrid";
import PaginationControls from "@/components/Shared/PaginationControls";
import { useMovies } from "@/hooks/useMovies";
interface Props {
    trendingMovies: MovieListResult;
}

const Movies: React.FC<Props> = ({ trendingMovies }) => {
    const {
        query,
        setQuery,
        page,
        setPage,
        moviesToDisplay,
        isLoading,
        error,
        handleSubmit,
    } = useMovies(trendingMovies);

    return (
        <main>
            <Header style={{ backgroundImage: `url(${bg.src})` }} />
            <div className="container flex flex-col py-8">
                <section className="flex flex-col gap-10 justify-center items-center">
                    <h1 className="text-4xl font-bold">Movies</h1>
                    <SearchForm
                        query={query}
                        onChange={setQuery}
                        onSubmit={handleSubmit}
                    />
                    <MediaGrid
                        medias={moviesToDisplay.movies}
                        error={error}
                        isLoading={isLoading}
                        type="movies"
                    />
                    <PaginationControls page={page} onPageChange={setPage} />
                </section>
            </div>
        </main>
    );
};

export default Movies;
