import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      plants: {
        Row: {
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
          created_at: string;
          updated_at: string;
        };
        Insert: {
          scientific_name: string;
          popular_name: string;
          image: string;
          bioactivity: 'positive' | 'negative' | 'mixed';
          study_count: number;
          chemical_group: string;
          traditional_use: string;
          synthesis: string;
        };
        Update: {
          scientific_name?: string;
          popular_name?: string;
          image?: string;
          bioactivity?: 'positive' | 'negative' | 'mixed';
          study_count?: number;
          chemical_group?: string;
          traditional_use?: string;
          synthesis?: string;
        };
      };
      plant_references: {
        Row: {
          id: number;
          plant_id: number;
          title: string;
          authors: string;
          journal: string;
          year: number;
          doi: string | null;
        };
        Insert: {
          plant_id: number;
          title: string;
          authors: string;
          journal: string;
          year: number;
          doi?: string | null;
        };
        Update: {
          title?: string;
          authors?: string;
          journal?: string;
          year?: number;
          doi?: string | null;
        };
      };
      plant_studies: {
        Row: {
          id: number;
          plant_id: number;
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
        };
        Insert: {
          plant_id: number;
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
        };
        Update: {
          article?: string;
          type?: string;
          bioactivity?: string;
          in_vitro?: boolean;
          in_vivo?: boolean;
          pre_clinical?: boolean;
          clinical?: boolean;
          year?: number;
          search_pattern?: string;
          database?: string;
          plant_part?: string;
          extract_type?: string;
          chemical_group?: string;
          traditional_use?: string;
          observations?: string;
        };
      };
    };
  };
};