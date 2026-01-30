import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import FeaturedBanner from "../components/Banner";
import MovieRow from "../components/MovieRow";
import { api } from "../hooks/api";
import type { Movie } from "../types";

const Home: React.FC = () => {
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [featured, allMovies] = await Promise.all([
          api.getFeaturedMovie(),
          api.getMovies(),
        ]);

        setFeaturedMovie(featured);
        setMovies(allMovies);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main>
        {featuredMovie && <FeaturedBanner movie={featuredMovie} />}

        <div className="px-8 py-16  space-y-12">
          <MovieRow title="Recommended for you" movies={movies.slice(1)} />
        </div>
      </main>
    </div>
  );
};

export default Home;
