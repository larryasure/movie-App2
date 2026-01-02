import { Star } from "lucide-react";

export default function MovieCard({ movie }) {
  const title = movie.title || movie.name || "Unknown";
  const releaseDate = movie.release_date || movie.releaseDate || "";
  const posterUrl = movie.posterUrl || (movie.poster_path ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : "");
  const language = movie.original_language || "";
  const rating = movie.vote_average || movie.rating || 0;
  
  // Create Internet Archive search URL for the movie
  const archiveSearchUrl = `https://archive.org/search.php?query=${encodeURIComponent(title)}&mediatype=movies`;

  return (
    <div className="bg-dark-100 p-4 font-sans space-y-2.5 rounded-2xl shadow-inner shadow-light-100/20">
      <a 
        href={archiveSearchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-lg cursor-pointer"
      >
        <img
          className="rounded-lg hover:opacity-80 transition-opacity w-full max-h-68"
          src={posterUrl || "/No-Movie.png"}
          alt={title}
        />
      </a>
      <a
        href={archiveSearchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block cursor-pointer font-semibold text-left w-full truncate hover:underline"
      >
        {title}
      </a>
      <div className="flex items-center gap-2 text-sm">
        <Star fill="yellow" className="text-yellow-300" size={16} />
        <p>{rating ? typeof rating === 'number' ? rating.toFixed(1) : rating : "N/A"}</p>
        <span>•</span>
        <p className="uppercase">{language || "N/A"}</p>
        <span>•</span>
        <p className="font-medium truncate">
          {releaseDate ? new Date(releaseDate).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }) : "N/A"}
        </p>
      </div>
    </div>
  );
}