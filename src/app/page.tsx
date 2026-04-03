"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { MovieCard } from "@/components/Movie/MovieCard";
import { Button } from "@/components/ui/button";
import { Play, Star } from "lucide-react";

type Movie = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  video_url: string;
  bunny_video_id: string | null;
  category: string;
  created_at: string;
};

export default function Home() {
  const [featuredMovies, setFeaturedMovies] = useState<Movie[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const { data: movies } = await supabase
        .from("movies")
        .select("*")
        .order("created_at", { ascending: false });

      if (movies) {
        setFeaturedMovies(movies.slice(0, 3));
        setTrendingMovies(movies.slice(3, 9));
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Түр хүлээнэ үү...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        {featuredMovies[0] && (
          <>
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={featuredMovies[0].image_url}
                alt={featuredMovies[0].title}
                className="w-full h-full object-cover"
                style={{
                  objectPosition: "center center",
                  transform: "scale(1.05)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
            </div>

            {/* Text Content - Positioned over image with equal padding */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative px-8 md:px-16 max-w-7xl w-full">
                <h1 className="text-6xl md:text-8xl font-extrabold mb-8 text-white leading-tight tracking-tight">
                  {featuredMovies[0]?.title || "HotFlix"}
                </h1>
                <p className="text-xl md:text-2xl mb-12 text-gray-100 font-extralight leading-relaxed tracking-wide">
                  {featuredMovies[0]?.description ||
                    "Монголын шилдэг кино стриминг платформ"}
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <Button
                    size="lg"
                    className="bg-white text-black px-10 py-4 text-lg font-extrabold rounded-full hover:bg-gray-100 transform transition-all duration-300 hover:scale-105 shadow-2xl tracking-wide"
                  >
                    <Play className="mr-3 h-6 w-6" />
                    Үзэх
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-2 border-white text-white px-10 py-4 text-lg font-extrabold rounded-full hover:bg-white hover:text-black transform transition-all duration-300 hover:scale-105 tracking-wide"
                  >
                    <Star className="mr-3 h-6 w-6" />
                    Дэлгэрэнгүй
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Featured Movies */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Онцлох кино</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Movies */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Тренд кино</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/movies">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Бүх кинонуудыг үзэх
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
