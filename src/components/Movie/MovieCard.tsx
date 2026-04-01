import Image from 'next/image'
import Link from 'next/link'
import { Play, Star } from 'lucide-react'

interface MovieCardProps {
  movie: {
    id: string
    title: string
    description: string
    image_url: string
    video_url: string
    category: string
    created_at: string
  }
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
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
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full flex items-center space-x-2 text-sm transition-colors">
                <Play className="h-4 w-4" />
                <span>Үзэх</span>
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}
