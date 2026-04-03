import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          role: "user" | "admin";
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: "user" | "admin";
          created_at?: string;
        };
        Update: {
          email?: string;
          role?: "user" | "admin";
        };
      };
      movies: {
        Row: {
          id: string;
          title: string;
          description: string;
          image_url: string;
          video_url: string;
          bunny_video_id: string | null;
          category: string;
          created_at: string;
        };
        Insert: {
          title: string;
          description: string;
          image_url: string;
          video_url: string;
          bunny_video_id?: string | null;
          category: string;
          created_at?: string;
        };
        Update: {
          title?: string;
          description?: string;
          image_url?: string;
          video_url?: string;
          bunny_video_id?: string | null;
          category?: string;
        };
      };
      memberships: {
        Row: {
          id: string;
          user_id: string;
          is_active: boolean;
          expires_at: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          is_active: boolean;
          expires_at: string;
          created_at?: string;
        };
        Update: {
          is_active?: boolean;
          expires_at?: string;
        };
      };
    };
  };
};
