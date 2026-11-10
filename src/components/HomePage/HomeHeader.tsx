"use client";
import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import HomeInfo from "./HomeInfo";
import { Movie } from "@/api/types";
import { tmdbImage } from "@/api/tmdbClient";

interface HomeHeaderProps {
  movies: Movie[];
}

const HomeHeader: React.FC<HomeHeaderProps> = ({ movies }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const count = movies.length;

  if (count === 0) return <div className="pt-32" />;

  const handlePrev = () => setCurrentIndex((i) => (i - 1 + count) % count);
  const handleNext = () => setCurrentIndex((i) => (i + 1) % count);

  return (
    <>
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {movies.map((item, index) => {
          const backdrop = tmdbImage(item.backdrop_path, "original");
          return (
            <div
              key={item.id}
              className="relative flex-shrink-0 w-full bg-cover bg-center bg-no-repeat"
              style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
            >
              <div className="absolute inset-0 bg-black opacity-80" />
              <div className="relative z-10">
                <HomeInfo item={item} priority={index === 0} />
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous movie"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-4 text-3xl text-white/60 hover:text-white"
      >
        <FaChevronLeft />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next movie"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-4 text-3xl text-white/60 hover:text-white"
      >
        <FaChevronRight />
      </button>
    </>
  );
};

export default HomeHeader;
