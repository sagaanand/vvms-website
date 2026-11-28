"use client";

import React, { useEffect, useState } from "react";
import {
  UserPlus,
  Users,
  Trash2,
  KeyRound,
  CheckCircle2,
  ShieldCheck,
  Copy,
  ExternalLink,
  Ban,
} from "lucide-react";

interface ViewerUserRow {
  id: string;
  name: string;
  username: string;
  phone?: string | null;
  isActive: boolean;
  createdAt: string;
}

export default function AdminUserManager() {
  const [users, setUsers] = useState<ViewerUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (data.success && Array.isArray(data.users)) {
        setUsers(data.users);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg("");
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, username, phone, password }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        setUsers((prev) => [data.user, ...prev]);
        setStatusMsg(`Created login for "${data.user.username}" (Read-Only Layout Viewer)`);
        setName("");
        setUsername("");
        setPhone("");
        setPassword("");
      } else {
        setErrorMsg(data.error || "Failed to create user.");
      }
    } catch {
      setErrorMsg("Network error creating user.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (user: ViewerUserRow) => {
    setStatusMsg("");
    setErrorMsg("");
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, isActive: !user.isActive }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      setUsers((prev) => prev.map((u) => (u.id === user.id ? data.user : u)));
      setStatusMsg(
        `${data.user.username} is now ${data.user.isActive ? "Active" : "Disabled"}.`
      );
    }
  };

  const handleResetPassword = async (user: ViewerUserRow) => {
    const newPw = window.prompt(`Enter new password for ${user.username} (min 4 characters):`);
    if (!newPw) return;
    if (newPw.length < 4) {
      setErrorMsg("Password must be at least 4 characters.");
      return;
    }
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, password: newPw }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setStatusMsg(`Password updated for "${user.username}".`);
    } else {
      setErrorMsg(data.error || "Failed to reset password.");
    }
  };

  const handleDeleteUser = async (user: ViewerUserRow) => {
    if (!window.confirm(`Delete user "${user.username}"? They will lose access immediately.`)) {
      return;
    }
    const res = await fetch(`/api/admin/users?id=${encodeURIComponent(user.id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setStatusMsg(`Deleted user "${user.username}".`);
    }
  };

  const copyViewerUrl = () => {
    const url = `${window.location.origin}/viewer/login`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#B78D42] block">
            Layout Access Control Center
          </span>
          <h2 className="text-lg sm:text-xl font-black text-[#202020] flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-600" />
            <span>Viewer User Logins (Read-Only 3D Layout Availability)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Users created here can log in to view the 3D Layout &amp; live plot availability, but <strong>only Admin</strong> can change plot statuses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={copyViewerUrl}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold inline-flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copiedLink ? "Copied /viewer/login!" : "Copy User Login Link"}</span>
          </button>
          <a
            href="/projects/aureon-breeze/layout-3d"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-[#202020] text-[#F9DB5C] font-black inline-flex items-center gap-1.5"
          >
            <span>Open 3D Layout</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Add User Form */}
      <form
        onSubmit={handleCreateUser}
        className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
      >
        <h3 className="text-sm font-black text-[#202020] flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-[#B78D42]" />
          <span>Add New Viewer User</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karthik (Advisor)"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-medium"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Login ID / Username *</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. karthik01"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-medium"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Password *</label>
            <input
              type="text"
              required
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 4 characters"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-medium"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Phone (Optional)</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-medium"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            {statusMsg && (
              <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {statusMsg}
              </span>
            )}
            {errorMsg && <span className="text-xs font-bold text-red-600">{errorMsg}</span>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-[#202020] font-black text-xs inline-flex items-center gap-1.5 shadow-gold"
          >
            <UserPlus className="w-4 h-4" />
            <span>{submitting ? "Creating..." : "Create User Login"}</span>
          </button>
        </div>
      </form>

      {/* Users List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-black text-[#202020] uppercase tracking-wider">
            Authorized Layout Viewers ({users.length})
          </span>
          <span className="text-[11px] font-bold text-slate-500">
            Role: Read-Only Availability
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-xs font-bold text-slate-500">
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div className="p-8 text-center text-xs font-medium text-slate-500">
            No viewer users added yet. Create one above to share read-only 3D layout availability access.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Login ID</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Access</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-[#202020]">{u.name}</td>
                    <td className="p-3 font-mono font-bold text-slate-700">{u.username}</td>
                    <td className="p-3 text-slate-600">{u.phone || "—"}</td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          u.isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                        }`}
                      >
                        {u.isActive ? "Active (View Only)" : "Disabled"}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleActive(u)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 font-bold inline-flex items-center gap-1"
                          title={u.isActive ? "Disable Access" : "Enable Access"}
                        >
                          {u.isActive ? (
                            <>
                              <Ban className="w-3 h-3 text-amber-600" />
                              <span>Disable</span>
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="w-3 h-3 text-emerald-600" />
                              <span>Enable</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleResetPassword(u)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 font-bold inline-flex items-center gap-1"
                        >
                          <KeyRound className="w-3 h-3 text-cyan-600" />
                          <span>Reset PW</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(u)}
                          className="p-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-600"
                          aria-label={`Delete ${u.username}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
