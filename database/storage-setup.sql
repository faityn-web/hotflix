-- Create storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES ('movie-images', 'movie-images', true)
ON CONFLICT (id) DO NOTHING;

-- Policies for movie-images bucket
CREATE POLICY "Anyone can view movie images" ON storage.objects
  FOR SELECT USING (bucket_id = 'movie-images');

CREATE POLICY "Admins can upload movie images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'movie-images' AND 
    auth.role() = 'authenticated' AND
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

CREATE POLICY "Admins can update movie images" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'movie-images' AND
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

CREATE POLICY "Admins can delete movie images" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'movie-images' AND
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

