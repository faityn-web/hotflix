'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { VideoPlayer } from '@/components/Movie/VideoPlayer'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Star, Calendar, Clock } from 'lucide-react'
import Link from 'next/link'

type Movie = {
  id: string
  title: string
  description: string
  image_url: string
  video_url: string
  category: string
  created_at: string
}

export default function MovieDetailPage() {
  const params = useParams()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      fetchMovie(params.id as string)
    }
  }, [params.id])

  const fetchMovie = async (id: string) => {
    try {
      const { data: movie } = await supabase
        .from('movies')
        .select('*')
        .eq('id', id)
        .single()

      if (movie) {
        setMovie(movie)
      }
    } catch (error) {
      console.error('Error fetching movie:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Түр хүлээнэ үү...</div>
      </div>
    )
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
    )
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href="/movies" className="inline-flex items-center text-white hover:text-gray-300 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Буцах
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <VideoPlayer videoUrl={movie.video_url} title={movie.title} />
            
            <div className="mt-8">
              <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
              
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="text-white">4.5</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-400">
                    {new Date(movie.created_at).toLocaleDateString('mn-MN')}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-400">2 цаг 30 мин</span>
                </div>
              </div>

              <div className="mb-6">
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                  {movie.category}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Дэлгэрэнгүй</h2>
                <p className="text-gray-300 leading-relaxed">{movie.description}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <img
                src={movie.image_url}
                alt={movie.title}
                className="w-full rounded-lg shadow-xl"
              />
              
              <div className="mt-6 space-y-4">
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  Үзэх
                </Button>
                <Button variant="outline" className="w-full text-white border-white hover:bg-white hover:text-gray-900">
                  Түр хадгалах
                </Button>
              </div>

              <div className="mt-8 p-4 bg-gray-900 rounded-lg">
                <h3 className="font-semibold mb-2">Тайлбар</h3>
                <p className="text-sm text-gray-400">
                  Энэхүү кино үзэхийн тулд гишүүнчлэл шаардлагатай.
                  Гишүүн болсноор бүх кинонуудыг хязгааргүй үзэх боломжтой.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
