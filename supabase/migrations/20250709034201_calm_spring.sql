/*
  # Create plants database schema with proper relationships

  1. New Tables
    - `plants` - Main plants table with basic information
    - `plant_references` - References for each plant with foreign key to plants
    - `plant_studies` - Studies for each plant with foreign key to plants

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read and manage data

  3. Relationships
    - `plant_references.plant_id` references `plants.id`
    - `plant_studies.plant_id` references `plants.id`
*/

-- Create plants table
CREATE TABLE IF NOT EXISTS plants (
  id SERIAL PRIMARY KEY,
  scientific_name TEXT NOT NULL,
  popular_name TEXT NOT NULL,
  image TEXT NOT NULL,
  bioactivity TEXT NOT NULL CHECK (bioactivity IN ('positive', 'negative', 'mixed')),
  study_count INTEGER DEFAULT 0,
  chemical_group TEXT DEFAULT '',
  traditional_use TEXT DEFAULT '',
  last_updated TEXT DEFAULT '',
  synthesis TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create plant_references table with foreign key
CREATE TABLE IF NOT EXISTS plant_references (
  id SERIAL PRIMARY KEY,
  plant_id INTEGER NOT NULL REFERENCES plants(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  authors TEXT NOT NULL,
  journal TEXT NOT NULL,
  year INTEGER NOT NULL,
  doi TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create plant_studies table with foreign key
CREATE TABLE IF NOT EXISTS plant_studies (
  id SERIAL PRIMARY KEY,
  plant_id INTEGER NOT NULL REFERENCES plants(id) ON DELETE CASCADE,
  article TEXT NOT NULL,
  type TEXT DEFAULT '',
  bioactivity TEXT DEFAULT '',
  in_vitro BOOLEAN DEFAULT false,
  in_vivo BOOLEAN DEFAULT false,
  pre_clinical BOOLEAN DEFAULT false,
  clinical BOOLEAN DEFAULT false,
  year INTEGER DEFAULT EXTRACT(YEAR FROM now()),
  search_pattern TEXT DEFAULT '',
  database TEXT DEFAULT '',
  plant_part TEXT DEFAULT '',
  extract_type TEXT DEFAULT '',
  chemical_group TEXT DEFAULT '',
  traditional_use TEXT DEFAULT '',
  observations TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE plants ENABLE ROW LEVEL SECURITY;
ALTER TABLE plant_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE plant_studies ENABLE ROW LEVEL SECURITY;

-- Create policies for plants table
CREATE POLICY "Anyone can read plants"
  ON plants
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert plants"
  ON plants
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update plants"
  ON plants
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete plants"
  ON plants
  FOR DELETE
  TO authenticated
  USING (true);

-- Create policies for plant_references table
CREATE POLICY "Anyone can read plant references"
  ON plant_references
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert plant references"
  ON plant_references
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update plant references"
  ON plant_references
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete plant references"
  ON plant_references
  FOR DELETE
  TO authenticated
  USING (true);

-- Create policies for plant_studies table
CREATE POLICY "Anyone can read plant studies"
  ON plant_studies
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert plant studies"
  ON plant_studies
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update plant studies"
  ON plant_studies
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete plant studies"
  ON plant_studies
  FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_plant_references_plant_id ON plant_references(plant_id);
CREATE INDEX IF NOT EXISTS idx_plant_studies_plant_id ON plant_studies(plant_id);
CREATE INDEX IF NOT EXISTS idx_plants_bioactivity ON plants(bioactivity);
CREATE INDEX IF NOT EXISTS idx_plants_scientific_name ON plants(scientific_name);
CREATE INDEX IF NOT EXISTS idx_plants_popular_name ON plants(popular_name);