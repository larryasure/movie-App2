import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import Navbar from "./Navbar";
import { fetchTrendingMovies } from "../firebase";

export default function Trending() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const getTrendingMovies = async () => {
      setLoading(true);
      setErrorMsg("");
      try {
        const movies = await fetchTrendingMovies();
        setTrendingMovies(movies);
      } catch (error) {
        console.error("Error fetching trending movies:", error);
        setErrorMsg("Failed to load trending movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    getTrendingMovies();
  }, []);

  return (
    <section className="min-h-[90vh] bg-linear-to-b from-[#16186c] via-primary to-[#030015] w-full py-25 text-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="text-5xl font-bold mb-2">
          <span className="bg-linear-to-r from-[#d6c7ff] to-[#ab8bff] bg-clip-text text-transparent">
            Trending
          </span>
          {" "}Movies
        </h1>
        <p className="text-gray-400 mb-10">Most searched movies by our users</p>

        {loading && <p className="text-center text-lg">Loading trending movies...</p>}
        {errorMsg && <p className="text-center text-red-500">{errorMsg}</p>}
        
        {!loading && !errorMsg && trendingMovies.length === 0 && (
          <p className="text-center text-gray-400">No trending movies yet. Start searching!</p>
        )}

        {!loading && !errorMsg && trendingMovies.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}