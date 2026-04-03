import Image from "next/image";
import Link from "next/link";
import { Play, Star, X } from "lucide-react";
import { useState } from "react";

interface MovieCardProps {
  movie: {
    id: string;
    title: string;
    description: string;
    image_url: string;
    video_url: string;
    bunny_video_id: string | null;
    category: string;
    created_at: string;
  };
}

export function MovieCard({ movie }: MovieCardProps) {
  const [showModal, setShowModal] = useState(false);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const getVideoUrl = () => {
    if (movie.bunny_video_id) {
      return `https://iframe.mediadelivery.net/embed/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/${movie.bunny_video_id}`;
    }
    return movie.video_url;
  };

  return (
    <>
      <div className="group relative bg-gray-800 rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl">
        <Link href={`/movies/${movie.id}`}>
          <div className="aspect-[2/3] relative">
            <Image
              src={movie.image_url}
              alt={movie.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
                    {movie.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-white text-sm">4.5</span>
                  </div>
                </div>
                <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1">
                  {movie.title}
                </h3>
                <p className="text-gray-300 text-xs line-clamp-2 mb-3">
                  {movie.description}
                </p>
                <button
                  onClick={handlePlayClick}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full flex items-center space-x-2 text-sm transition-colors"
                >
                  <Play className="h-4 w-4" />
                  <span>Үзэх</span>
                </button>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Video Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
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
    </>
  );
}
