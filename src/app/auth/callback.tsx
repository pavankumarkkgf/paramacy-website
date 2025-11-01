// src/app/auth/callback/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleAuth = async () => {
      try {
        // ✅ Extract session from URL and store it
        const { data, error } = await supabase.auth.getSessionFromUrl({
          storeSession: true,
        });

        if (error) {
          console.error("Auth callback error:", error.message);
          router.replace("/login"); // redirect to login if error
          return;
        }

        if (data?.session) {
          // ✅ Optional: Wait a tiny moment to let Supabase update client state
          setTimeout(() => {
            router.replace("/"); // redirect home or dashboard after login
          }, 100);
        } else {
          router.replace("/login");
        }
      } catch (err) {
        console.error("Unexpected auth error:", err);
        router.replace("/login");
      }
    };

    handleAuth();
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-lg font-medium">Logging in... please wait</p>
    </div>
  );
}
