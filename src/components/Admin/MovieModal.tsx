"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUpload } from "@/components/Storage/FileUpload";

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

interface MovieModalProps {
  isOpen: boolean;
  onClose: () => void;
  movie: Movie | null;
  onSuccess: () => void;
}

export function MovieModal({
  isOpen,
  onClose,
  movie,
  onSuccess,
}: MovieModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image_url: "",
    video_url: "",
    bunny_video_id: "",
    category: "",
  });
  const [imagePath, setImagePath] = useState("");
  const [videoPath, setVideoPath] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (movie) {
      setFormData({
        title: movie.title,
        description: movie.description,
        image_url: movie.image_url,
        video_url: movie.video_url,
        bunny_video_id: movie.bunny_video_id || "",
        category: movie.category,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        image_url: "",
        video_url: "",
        bunny_video_id: "",
        category: "",
      });
    }
  }, [movie]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (movie) {
        // Update existing movie
        await supabase
          .from("movies")
          .update({
            title: formData.title,
            description: formData.description,
            image_url: formData.image_url,
            video_url: formData.video_url,
            bunny_video_id: formData.bunny_video_id || null,
            category: formData.category,
          })
          .eq("id", movie.id);
      } else {
        // Create new movie
        await supabase.from("movies").insert({
          title: formData.title,
          description: formData.description,
          image_url: formData.image_url,
          video_url: formData.video_url,
          bunny_video_id: formData.bunny_video_id || null,
          category: formData.category,
        });
      }
      onSuccess();
    } catch (error) {
      console.error("Error saving movie:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">
            {movie ? "Кино засварлах" : "Шинэ кино нэмэх"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-gray-300">
                Киноны нэр
              </Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="bg-gray-700 border-gray-600 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-gray-300">
                Төрөл
              </Label>
              <Input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                placeholder="action, drama, comedy..."
                className="bg-gray-700 border-gray-600 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-gray-300">
                Тайлбар
              </Label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-gray-300">Киноны зураг</Label>
              <FileUpload
                bucket="movie-images"
                onUploadComplete={(url, path) => {
                  setFormData((prev) => ({ ...prev, image_url: url }));
                  setImagePath(path);
                }}
                onRemove={() => {
                  setFormData((prev) => ({ ...prev, image_url: "" }));
                  setImagePath("");
                }}
                currentFile={formData.image_url}
                accept="image/*"
                maxSize={10}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bunny_video_id" className="text-gray-300">
                Bunny Video ID
              </Label>
              <Input
                id="bunny_video_id"
                name="bunny_video_id"
                value={formData.bunny_video_id}
                onChange={handleChange}
                placeholder="videos/movie-filename.mp4"
                className="bg-gray-700 border-gray-600 text-white"
              />
              <p className="text-xs text-gray-400">
                Bunny CDN дээрх видеоны path оруулна уу
              </p>
            </div>

            <div className="flex space-x-4 pt-4">
              <Button
                type="submit"
                disabled={loading}
                className="bg-red-600 hover:bg-red-700"
              >
                {loading ? "Түр хүлээнэ үү..." : movie ? "Хадгалах" : "Нэмэх"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="text-white border-gray-600 hover:bg-gray-700"
              >
                Цуцлах
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
