"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";

const PUBLIC_ROUTES = ["/"];

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, checkAuth, checkingAuth } = useUserStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (checkingAuth) return;

    const isPublic = PUBLIC_ROUTES.includes(pathname);
    const isAuthed = !!user;

    if (isPublic && isAuthed) {
      router.replace("/dashboard");
    } else if (!isPublic && !isAuthed) {
      router.replace("/");
    }
  }, [pathname, user, checkingAuth, router]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking auth...
      </div>
    );
  }

  return children;
}
