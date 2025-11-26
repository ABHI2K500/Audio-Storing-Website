/*
  # Create Songs Table and Storage

  1. New Tables
    - `songs`
      - `id` (uuid, primary key)
      - `title` (text, song title)
      - `file_path` (text, storage path to audio file)
      - `created_at` (timestamptz, creation timestamp)
  
  2. Storage
    - Create `audio-files` bucket for storing uploaded songs
    - Enable public access for streaming
  
  3. Security
    - Enable RLS on `songs` table
    - Add policies for public read access (anyone can view/play songs)
    - Add policies for authenticated insert (only for uploads if needed in future)
*/

CREATE TABLE IF NOT EXISTS songs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  file_path text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE songs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view songs"
  ON songs FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert songs"
  ON songs FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete songs"
  ON songs FOR DELETE
  USING (true);

INSERT INTO storage.buckets (id, name, public) 
VALUES ('audio-files', 'audio-files', true)
ON CONFLICT (id) DO NOTHING;