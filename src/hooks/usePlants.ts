import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Plant {
  id: number;
  scientific_name: string;
  popular_name: string;
  image: string;
  bioactivity: 'positive' | 'negative' | 'mixed';
  study_count: number;
  chemical_group: string;
  traditional_use: string;
  last_updated: string;
  synthesis: string;
  plant_references: Array<{
    id: number;
    title: string;
    authors: string;
    journal: string;
    year: number;
    doi?: string;
  }>;
  plant_studies: Array<{
    id: number;
    article: string;
    type: string;
    bioactivity: string;
    in_vitro: boolean;
    in_vivo: boolean;
    pre_clinical: boolean;
    clinical: boolean;
    year: number;
    search_pattern: string;
    database: string;
    plant_part: string;
    extract_type: string;
    chemical_group: string;
    traditional_use: string;
    observations: string;
  }>;
}

export const usePlants = () => {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPlants = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('plants')
        .select(`
          *,
          plant_references (*),
          plant_studies (*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      setPlants(data || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      console.error('Error loading plants:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlants();
  }, []);

  return {
    plants,
    loading,
    error,
    refetch: loadPlants,
  };
};