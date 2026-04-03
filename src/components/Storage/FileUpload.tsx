"use client";

import { useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { bunnyCDN, BunnyUploadResponse } from "@/lib/bunny";
import { Button } from "@/components/ui/button";
import { Upload, X, FileImage, FileVideo, Loader2 } from "lucide-react";

interface FileUploadProps {
  bucket: "movie-images" | "movie-videos";
  onUploadComplete: (url: string, path: string) => void;
  onRemove?: () => void;
  currentFile?: string;
  accept?: string;
  maxSize?: number; // in MB
}

export function FileUpload({
  bucket,
  onUploadComplete,
  onRemove,
  currentFile,
  accept,
  maxSize = 100,
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(currentFile || null);
  const [uploadedPath, setUploadedPath] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      setError(`Файлын хэмжээ ${maxSize}MB-с хэтэрсэн байна`);
      return;
    }

    setUploading(true);
    setError(null);
    setProgress(0);

    try {
      // Determine upload path based on bucket type
      const uploadPath = bucket === "movie-images" ? "images" : "videos";

      // Upload to Bunny CDN
      const result: BunnyUploadResponse = await bunnyCDN.uploadFile(
        file,
        uploadPath,
      );

      // Set preview for images
      if (bucket === "movie-images") {
        setPreview(result.url);
      }

      setUploadedPath(result.path);
      onUploadComplete(result.url, result.path);
    } catch (error: any) {
      setError(error.message || "Файл upload хийхэд алдаа гарлаа");
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleRemove = async () => {
    if (uploadedPath) {
      try {
        // Delete from Bunny CDN
        await bunnyCDN.deleteFile(uploadedPath);
      } catch (error) {
        console.error("Error removing file from Bunny CDN:", error);
      }
    } else if (preview && onRemove) {
      // Fallback for existing files (try to extract path from URL)
      try {
        const urlParts = preview.split("/");
        const path = urlParts.slice(3).join("/"); // Remove protocol and domain
        if (path) {
          await bunnyCDN.deleteFile(path);
        }
      } catch (error) {
        console.error("Error removing file:", error);
      }
    }

    setPreview(null);
    setUploadedPath("");
    setError(null);
    if (onRemove) onRemove();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {preview ? (
        <div className="relative group">
          {bucket === "movie-images" ? (
            <div className="relative aspect-video w-full max-w-md mx-auto">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover rounded-lg border border-gray-700"
              />
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleRemove}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
              <div className="flex items-center space-x-3">
                <FileVideo className="h-8 w-8 text-blue-400" />
                <div>
                  <p className="text-white text-sm font-medium">Видео файл</p>
                  <p className="text-gray-400 text-xs">Upload хийгдсэн</p>
                </div>
              </div>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleRemove}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
          />

          <Button
            type="button"
            variant="outline"
            onClick={handleClick}
            disabled={uploading}
            className="w-full border-gray-600 hover:bg-gray-800"
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Upload хийж байна... {Math.round(progress)}%
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                {bucket === "movie-images" ? "Зураг сонгох" : "Видео сонгох"}
              </>
            )}
          </Button>

          {uploading && (
            <div className="mt-2">
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-red-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="mt-2 text-sm text-red-400 bg-red-900/20 p-3 rounded border border-red-800">
              {error}
            </div>
          )}

          <div className="mt-2 text-xs text-gray-400">
            Дэмжигдэх файлууд: {accept || "бүх төрлийн"} • Хамгийн их: {maxSize}
            MB
          </div>
        </div>
      )}
    </div>
  );
}
