"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Box, Lock, ArrowRight, ShieldCheck } from "lucide-react";

export default function ViewerLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/viewer/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        router.push("/projects/aureon-breeze/layout-3d");
        router.refresh();
      } else {
        setError(data.error || "Invalid credentials.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#141821] border border-[#B78D42]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#F9DB5C]/15 border border-[#F9DB5C]/40 flex items-center justify-center mx-auto">
            <Box className="w-6 h-6 text-[#F9DB5C]" />
          </div>
          <span className="text-[11px] font-black uppercase tracking-widest text-[#F9DB5C] block">
            AUREON BREEZE • Layout Control Center
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            Authorized Viewer Login
          </h1>
          <p className="text-xs text-slate-400">
            Sign in with the Login ID and password provided by VVMS Admin to view live 3D plot availability.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-300 mb-1.5">Login ID / Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your Login ID"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0E14] border border-white/15 text-white font-medium focus:outline-none focus:border-[#F9DB5C]"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0E14] border border-white/15 text-white font-medium focus:outline-none focus:border-[#F9DB5C]"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 font-bold text-xs">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{loading ? "Signing in..." : "Open 3D Layout Availability"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
          <Link href="/projects/aureon-breeze" className="hover:text-white transition">
            ← Back to Project Page
          </Link>
          <Link href="/admin" className="inline-flex items-center gap-1 text-[#F9DB5C] hover:underline font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
