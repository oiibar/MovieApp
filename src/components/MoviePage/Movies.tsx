"use client";
import React from "react";
import bg from "@/assets/bg.jpg";
import { MovieListResult } from "@/api/types";
import { getMovies } from "@/api/actions";
import Header from "@/components/Layout/Header";
import SearchForm from "@/components/Shared/SearchForm";
import MediaGrid from "@/components/MoviePage/MediaGrid";
import PaginationControls from "@/components/Shared/PaginationControls";
import { useMediaSearch } from "@/hooks/useMediaSearch";

interface Props {
    trendingMovies: MovieListResult;
}

const Movies: React.FC<Props> = ({ trendingMovies }) => {
    const { query, setQuery, page, setPage, totalPages, data, isLoading, error } =
        useMediaSearch(trendingMovies, getMovies, "An error occurred while fetching movies.");

    return (
        <>
            <Header style={{ backgroundImage: `url(${bg.src})` }} />
            <div className="container flex flex-col py-8">
                <section className="flex flex-col gap-10 justify-center items-center">
                    <h1 className="text-4xl font-bold">Movies</h1>
                    <SearchForm query={query} onChange={setQuery} label="Search movies" />
                    <MediaGrid
                        medias={data.movies}
                        error={error}
                        isLoading={isLoading}
                        type="movies"
                    />
                    <PaginationControls page={page} totalPages={totalPages} onPageChange={setPage} />
                </section>
            </div>
        </>
    );
};

export default Movies;
