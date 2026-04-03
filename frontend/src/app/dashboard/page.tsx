"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface UserInfo {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  picture?: string;
}

function decodeJwtPayload(token: string): UserInfo | null {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64)) as UserInfo;
  } catch {
    return null;
  }
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.replace("/");
      return;
    }
    const payload = decodeJwtPayload(token);
    if (!payload) {
      localStorage.removeItem("access_token");
      router.replace("/");
      return;
    }
    setUser(payload);
    setLoading(false);
  }, [router]);

  const handleSignOut = () => {
    localStorage.removeItem("access_token");
    router.replace("/");
  };

  if (loading) {
    return (
      <>
        <div className="background-effects">
          <div className="blob-1"></div>
          <div className="blob-2"></div>
        </div>
        <main className="page-container">
          <div className="auth-card" style={{ textAlign: "center" }}>
            <div className="spinner" style={{ margin: "0 auto" }}></div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <div className="background-effects">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
      </div>
      <main className="page-container">
        <div className="auth-card">
          <div className="auth-header">
            {/* Avatar */}
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #8b5cf6, #38bdf8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.8rem",
                fontWeight: 700,
                color: "#fff",
                margin: "0 auto 20px",
                boxShadow: "0 0 0 4px rgba(139,92,246,0.3)",
              }}
            >
              {user?.firstName?.[0]?.toUpperCase() ?? user?.email?.[0]?.toUpperCase() ?? "?"}
            </div>

            <h1 style={{ fontSize: "1.5rem", marginBottom: 8 }}>
              Welcome back{user?.firstName ? `, ${user.firstName}` : ""}!
            </h1>
            <p>{user?.email}</p>
          </div>

          {/* Details Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              margin: "24px 0",
            }}
          >
            {[
              { label: "First Name", value: user?.firstName ?? "—" },
              { label: "Last Name", value: user?.lastName ?? "—" },
              { label: "User ID", value: user?.id?.slice(0, 8) + "…" },
              { label: "Auth Method", value: "Google OAuth" },
            ].map(({ label, value }) => (
              <div
                key={label}
                style={{
                  background: "rgba(15,23,42,0.5)",
                  borderRadius: 12,
                  padding: "14px 16px",
                  border: "1px solid var(--glass-border)",
                }}
              >
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-secondary)",
                    marginBottom: 4,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {label}
                </div>
                <div style={{ fontSize: "0.95rem", fontWeight: 500 }}>{value}</div>
              </div>
            ))}
          </div>

          <button
            id="sign-out-btn"
            onClick={handleSignOut}
            className="btn"
            style={{
              background: "transparent",
              border: "1px solid rgba(239,68,68,0.4)",
              color: "#f87171",
              marginTop: 8,
            }}
          >
            Sign Out
          </button>
        </div>
      </main>
    </>
  );
}
