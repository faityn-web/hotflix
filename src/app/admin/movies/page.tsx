"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { MovieModal } from "@/components/Admin/MovieModal";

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

export default function AdminMoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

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
        setMovies(movies);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Та энэ киног устгахдаа итгэлтэй байна уу?")) {
      try {
        await supabase.from("movies").delete().eq("id", id);
        fetchMovies();
      } catch (error) {
        console.error("Error deleting movie:", error);
      }
    }
  };

  const handleEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingMovie(null);
    setIsModalOpen(true);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movie.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Түр хүлээнэ үү...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Кинонууд</h1>
        <Button onClick={handleAdd} className="bg-red-600 hover:bg-red-700">
          <Plus className="mr-2 h-4 w-4" />
          Шинэ кино
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Кино хайх..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-700">
              <TableHead className="text-gray-300">Зураг</TableHead>
              <TableHead className="text-gray-300">Нэр</TableHead>
              <TableHead className="text-gray-300">Төрөл</TableHead>
              <TableHead className="text-gray-300">Нэмэгдсэн</TableHead>
              <TableHead className="text-gray-300">Үйлдэл</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMovies.map((movie) => (
              <TableRow key={movie.id} className="border-gray-700">
                <TableCell>
                  <img
                    src={movie.image_url}
                    alt={movie.title}
                    className="w-16 h-20 object-cover rounded"
                  />
                </TableCell>
                <TableCell className="text-white font-medium">
                  {movie.title}
                </TableCell>
                <TableCell className="text-gray-300">
                  {movie.category}
                </TableCell>
                <TableCell className="text-gray-400">
                  {new Date(movie.created_at).toLocaleDateString("mn-MN")}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(movie)}
                      className="text-white border-gray-600 hover:bg-gray-700"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(movie.id)}
                      className="text-red-500 border-red-500 hover:bg-red-500 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <MovieModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        movie={editingMovie}
        onSuccess={() => {
          fetchMovies();
          setIsModalOpen(false);
        }}
      />
    </div>
  );
}
