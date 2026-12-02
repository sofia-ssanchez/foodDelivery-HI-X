"use client";

import BrandMark from "@/components/brand-mark";
import { useEffect, useState, type ReactNode } from "react";
import { apiFetch, logout } from "@/lib/api";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const [operator, setOperator] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    apiFetch("/api/accounts/me/")
      .then(async (response) => response.ok ? response.json() : null)
      .then((account) => { if (!cancelled) setOperator(account?.role === "operator"); })
      .catch(() => { if (!cancelled) setOperator(false); });
    return () => { cancelled = true; };
  }, []);

  async function handleReset() {
    if (pending || resetting) return;
    if (!window.confirm("Reset the database to the demo baseline? Current activity will be replaced with the seeded accounts, menus, and orders.")) return;
    setResetting(true);
    setError("");
    try {
      const response = await apiFetch("/api/demo/reset/", { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Could not reset the database.");
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reset the database.");
      setResetting(false);
    }
  }

  async function handleLogout() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await logout();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log out. Please try again.");
      setPending(false);
    }
  }

  return <div className="dashboard-shell">
    <a className="skip-link" href="#dashboard-content">Skip to content</a>
    <div className="dashboard-topbar">
      <div className="dashboard-topbar-inner">
        <BrandMark />
        <div className="flex flex-wrap gap-3">
          {operator && <button type="button" className="btn btn-primary" disabled={pending || resetting} onClick={() => void handleReset()}>{resetting ? "Resetting…" : "Reset database"}</button>}
        <button type="button" className="btn btn-secondary" disabled={pending || resetting} onClick={() => void handleLogout()}>{pending ? "Logging out…" : "Log out"}</button>
        </div>
      </div>
      {error && <p role="alert" className="message message-error max-w-[1440px] mx-auto mt-3">{error}</p>}
    </div>
    <div id="dashboard-content" tabIndex={-1}>{children}</div>
  </div>;
}
