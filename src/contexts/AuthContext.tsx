"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { Database } from "@/lib/supabase";

type UserProfile = Database["public"]["Tables"]["users"]["Row"];
type Membership = Database["public"]["Tables"]["memberships"]["Row"];

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  membership: Membership | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshMembership: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [membership, setMembership] = useState<Membership | null>(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(true); // ✅ profile load check

  useEffect(() => {
    const initializeAuth = async () => {
      setChecking(true);
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        setUser(session?.user ?? null);

        if (session?.user) {
          await fetchProfile(session.user.id);
          await fetchMembership(session.user.id);
        } else {
          setProfile(null);
          setMembership(null);
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
        setUser(null);
        setProfile(null);
        setMembership(null);
      } finally {
        setChecking(false);
        setLoading(false);
      }
    };

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);

      if (session?.user) {
        await fetchProfile(session.user.id);
        await fetchMembership(session.user.id);
      } else {
        setProfile(null);
        setMembership(null);
      }
      setChecking(false);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) {
        console.error("Error fetching profile:", error);
        throw error;
      }

      setProfile(data);
      return data;
    } catch (error) {
      console.error("Profile fetch error:", error);
      setProfile(null);
      throw error;
    }
  };

  const fetchMembership = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("memberships")
        .select("*")
        .eq("user_id", userId)
        .eq("is_active", true) // ✅ boolean filter зөв
        .single();

      // PGRST116 = No rows returned
      if (error && error.code !== "PGRST116") {
        console.error("Membership fetch error:", error);
        throw error;
      }

      setMembership(data ?? null);
      return data;
    } catch (error) {
      console.error("Membership fetch error:", error);
      setMembership(null);
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;

    // Redirect to home page after successful login
    router.push("/");
  };

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      setUser(null);
      setProfile(null);
      setMembership(null);
    } catch (error) {
      console.error("Sign out error:", error);
      throw error;
    }
  };

  const refreshMembership = async () => {
    if (user) {
      await fetchMembership(user.id);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        membership,
        loading,
        signIn,
        signUp,
        signOut,
        refreshMembership,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
