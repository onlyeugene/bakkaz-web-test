import React from "react";
import type { Movie } from "../types";

interface FeaturedBannerProps {
  movie: Movie;
}

const FeaturedBanner: React.FC<FeaturedBannerProps> = ({ movie }) => {
  return (
    <div className="relative w-full h-[600px] flex overflow-hidden bg-black text-white">
      {/* LEFT: FULL-HEIGHT POSTER */}
      <div className="w-[30%] h-full flex-shrink-0 relative overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {/* Subtle overlay on the poster if needed */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* RIGHT: DETAILS WITH BLURRED BACKGROUND */}
      <div className="flex-1 h-full relative border-l border-white/10 ">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${movie.posterUrl})`,
          }}
        />
        <div className="absolute inset-0 bg-black/50 " />


        <div className="relative z-10 h-full p-10 flex flex-col justify-center space-y-6">
          <div className="flex items-center gap-4">
            <h1 className="text-5xl font-bold tracking-tight">{movie.title}</h1>
            {movie.ageRating && (
              <span className="bg-[#E9D5FF] text-[#7E22CE] px-2 py-0.5 rounded font-bold text-sm">
                {movie.ageRating}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 text-gray-300 text-lg">
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
          </div>

          {/* Genres Row */}
          <div className="flex items-center gap-2 text-gray-300 text-sm italic">
            {movie.genre.join(" • ")}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex text-yellow-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4"
                  fill={i < Math.floor(movie.rating) ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.784.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.98 12.101c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
              ))}
            </div>
            {movie.ratingCount && (
              <span className="text-gray-400 text-xs ml-1">
                ({movie.ratingCount})
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-200 text-base leading-relaxed max-w-2xl line-clamp-4">
            {movie.description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button className="px-10 py-3 bg-white text-[#7E22CE] font-bold rounded-full hover:bg-gray-100 transition-colors">
              Buy Now
            </button>
            <button className="px-10 py-3 bg-transparent border border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors">
              More Info
            </button>
          </div>
        </div>

        {/* Creator Info (Bottom Right) */}
        {movie.creator && (
          <div className="absolute bottom-8 right-12 flex flex-col items-start gap-2 text-white/80">
            <span className="text-xs">Movie from:</span>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center overflow-hidden">
                {movie.creator.iconUrl ? (
                  <img
                    src={movie.creator.iconUrl}
                    alt={movie.creator.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-300" />
                )}
              </div>
              <span className="text-sm font-semibold">
                {movie.creator.name}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeaturedBanner;
