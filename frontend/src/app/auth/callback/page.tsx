"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const token = searchParams.get("token");

    if (token) {
      localStorage.setItem("access_token", token);
      router.replace("/dashboard");
    } else {
      router.replace("/?error=auth_failed");
    }
  }, [router, searchParams]);

  return (
    <>
      <div className="background-effects">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
      </div>
      <main className="page-container">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div className="spinner" style={{ margin: "0 auto 16px" }}></div>
          <p style={{ color: "var(--text-secondary)" }}>
            Completing sign-in, please wait…
          </p>
        </div>
      </main>
    </>
  );
}
