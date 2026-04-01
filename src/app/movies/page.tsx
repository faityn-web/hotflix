'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { MovieCard } from '@/components/Movie/MovieCard'
import { CategoryFilter } from '@/components/Movie/CategoryFilter'

type Movie = {
  id: string
  title: string
  description: string
  image_url: string
  video_url: string
  category: string
  created_at: string
}

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMovies()
  }, [])

  useEffect(() => {
    filterMovies()
  }, [movies, selectedCategory])

  const fetchMovies = async () => {
    try {
      const { data: movies } = await supabase
        .from('movies')
        .select('*')
        .order('created_at', { ascending: false })

      if (movies) {
        setMovies(movies)
        const uniqueCategories = [...new Set(movies.map(movie => movie.category))]
        setCategories(uniqueCategories)
      }
    } catch (error) {
      console.error('Error fetching movies:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterMovies = () => {
    if (selectedCategory) {
      setFilteredMovies(movies.filter(movie => movie.category === selectedCategory))
    } else {
      setFilteredMovies(movies)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Түр хүлээнэ үү...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Кинонууд</h1>
        
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {filteredMovies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              {selectedCategory ? `'${selectedCategory}' төрлийн кино олдсонгүй` : 'Кино олдсонгүй'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
