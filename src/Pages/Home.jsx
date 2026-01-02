import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import { useDebounce } from "react-use";
import { updateSearch, saveMovieToDatabase } from "../firebase";
import TrendingSlider from "../Components/TrendingSlider";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export default function Home() {
  const [search, setSearch] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [debounceSearch, setDebounceSearch] = useState("");

  useDebounce(() => setDebounceSearch(search), 1000, [search]);

  const fetchMovies = async (query = "") => {
    setLoading(true);
    setErrorMsg("");
    try {
      const endpoint = query
        ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
            query
          )}`
        : `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc`;

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`Failed to fetch Movies: ${response.status}`);
      }

      const data = await response.json();
      setMovieList(data.results || []);

      data.results?.forEach((movie) => {
        saveMovieToDatabase(movie);
      });

      if (query) {
        updateSearch(query);
      }
    } catch (error) {
      console.error(`Error fetching Movies:`, error);
      setErrorMsg(
        error.message || "Error fetching Movies. Please Try Again Later!"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debounceSearch);
  }, [debounceSearch]);

  return (
    <section className="min-h-[90vh] bg-linear-to-b from-[#16186c] via-primary to-[#030015] w-full py-25 text-white pt-20">
      <div className="max-w-3xl mx-auto flex flex-col space-y-7 px-8">
        <div>
          <img
            className="object-cover object-center"
            src="/src/assets/hero.png"
            alt="Hero"
          />
        </div>

        <div>
          <h3 className="text-6xl text-center px-7">
            Find
            <span className="bg-linear-to-r from-[#d6c7ff] to-[#ab8bff] bg-clip-text text-transparent px-2.5">
              Movies
            </span>
            You'll Love without Hassle
          </h3>
          <div className="relative py-10 flex items-center justify-center">
            <div className="relative w-full max-w-2xl">
              <Search
                className="absolute left-4 top-5 text-[#d6c7ff]/90 pointer-events-none"
                size={20}
              />
              <input
                type="text"
                placeholder="Search through 300+ movies Online"
                className="placeholder:tracking-[0.14em] placeholder:text-light-200 text-lg w-full py-4 pl-12 pr-4 bg-[#050a1b] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d6c7ff]/50 font-serif text-white"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Trending Section */}
      <section className="w-full px-9 mb-12">
        <h2 className="text-3xl mb-6">
          <span className="bg-linear-to-r from-[#d6c7ff] to-[#ab8bff] bg-clip-text text-transparent">
            Trending Now
          </span>
        </h2>
        <TrendingSlider />
      </section>

      {/* All Movies Section */}
      <section className="w-full px-9">
        <h2 className="text-3xl mb-6">All Movies</h2>
        {loading && <p>Loading...</p>}
        {errorMsg && <p className="text-red-500">{errorMsg}</p>}
        {!loading && !errorMsg && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {movieList.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
