"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { VideoPlayer } from "@/components/Movie/VideoPlayer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star, Calendar, Clock, X, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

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

export default function MovieDetailPage() {
  const params = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchMovie(params.id as string);
    }
  }, [params.id]);

  const fetchMovie = async (id: string) => {
    try {
      const { data: movie } = await supabase
        .from("movies")
        .select("*")
        .eq("id", id)
        .single();

      if (movie) {
        setMovie(movie);
      }
    } catch (error) {
      console.error("Error fetching movie:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayClick = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const getVideoUrl = () => {
    if (movie?.bunny_video_id) {
      return `https://iframe.mediadelivery.net/embed/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/${movie.bunny_video_id}`;
    }
    return movie?.video_url || "";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Түр хүлээнэ үү...</div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Кино олдсонгүй</h1>
          <Link href="/movies">
            <Button>Буцах</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Netflix Style Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Image with Blur */}
        <div className="absolute inset-0">
          <Image
            src={movie.image_url}
            alt={movie.title}
            fill
            className="object-cover"
            style={{
              objectPosition: "center center",
              transform: "scale(1.1)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="relative px-8 md:px-16 max-w-7xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left Side Content */}
              <div className="space-y-6">
                {/* Movie Title */}
                <h1 className="text-5xl md:text-7xl font-bold text-red-600 uppercase tracking-wider leading-tight">
                  {movie.title}
                </h1>

                {/* Metadata Line */}
                <div className="flex flex-wrap items-center gap-3 text-gray-300 text-sm md:text-base">
                  <span>{new Date(movie.created_at).getFullYear()}</span>
                  <span className="text-gray-500">|</span>
                  <span className="uppercase">{movie.category}</span>
                  <span className="text-gray-500">|</span>
                  <span>2 цаг 30 мин</span>
                  <span className="text-gray-500">|</span>
                  <span className="border border-gray-600 px-2 py-1 text-xs">
                    17+
                  </span>
                  <span className="text-gray-500">|</span>
                  <span className="text-blue-400 font-medium">HD</span>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl line-clamp-3">
                  {movie.description}
                </p>

                {/* Cast & Director */}
                <div className="text-sm text-gray-400 space-y-1">
                  <div>Зураглаач: Батбаяр</div>
                  <div>Жүжигчид: Батбаяр, Саран, Наран</div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={handlePlayClick}
                    className="bg-white/10 backdrop-blur-sm border border-white text-white px-8 py-3 rounded-full flex items-center space-x-2 transition-all duration-300 hover:bg-white hover:text-black"
                  >
                    <Play className="h-5 w-5" fill="currentColor" />
                    <span className="font-semibold">ҮЗЭХ</span>
                  </button>

                  <button className="bg-white/10 backdrop-blur-sm border border-white/50 text-white px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/20">
                    Трейлер
                  </button>

                  <button className="bg-white/10 backdrop-blur-sm border border-white/50 text-white px-6 py-3 rounded-full flex items-center space-x-2 transition-all duration-300 hover:bg-white/20">
                    <span className="text-lg">+</span>
                    <span>Дараа үзэх</span>
                  </button>
                </div>
              </div>

              {/* Right Side Image */}
              <div className="relative lg:block hidden">
                <div className="relative">
                  <Image
                    src={movie.image_url}
                    alt={movie.title}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-2xl"
                    style={{
                      objectPosition: "center 20%",
                      filter: "brightness(0.9) contrast(1.1)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div className="bg-gradient-to-b from-black via-gray-900 to-gray-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Additional Content */}
              <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-white">
                  Дэлгэрэнгүй
                </h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {movie.description}
                </p>

                {/* Additional Info */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-700 bg-opacity-50 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Тухайлбал</h3>
                    <p className="text-gray-300 text-sm">
                      Энэхүү кино нь {movie.category} төрлийн шилдэг
                      бүтээлүүдийн нэг юм.
                    </p>
                  </div>
                  <div className="bg-gray-700 bg-opacity-50 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Нэмэлт</h3>
                    <p className="text-gray-300 text-sm">
                      VIP гишүүнчлэлтэй бол бүх контентыг хязгааргүй үзэх
                      боломжтой.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Subscription Info */}
                <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-6 text-white">
                  <h3 className="font-semibold mb-2">VIP Эрхтэй үзнэ үү</h3>
                  <p className="text-sm text-red-100 mb-4">
                    Бүх кинонуудыг хязгааргүй үзэх боломжтой болохын тулд VIP
                    эрхээ идэвшүүлнэ үү.
                  </p>
                  <Button className="w-full bg-white text-red-600 hover:bg-gray-100 font-medium">
                    VIP болох
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-5xl">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                src={getVideoUrl()}
                className="w-full h-full border-0"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
