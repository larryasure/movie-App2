import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import MovieCard from "./MovieCard";
import { fetchTrendingMovies } from "../firebase";

export default function TrendingSlider() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTrending = async () => {
      try {
        const movies = await fetchTrendingMovies();
        setTrendingMovies(movies.slice(0, 10)); 
      } catch (error) {
        console.error("Error fetching trending movies:", error);
      } finally {
        setLoading(false);
      }
    };
    getTrending();
  }, []);

  if (loading) {
    return <p className="text-gray-400">Loading trending movies...</p>;
  }

  if (trendingMovies.length === 0) {
    return <p className="text-gray-400">No trending movies yet. Start searching!</p>;
  }

  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop
        spaceBetween={15}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
        className="w-full"
      >
        {trendingMovies.map((movie) => (
          <SwiperSlide key={movie.id} className="pb-12">
            <MovieCard  movie={movie} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}