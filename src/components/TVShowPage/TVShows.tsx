"use client";
import React from "react";
import bg from "@/assets/bg.jpg";
import { TVShowListResult } from "@/api/types";
import { getTVShows } from "@/api/actions";
import Header from "@/components/Layout/Header";
import SearchForm from "@/components/Shared/SearchForm";
import PaginationControls from "@/components/Shared/PaginationControls";
import MediaGrid from "@/components/MoviePage/MediaGrid";
import { useMediaSearch } from "@/hooks/useMediaSearch";

interface Props {
    trendingTVShows: TVShowListResult;
}

const TVShows: React.FC<Props> = ({ trendingTVShows }) => {
    const { query, setQuery, page, setPage, totalPages, data, isLoading, error } =
        useMediaSearch(trendingTVShows, getTVShows, "An error occurred while fetching TV shows.");

    return (
        <>
            <Header style={{ backgroundImage: `url(${bg.src})` }} />
            <div className="container flex flex-col py-8">
                <section className="flex flex-col gap-10 justify-center items-center">
                    <h1 className="text-4xl font-bold">TV Shows</h1>
                    <SearchForm query={query} onChange={setQuery} label="Search TV shows" />
                    <MediaGrid
                        medias={data.tvShows}
                        error={error}
                        isLoading={isLoading}
                        type="tvshows"
                    />
                    <PaginationControls page={page} totalPages={totalPages} onPageChange={setPage} />
                </section>
            </div>
        </>
    );
};

export default TVShows;
