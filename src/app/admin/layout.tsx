"use client";

import { useAuth } from "@/contexts/AuthContext";
import { AdminSidebar } from "@/components/Admin/AdminSidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile, loading } = useAuth();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Only check once on mount
    if (!loading) {
      console.log("profile", profile);
      if (!profile || profile.role !== "admin") {
        router.push("/");
      } else {
        setIsChecking(false);
      }
    }
  }, [profile, loading, router]);

  if (loading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Түр хүлээнэ үү...</div>
      </div>
    );
  }

  if (!profile || profile.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Хандах эрхгүй байна...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex">
      <AdminSidebar />
      <div className="flex-1">{children}</div>
    </div>
  );
}
