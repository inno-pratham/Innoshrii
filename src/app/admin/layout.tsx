"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Inbox,
  ArrowLeft,
  LogOut,
  User,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  Search,
  Bell,
  CheckCircle2,
} from "lucide-react";

interface AdminUser {
  id: number;
  username: string;
  email: string;
  name: string;
  role: string;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryCount, setInquiryCount] = useState<number>(0);

  // Login form state
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    checkAuth();
    fetchInquiriesCount();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/admin/auth");
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated && data.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchInquiriesCount = async () => {
    try {
      const res = await fetch("/api/admin/inquiries");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          const unread = data.filter((item) => item.status === "New").length;
          setInquiryCount(unread);
        }
      }
    } catch {
      // silent fallback
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setLoginError(data.error || "Login failed. Please verify credentials.");
      } else {
        setUser(data.user);
      }
    } catch {
      setLoginError("Failed to connect to authentication server.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      setUser(null);
    } catch {
      setUser(null);
    }
  };

  if (loading) {
    return (
      <>
        <div className="min-h-screen bg-[#07131e] flex items-center justify-center text-white font-sans">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#0066ff]" />
            <p className="text-xs text-slate-400 font-mono tracking-wider uppercase">Loading console session...</p>
          </div>
        </div>
        <div className="hidden" aria-hidden="true">
          {children}
        </div>
      </>
    );
  }

  // If user is not authenticated, show the login portal
  if (!user) {
    return (
      <>
        <div className="min-h-screen bg-[#07131e] flex items-center justify-center p-6 relative overflow-hidden font-sans">
        <div className="w-full max-w-sm bg-white rounded-none border border-slate-700/80 shadow-2xl overflow-hidden relative z-10">
          <div className="bg-[#031723] p-6 text-center border-b border-slate-800">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/[0.08] mb-3 border border-white/10">
              <ShieldCheck className="w-6 h-6 text-[#61aaff]" />
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">
              InnoShri Admin Console
            </h1>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Production Infrastructure Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            {loginError && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-xs p-3">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Username or Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="admin or admin@innoshri.com"
                  value={usernameOrEmail}
                  onChange={(e) => setUsernameOrEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-none bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-none bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#0066ff] hover:bg-[#0052cc] text-white py-2.5 text-xs font-semibold tracking-wide uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <span>Sign In to Console</span>
              )}
            </button>

            <div className="text-center pt-2">
              <Link
                href="/"
                className="text-xs text-slate-500 hover:text-slate-900 transition-colors inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Public Website</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
      <div className="hidden" aria-hidden="true">
        {children}
      </div>
    </>
  );
  }

  // Navigation Items
  const navItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      active: pathname === "/admin",
      badge: null,
    },
    {
      name: "Inquiries Inbox",
      href: "/admin/inquiries",
      icon: Inbox,
      active: pathname === "/admin/inquiries",
      badge: inquiryCount > 0 ? `${inquiryCount} New` : null,
      badgeColor: "bg-blue-500/20 text-[#61aaff] border-blue-500/30",
    },
    {
      name: "Job Openings",
      href: "/admin/jobs",
      icon: Briefcase,
      active: pathname === "/admin/jobs",
      badge: null,
    },
    {
      name: "Applications Pipeline",
      href: "/admin/applications",
      icon: Users,
      active: pathname === "/admin/applications",
      badge: null,
    },
    {
      name: "Admin Users",
      href: "/admin/users",
      icon: ShieldCheck,
      active: pathname === "/admin/users",
      badge: null,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row text-slate-800 font-sans antialiased">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#07131e] text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 z-30 sticky top-0">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 relative">
            <Image src="/assets/logo-cube.svg" alt="Logo" fill className="object-contain" />
          </div>
          <span className="font-bold text-xs tracking-wider">INNOSHRI CONSOLE</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-slate-400 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Enterprise SaaS Sidebar (Linear/Vercel Aesthetic) */}
      <aside
        className={`${mobileMenuOpen ? "block" : "hidden"
          } md:flex w-full md:w-[216px] bg-[#07131e] text-white flex-shrink-0 flex-col justify-between border-r border-slate-800/80 fixed md:sticky top-0 h-auto md:h-screen z-40 select-none`}
      >
        <div className="flex flex-col">
          {/* Brand & Workspace Header */}
          <div className="px-5 py-4 border-b border-slate-800/80 flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-2.5 group">
              <div className="w-7 h-7 relative shrink-0 transition-transform group-hover:scale-105">
                <Image
                  src="/assets/logo-cube.svg"
                  alt="Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-bold text-xs tracking-wider text-white">INNOSHRI</div>
                <div className="text-[10px] text-slate-400 font-mono">Console &bull; v2.4</div>
              </div>
            </Link>

            <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              LIVE
            </span>
          </div>

          {/* Current User Card */}
          <div className="px-5 py-3 border-b border-slate-800/60 bg-white/[0.02]">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-slate-800 border border-slate-700 text-[#61aaff] font-mono text-xs font-bold flex items-center justify-center">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden flex-1 leading-tight">
                <div className="text-xs font-medium text-slate-200 truncate">{user.name}</div>
                <div className="text-[10px] text-slate-400 font-mono capitalize">{user.role}</div>
              </div>
            </div>
          </div>

          {/* Nav Section */}
          <div className="px-3 py-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 py-1 mb-1">
              Platform Modules
            </div>

            <nav className="flex flex-col gap-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-2.5 py-2 text-xs transition-colors ${item.active
                      ? "bg-white/[0.08] text-white font-medium border-l-2 border-[#0066ff]"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border-l-2 border-transparent"
                      }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${item.active ? "text-[#61aaff]" : "text-slate-400"}`} />
                      <span>{item.name}</span>
                    </div>

                    {item.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 border ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-800/80 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between text-xs text-slate-400 hover:text-white px-2.5 py-1.5 hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              <span>Public Website</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 text-xs text-slate-400 hover:text-rose-400 px-2.5 py-1.5 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 overflow-x-hidden">
        {/* Top Control Bar */}
        <header className="h-12 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-20">
          {/* Breadcrumb Path */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700">Admin</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-900 capitalize">
              {pathname === "/admin"
                ? "Overview"
                : pathname.replace("/admin/", "").replace("-", " ")}
            </span>
          </div>

          {/* Right Status Indicator & Quick Info */}
          <div className="flex items-center gap-4 text-xs">
            <div className="hidden sm:flex items-center gap-1.5 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-mono">Cluster: Active</span>
            </div>

            <div className="text-[11px] text-slate-500 font-mono">
              PostgreSQL &bull; Pune (IN-WEST)
            </div>
          </div>
        </header>

        {/* Dynamic Page Viewport */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto overflow-x-hidden min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
