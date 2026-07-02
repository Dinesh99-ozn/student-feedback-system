import { useState } from "react";
import {
  LayoutDashboard, Users, BookOpen, Building2, MessageSquare,
  BarChart3, Bell, Settings, LogOut, Search, ChevronDown,
  Star, TrendingUp, FileText, Plus, Download, Eye, Edit2,
  Trash2, CheckCircle, Clock, AlertCircle, XCircle, Menu, X,
  GraduationCap, Award, Filter, ChevronRight, Send, Save,
  UserPlus, FilePlus, RefreshCw, ArrowUpRight, ArrowDownRight,
  Briefcase, Mail, Phone, Calendar, Lock, User, Shield
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────
type Screen = "login" | "admin" | "student" | "feedback-form" | "lecturer" | "reports" | "users" | "settings";
type ActiveNav = "dashboard" | "students" | "lecturers" | "courses" | "departments" | "feedback" | "reports" | "notifications" | "settings";

// ─── Color Palette ────────────────────────────────────────────────────────────
const NAVY = "#0d1b3e";
const GOLD = "#c9a84c";
const LIGHT_GOLD = "#e8c97a";
const NAVY_MID = "#1e3a6e";
const NAVY_LIGHT = "#4a6fa5";

// ─── Chart Data ───────────────────────────────────────────────────────────────
const feedbackTrendData = [
  { month: "Sep", submitted: 120, pending: 45, completed: 75 },
  { month: "Oct", submitted: 185, pending: 38, completed: 147 },
  { month: "Nov", submitted: 210, pending: 52, completed: 158 },
  { month: "Dec", submitted: 95, pending: 20, completed: 75 },
  { month: "Jan", submitted: 230, pending: 61, completed: 169 },
  { month: "Feb", submitted: 278, pending: 43, completed: 235 },
  { month: "Mar", submitted: 312, pending: 38, completed: 274 },
];

const deptSatisfactionData = [
  { dept: "Business", score: 4.2 },
  { dept: "Computing", score: 3.8 },
  { dept: "Health", score: 4.5 },
  { dept: "Law", score: 3.6 },
  { dept: "Tourism", score: 4.1 },
  { dept: "Education", score: 4.3 },
];

const feedbackCategoryData = [
  { name: "Teaching Quality", value: 35, color: NAVY },
  { name: "Course Content", value: 25, color: GOLD },
  { name: "Support", value: 20, color: NAVY_MID },
  { name: "Facilities", value: 12, color: NAVY_LIGHT },
  { name: "Other", value: 8, color: LIGHT_GOLD },
];

const lecturerMonthlyData = [
  { month: "Oct", rating: 4.1 },
  { month: "Nov", rating: 4.3 },
  { month: "Dec", rating: 3.9 },
  { month: "Jan", rating: 4.4 },
  { month: "Feb", rating: 4.6 },
  { month: "Mar", rating: 4.5 },
];

// ─── Shared Components ────────────────────────────────────────────────────────

function Badge({ variant, children }: { variant: "success" | "warning" | "danger" | "info" | "neutral"; children: React.ReactNode }) {
  const styles = {
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border border-amber-200",
    danger: "bg-red-50 text-red-700 border border-red-200",
    info: "bg-blue-50 text-blue-700 border border-blue-200",
    neutral: "bg-gray-100 text-gray-600 border border-gray-200",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[variant]}`}>
      {children}
    </span>
  );
}

function StatCard({ icon, label, value, change, changeType, color }: {
  icon: React.ReactNode; label: string; value: string; change?: string;
  changeType?: "up" | "down" | "neutral"; color: string;
}) {
  return (
    <div className="bg-card rounded-xl p-5 shadow-sm border border-border hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center`} style={{ backgroundColor: color + "18" }}>
          <div style={{ color }}>{icon}</div>
        </div>
        {change && (
          <div className={`flex items-center gap-1 text-xs font-medium ${changeType === "up" ? "text-emerald-600" : changeType === "down" ? "text-red-500" : "text-muted-foreground"}`}>
            {changeType === "up" ? <ArrowUpRight size={14} /> : changeType === "down" ? <ArrowDownRight size={14} /> : null}
            {change}
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

function StarRating({ rating, onChange, readonly = false }: { rating: number; onChange?: (r: number) => void; readonly?: boolean }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(s => (
        <button
          key={s}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(s)}
          onMouseEnter={() => !readonly && setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          className={`transition-transform duration-100 ${!readonly ? "hover:scale-110 cursor-pointer" : "cursor-default"}`}
        >
          <Star
            size={20}
            fill={(hovered || rating) >= s ? GOLD : "none"}
            stroke={(hovered || rating) >= s ? GOLD : "#d1d5db"}
          />
        </button>
      ))}
    </div>
  );
}

function Avatar({ name, size = "sm" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg" };
  return (
    <div className={`${sizes[size]} rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0`}
      style={{ background: `linear-gradient(135deg, ${NAVY_MID}, ${NAVY})` }}>
      {initials}
    </div>
  );
}

// ─── Login Page ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin }: { onLogin: (role: "admin" | "student" | "lecturer") => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [role, setRole] = useState<"admin" | "student" | "lecturer">("admin");
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: `linear-gradient(145deg, ${NAVY} 0%, ${NAVY_MID} 60%, #0a1428 100%)` }}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="absolute rounded-full border border-white"
              style={{ width: `${(i + 1) * 120}px`, height: `${(i + 1) * 120}px`, top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
          ))}
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: GOLD }}>
              <GraduationCap size={24} color={NAVY} />
            </div>
            <div>
              <div className="text-white font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Regent College</div>
              <div className="text-xs" style={{ color: LIGHT_GOLD }}>London</div>
            </div>
          </div>
        </div>
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-12">
          <div className="w-72 h-72 relative">
            <svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <rect x="40" y="180" width="200" height="60" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"/>
              <rect x="40" y="120" width="200" height="68" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
              <rect x="40" y="60" width="200" height="68" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
              <circle cx="70" cy="94" r="14" fill={GOLD} opacity="0.8"/>
              <rect x="92" y="85" width="80" height="8" rx="4" fill="rgba(255,255,255,0.5)"/>
              <rect x="92" y="98" width="50" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
              <circle cx="70" cy="154" r="14" fill={NAVY_LIGHT} opacity="0.8"/>
              <rect x="92" y="145" width="90" height="8" rx="4" fill="rgba(255,255,255,0.5)"/>
              <rect x="92" y="158" width="60" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
              <circle cx="70" cy="210" r="14" fill="rgba(255,255,255,0.3)" opacity="0.8"/>
              <rect x="92" y="201" width="70" height="8" rx="4" fill="rgba(255,255,255,0.5)"/>
              <rect x="92" y="214" width="40" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
              {[1,2,3,4,5].map((s, i) => (
                <polygon key={i} points={`${180 + i*14},75 ${182 + i*14},81 ${188 + i*14},81 ${183 + i*14},85 ${185 + i*14},91 ${180 + i*14},87 ${175 + i*14},91 ${177 + i*14},85 ${172 + i*14},81 ${178 + i*14},81`}
                  fill={s <= 4 ? GOLD : "rgba(255,255,255,0.15)"} opacity="0.9"/>
              ))}
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white text-center mt-4 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Student Feedback<br/>Management System
          </h2>
          <p className="text-center text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
            Empowering academic excellence through structured feedback and continuous improvement.
          </p>
        </div>
        <div className="relative z-10 flex gap-6">
          {[["2,400+", "Students"], ["180+", "Lecturers"], ["4.3", "Avg Rating"]].map(([v, l]) => (
            <div key={l} className="text-center">
              <div className="text-xl font-bold" style={{ color: GOLD, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{v}</div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: NAVY }}>
              <GraduationCap size={20} color={GOLD} />
            </div>
            <div>
              <div className="font-bold" style={{ color: NAVY, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Regent College London</div>
              <div className="text-xs text-muted-foreground">Feedback Management System</div>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: NAVY, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Welcome back</h1>
            <p className="text-muted-foreground text-sm">Sign in to access the feedback portal</p>
          </div>

          {/* Role Selector */}
          <div className="flex gap-2 mb-6 p-1 rounded-xl bg-muted">
            {(["admin", "student", "lecturer"] as const).map(r => (
              <button key={r} onClick={() => setRole(r)}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${role === r ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={e => { e.preventDefault(); onLogin(role); }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email / Student ID</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="text" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder={role === "student" ? "e.g. STU2024001" : "admin@regent.ac.uk"}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 transition-all"
                  style={{ "--tw-ring-color": GOLD } as React.CSSProperties}/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 transition-all"
                  style={{ "--tw-ring-color": GOLD } as React.CSSProperties}/>
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                  {showPass ? <Eye size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-border" style={{ accentColor: NAVY }} />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <button type="button" className="text-sm font-medium transition-colors" style={{ color: GOLD }}>
                Forgot password?
              </button>
            </div>
            <button type="submit"
              className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg active:scale-98 mt-2"
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${NAVY_MID})` }}>
              Sign In to Portal
            </button>
          </form>

          <div className="mt-8 p-4 rounded-xl border border-border bg-secondary/40">
            <p className="text-xs text-muted-foreground mb-2 font-medium">Demo accounts:</p>
            <div className="space-y-1">
              {[["Admin", "admin@regent.ac.uk", "admin"], ["Student", "STU2024001", "student"], ["Lecturer", "lec@regent.ac.uk", "lecturer"]].map(([r, e]) => (
                <p key={r} className="text-xs text-muted-foreground"><span className="font-medium text-foreground">{r}:</span> {e} / any password</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ activeNav, onNav, onScreen, onLogout, open, onClose }: {
  activeNav: ActiveNav; onNav: (n: ActiveNav) => void; onScreen: (s: Screen) => void;
  onLogout: () => void; open: boolean; onClose: () => void;
}) {
  const navItems: { id: ActiveNav; label: string; icon: React.ReactNode; screen?: Screen }[] = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { id: "students", label: "Students", icon: <Users size={18} />, screen: "users" },
    { id: "lecturers", label: "Lecturers", icon: <Briefcase size={18} />, screen: "lecturer" },
    { id: "courses", label: "Courses", icon: <BookOpen size={18} /> },
    { id: "departments", label: "Departments", icon: <Building2 size={18} /> },
    { id: "feedback", label: "Feedback Forms", icon: <MessageSquare size={18} />, screen: "feedback-form" },
    { id: "reports", label: "Reports", icon: <BarChart3 size={18} />, screen: "reports" },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
    { id: "settings", label: "Settings", icon: <Settings size={18} />, screen: "settings" },
  ];

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={onClose} />}
      <aside className={`fixed lg:static top-0 left-0 h-full w-60 z-30 flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        style={{ background: NAVY, fontFamily: "'Inter', sans-serif" }}>
        <div className="flex items-center gap-3 px-5 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: GOLD }}>
            <GraduationCap size={18} color={NAVY} />
          </div>
          <div>
            <div className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Regent College</div>
            <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>London</div>
          </div>
          <button className="ml-auto lg:hidden text-white/60 hover:text-white" onClick={onClose}><X size={18} /></button>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="px-3 mb-1">
            <p className="text-xs font-semibold uppercase tracking-wider px-3 mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Main Menu</p>
          </div>
          {navItems.map(item => (
            <button key={item.id}
              onClick={() => { onNav(item.id); if (item.screen) onScreen(item.screen); else if (item.id === "dashboard") onScreen("admin"); onClose(); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 mx-3 rounded-xl text-sm font-medium transition-all duration-150 mb-0.5`}
              style={{
                width: "calc(100% - 24px)",
                color: activeNav === item.id ? NAVY : "rgba(255,255,255,0.7)",
                background: activeNav === item.id ? GOLD : "transparent",
              }}
              onMouseEnter={e => { if (activeNav !== item.id) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
              onMouseLeave={e => { if (activeNav !== item.id) (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
              {item.icon}
              <span>{item.label}</span>
              {item.id === "notifications" && (
                <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full font-medium" style={{ background: "#ef4444", color: "white" }}>3</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl mb-1" style={{ background: "rgba(255,255,255,0.06)" }}>
            <Avatar name="Dr Sarah Mitchell" size="sm" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white truncate">Dr Sarah Mitchell</div>
              <div className="text-xs truncate" style={{ color: "rgba(255,255,255,0.4)" }}>Administrator</div>
            </div>
          </div>
          <button onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
            style={{ color: "rgba(255,255,255,0.6)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#ef4444"; (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.1)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

// ─── Top Nav ──────────────────────────────────────────────────────────────────
function TopNav({ title, onMenuClick, onScreen }: { title: string; onMenuClick: () => void; onScreen: (s: Screen) => void }) {
  const [searchFocused, setSearchFocused] = useState(false);
  return (
    <header className="bg-card border-b border-border px-4 lg:px-6 py-3 flex items-center gap-4 sticky top-0 z-10">
      <button className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors" onClick={onMenuClick}>
        <Menu size={20} className="text-foreground" />
      </button>
      <h1 className="text-lg font-bold text-foreground hidden sm:block" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h1>
      <div className={`flex-1 max-w-sm relative ${searchFocused ? "ring-2 rounded-xl" : ""}`} style={{ "--tw-ring-color": GOLD } as React.CSSProperties}>
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input type="text" placeholder="Search students, courses, feedback..."
          onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
          className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-border bg-muted focus:outline-none focus:bg-card transition-all" />
      </div>
      <div className="flex items-center gap-2 ml-auto">
        <button className="relative p-2.5 rounded-xl hover:bg-muted transition-colors">
          <Bell size={18} className="text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>
        <button onClick={() => onScreen("settings")}
          className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-muted transition-colors">
          <Avatar name="Dr Sarah Mitchell" size="sm" />
          <div className="hidden md:block text-left">
            <div className="text-xs font-semibold text-foreground">Dr S. Mitchell</div>
            <div className="text-xs text-muted-foreground">Admin</div>
          </div>
          <ChevronDown size={14} className="text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
function AdminDashboard({ onScreen }: { onScreen: (s: Screen) => void }) {
  const recentActivities = [
    { user: "James Okonkwo", action: "Submitted feedback for Business Strategy", time: "2 min ago", type: "feedback", avatar: "James Okonkwo" },
    { user: "Aisha Patel", action: "Completed Module 3 evaluation form", time: "15 min ago", type: "completed", avatar: "Aisha Patel" },
    { user: "Dr. Mark Chen", action: "New course feedback period opened", time: "1 hr ago", type: "info", avatar: "Mark Chen" },
    { user: "Fatima Al-Rashid", action: "Submitted anonymous feedback", time: "2 hr ago", type: "feedback", avatar: "Fatima Al-Rashid" },
    { user: "System", action: "Automated reminder sent to 142 students", time: "3 hr ago", type: "system", avatar: "System Auto" },
    { user: "Kwame Asante", action: "Updated profile information", time: "5 hr ago", type: "info", avatar: "Kwame Asante" },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Good morning, Dr Mitchell 👋
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Academic Year 2023–24 · Spring Semester · Wednesday, 13 March 2024</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => onScreen("feedback-form")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90 hover:shadow-md"
            style={{ background: NAVY }}>
            <FilePlus size={15} /> Create Form
          </button>
          <button onClick={() => onScreen("reports")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:shadow-sm border border-border bg-card"
            style={{ color: NAVY }}>
            <Download size={15} /> Report
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard icon={<Users size={20} />} label="Total Students" value="2,412" change="+4.2%" changeType="up" color={NAVY} />
        <StatCard icon={<Briefcase size={20} />} label="Lecturers" value="184" change="+2" changeType="up" color={NAVY_LIGHT} />
        <StatCard icon={<MessageSquare size={20} />} label="Feedback Submitted" value="8,934" change="+12.1%" changeType="up" color={NAVY_MID} />
        <StatCard icon={<Clock size={20} />} label="Pending Feedback" value="342" change="-8.3%" changeType="down" color={GOLD} />
        <StatCard icon={<Star size={20} />} label="Avg. Satisfaction" value="4.3 / 5" change="+0.2" changeType="up" color="#10b981" />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Line Chart */}
        <div className="lg:col-span-2 bg-card rounded-xl p-5 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Feedback Trends</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Submission activity over the academic year</p>
            </div>
            <select className="text-xs border border-border rounded-lg px-2 py-1.5 bg-muted text-muted-foreground focus:outline-none">
              <option>2023–24</option>
              <option>2022–23</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={feedbackTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Line type="monotone" dataKey="submitted" stroke={NAVY} strokeWidth={2.5} dot={false} name="Submitted" />
              <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2.5} dot={false} name="Completed" />
              <Line type="monotone" dataKey="pending" stroke={GOLD} strokeWidth={2} dot={false} name="Pending" strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <div className="mb-5">
            <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Feedback Categories</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Distribution by topic</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={feedbackCategoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {feedbackCategoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }} formatter={(v) => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {feedbackCategoryData.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                  <span className="text-xs text-muted-foreground">{item.name}</span>
                </div>
                <span className="text-xs font-semibold text-foreground">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar Chart + Activities */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <div className="mb-5">
            <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Department Satisfaction</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Average scores by department</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deptSatisfactionData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" horizontal={false} />
              <XAxis type="number" domain={[0, 5]} tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis dataKey="dept" type="category" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} width={60} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Bar dataKey="score" fill={NAVY} radius={[0, 6, 6, 0]} barSize={12} name="Avg Score">
                {deptSatisfactionData.map((entry, i) => <Cell key={i} fill={entry.score >= 4.3 ? "#10b981" : entry.score >= 4 ? NAVY_MID : NAVY_LIGHT} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-card rounded-xl shadow-sm border border-border overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Activity</h3>
            <button className="text-xs font-medium transition-colors" style={{ color: GOLD }}>View all</button>
          </div>
          <div className="divide-y divide-border">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/40 transition-colors">
                <Avatar name={act.avatar} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{act.user}</p>
                  <p className="text-xs text-muted-foreground truncate">{act.action}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-xs text-muted-foreground">{act.time}</span>
                  <div className="flex justify-end mt-1">
                    {act.type === "feedback" && <Badge variant="info">Feedback</Badge>}
                    {act.type === "completed" && <Badge variant="success">Done</Badge>}
                    {act.type === "system" && <Badge variant="neutral">System</Badge>}
                    {act.type === "info" && <Badge variant="neutral">Info</Badge>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Create Feedback Form", icon: <FilePlus size={20} />, color: NAVY, screen: "feedback-form" as Screen },
          { label: "Add Student", icon: <UserPlus size={20} />, color: NAVY_MID, screen: "users" as Screen },
          { label: "Generate Report", icon: <BarChart3 size={20} />, color: NAVY_LIGHT, screen: "reports" as Screen },
          { label: "View All Feedback", icon: <MessageSquare size={20} />, color: GOLD, screen: "feedback-form" as Screen },
        ].map(q => (
          <button key={q.label} onClick={() => onScreen(q.screen)}
            className="flex flex-col items-center gap-3 p-5 rounded-xl border-2 border-dashed border-border hover:border-opacity-0 transition-all duration-200 hover:shadow-md group"
            style={{ background: "transparent" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = q.color + "0c"; (e.currentTarget as HTMLElement).style.borderColor = q.color + "40"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = ""; }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all" style={{ background: q.color + "15", color: q.color }}>
              {q.icon}
            </div>
            <span className="text-sm font-medium text-center text-muted-foreground group-hover:text-foreground transition-colors">{q.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Student Dashboard ────────────────────────────────────────────────────────
function StudentDashboard({ onScreen }: { onScreen: (s: Screen) => void }) {
  const forms = [
    { course: "Business Strategy & Management", lecturer: "Dr. Howard Richards", due: "Mar 18, 2024", status: "pending" },
    { course: "Financial Accounting Principles", lecturer: "Prof. Linda Osei", due: "Mar 22, 2024", status: "pending" },
    { course: "Digital Marketing Fundamentals", lecturer: "Ms. Sarah Bloom", due: "Mar 25, 2024", status: "draft" },
  ];
  const submissions = [
    { course: "Business Ethics", lecturer: "Dr. James Whitfield", date: "Mar 8, 2024", rating: 4 },
    { course: "Operations Management", lecturer: "Dr. Chen Wei", date: "Feb 28, 2024", rating: 5 },
    { course: "Project Management", lecturer: "Prof. Adaeze Nwosu", date: "Feb 15, 2024", rating: 3 },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_MID} 100%)` }}>
        <Avatar name="James Okonkwo" size="lg" />
        <div className="flex-1">
          <p className="text-sm font-medium mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>Welcome back,</p>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>James Okonkwo</h2>
          <div className="flex flex-wrap gap-3 mt-2">
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.8)" }}>
              Student ID: STU2024001
            </span>
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.8)" }}>
              BSc Business Management · Year 2
            </span>
          </div>
        </div>
        <button onClick={() => onScreen("feedback-form")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90 flex-shrink-0"
          style={{ background: GOLD, color: NAVY }}>
          <Send size={15} /> Submit Feedback
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<FileText size={20} />} label="Active Forms" value="3" color={NAVY} />
        <StatCard icon={<CheckCircle size={20} />} label="Completed" value="12" change="+3 this term" changeType="up" color="#10b981" />
        <StatCard icon={<Clock size={20} />} label="Pending" value="3" color={GOLD} />
        <StatCard icon={<Star size={20} />} label="Avg Rating Given" value="4.1" color={NAVY_LIGHT} />
      </div>

      {/* Active Forms */}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Active Feedback Forms</h3>
          <Badge variant="warning">3 pending</Badge>
        </div>
        <div className="divide-y divide-border">
          {forms.map((f, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 hover:bg-muted/30 transition-colors">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: NAVY + "10" }}>
                <BookOpen size={18} style={{ color: NAVY }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{f.course}</p>
                <p className="text-xs text-muted-foreground">{f.lecturer} · Due: {f.due}</p>
              </div>
              <div className="flex items-center gap-3">
                {f.status === "draft" ? <Badge variant="warning">Draft saved</Badge> : <Badge variant="info">Not started</Badge>}
                <button onClick={() => onScreen("feedback-form")}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: NAVY }}>
                  {f.status === "draft" ? "Continue" : "Start"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Submissions */}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Submissions</h3>
          <button className="text-xs font-medium" style={{ color: GOLD }}>View all</button>
        </div>
        <div className="divide-y divide-border">
          {submissions.map((s, i) => (
            <div key={i} className="flex items-center gap-3 px-5 py-4 hover:bg-muted/30 transition-colors">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#10b98110" }}>
                <CheckCircle size={16} style={{ color: "#10b981" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{s.course}</p>
                <p className="text-xs text-muted-foreground">{s.lecturer} · {s.date}</p>
              </div>
              <div className="flex-shrink-0">
                <StarRating rating={s.rating} readonly />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification */}
      <div className="rounded-xl p-4 flex items-start gap-3 border" style={{ background: GOLD + "12", borderColor: GOLD + "30" }}>
        <Bell size={18} style={{ color: GOLD }} className="flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-foreground">Reminder: 3 feedback forms due this week</p>
          <p className="text-xs text-muted-foreground mt-0.5">Your responses help improve the quality of teaching at Regent College London.</p>
        </div>
      </div>
    </div>
  );
}

// ─── Feedback Form Page ───────────────────────────────────────────────────────
function FeedbackFormPage({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(1);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [comment, setComment] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const totalSteps = 4;

  const questions = [
    { id: "teaching", label: "Overall teaching quality", type: "star" },
    { id: "clarity", label: "Clarity of explanations", type: "star" },
    { id: "engagement", label: "Engagement and enthusiasm", type: "star" },
    { id: "support", label: "Availability for student support", type: "star" },
    { id: "materials", label: "Quality of learning materials", type: "star" },
  ];

  const mcqs = [
    { id: "pace", label: "The pace of lectures was:", options: ["Too slow", "Just right", "Too fast", "Inconsistent"] },
    { id: "recommend", label: "Would you recommend this course?", options: ["Definitely yes", "Probably yes", "Unsure", "Probably no"] },
  ];

  return (
    <div className="p-4 lg:p-6 max-w-2xl mx-auto">
      {/* Header */}
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ChevronRight size={16} className="rotate-180" />
        Back to Dashboard
      </button>

      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        {/* Course Info */}
        <div className="p-6 border-b border-border" style={{ background: `linear-gradient(135deg, ${NAVY}08, ${NAVY}04)` }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge variant="info">Spring 2024</Badge>
              <h2 className="text-xl font-bold mt-2 text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Business Strategy & Management
              </h2>
              <p className="text-sm text-muted-foreground mt-1">Dr. Howard Richards · Department of Business</p>
            </div>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: NAVY }}>
              <BookOpen size={24} color={GOLD} />
            </div>
          </div>

          {/* Anonymous toggle */}
          <div className="flex items-center gap-3 mt-4 p-3 rounded-xl" style={{ background: anonymous ? NAVY + "08" : "transparent", border: `1px solid ${anonymous ? NAVY + "20" : "transparent"}` }}>
            <div className={`relative w-11 h-6 rounded-full cursor-pointer transition-all duration-200 flex-shrink-0`}
              style={{ background: anonymous ? NAVY : "#d1d5db" }}
              onClick={() => setAnonymous(!anonymous)}>
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${anonymous ? "translate-x-5" : "translate-x-0.5"}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Submit anonymously</p>
              <p className="text-xs text-muted-foreground">Your name will not be visible to the lecturer</p>
            </div>
            {anonymous && <Shield size={16} style={{ color: NAVY }} className="ml-auto flex-shrink-0" />}
          </div>
        </div>

        {/* Progress */}
        <div className="px-6 pt-5 pb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">Step {step} of {totalSteps}</span>
            <span className="text-xs font-medium" style={{ color: NAVY }}>{Math.round((step / totalSteps) * 100)}% complete</span>
          </div>
          <div className="flex gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div key={i} className="flex-1 h-1.5 rounded-full transition-all duration-300"
                style={{ background: i < step ? NAVY : "#e5e7eb" }} />
            ))}
          </div>
          <div className="flex justify-between mt-2">
            {["Ratings", "Multiple Choice", "Comments", "Review"].map((s, i) => (
              <span key={s} className={`text-xs ${i + 1 === step ? "font-semibold" : ""}`}
                style={{ color: i + 1 <= step ? NAVY : "#9ca3af" }}>{s}</span>
            ))}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-5">
              <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Rate your experience</h3>
              {questions.map(q => (
                <div key={q.id} className="flex items-center justify-between gap-4 p-4 rounded-xl border border-border hover:bg-muted/20 transition-colors">
                  <label className="text-sm font-medium text-foreground flex-1">{q.label}</label>
                  <div className="flex flex-col items-end gap-1">
                    <StarRating rating={ratings[q.id] || 0} onChange={v => setRatings(r => ({ ...r, [q.id]: v }))} />
                    <span className="text-xs text-muted-foreground">{ratings[q.id] ? ["", "Poor", "Fair", "Good", "Very Good", "Excellent"][ratings[q.id]] : "Not rated"}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Multiple choice questions</h3>
              {mcqs.map(q => (
                <div key={q.id}>
                  <p className="text-sm font-medium text-foreground mb-3">{q.label}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map(opt => (
                      <button key={opt} onClick={() => setAnswers(a => ({ ...a, [q.id]: opt }))}
                        className={`px-4 py-3 rounded-xl text-sm font-medium border-2 transition-all duration-150 text-left`}
                        style={{
                          borderColor: answers[q.id] === opt ? NAVY : "#e5e7eb",
                          background: answers[q.id] === opt ? NAVY + "08" : "transparent",
                          color: answers[q.id] === opt ? NAVY : "#6b7280",
                        }}>
                        {answers[q.id] === opt && <CheckCircle size={12} className="inline mr-1.5" />}
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Additional comments</h3>
              <p className="text-sm text-muted-foreground">Share your thoughts on how this course could be improved (optional)</p>
              <textarea value={comment} onChange={e => setComment(e.target.value)} rows={6}
                placeholder="e.g., The lectures were engaging, but I would benefit from more real-world case studies and practical assignments..."
                className="w-full px-4 py-3 rounded-xl border border-border bg-muted/30 text-sm text-foreground resize-none focus:outline-none focus:ring-2 transition-all"
                style={{ "--tw-ring-color": GOLD } as React.CSSProperties} />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Be constructive and specific in your feedback</span>
                <span>{comment.length} / 500</span>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Review your submission</h3>
              <div className="space-y-3">
                {questions.map(q => (
                  <div key={q.id} className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-sm text-muted-foreground">{q.label}</span>
                    <StarRating rating={ratings[q.id] || 0} readonly />
                  </div>
                ))}
                {mcqs.map(q => (
                  <div key={q.id} className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-sm text-muted-foreground flex-1 pr-4">{q.label}</span>
                    <span className="text-sm font-medium text-foreground">{answers[q.id] || "Not answered"}</span>
                  </div>
                ))}
                {comment && (
                  <div className="py-3">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Comments</p>
                    <p className="text-sm text-foreground">{comment}</p>
                  </div>
                )}
                <div className="flex items-center gap-2 py-2">
                  <Shield size={14} style={{ color: anonymous ? NAVY : "#9ca3af" }} />
                  <span className="text-xs text-muted-foreground">{anonymous ? "Submitting anonymously" : "Submitting with your name"}</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-2">
            {step > 1 && (
              <button onClick={() => setStep(s => s - 1)}
                className="px-5 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition-colors">
                Back
              </button>
            )}
            <div className="flex-1" />
            <button onClick={() => {}}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition-colors">
              <Save size={14} /> Save Draft
            </button>
            {step < totalSteps ? (
              <button onClick={() => setStep(s => s + 1)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: NAVY }}>
                Next <ChevronRight size={15} />
              </button>
            ) : (
              <button onClick={onBack}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: GOLD, color: NAVY }}>
                <Send size={15} /> Submit Feedback
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Lecturer Dashboard ───────────────────────────────────────────────────────
function LecturerDashboard() {
  const comments = [
    { student: "Anonymous", text: "Dr Richards provides exceptional clarity in complex topics. His use of real-world examples makes theory much more accessible.", rating: 5, date: "Mar 10" },
    { student: "Anonymous", text: "Lectures are informative but could benefit from more interactive discussions and student participation opportunities.", rating: 4, date: "Mar 8" },
    { student: "Anonymous", text: "The feedback on assignments is thorough and genuinely helps improve my understanding.", rating: 5, date: "Mar 5" },
    { student: "Anonymous", text: "Would appreciate more notice before assignment deadlines are changed.", rating: 3, date: "Mar 2" },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>My Performance</h2>
          <p className="text-sm text-muted-foreground">Spring Semester 2024</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Star size={20} />} label="Overall Rating" value="4.5 / 5" change="+0.3" changeType="up" color={GOLD} />
        <StatCard icon={<MessageSquare size={20} />} label="Total Responses" value="287" change="+42" changeType="up" color={NAVY} />
        <StatCard icon={<Users size={20} />} label="Students Taught" value="312" color={NAVY_MID} />
        <StatCard icon={<Award size={20} />} label="Top Performer" value="Top 15%" change="Faculty" changeType="up" color="#10b981" />
      </div>

      {/* Overall Rating Card */}
      <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex flex-col items-center">
            <div className="text-6xl font-bold" style={{ color: NAVY, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>4.5</div>
            <StarRating rating={5} readonly />
            <p className="text-xs text-muted-foreground mt-1">out of 5.0</p>
          </div>
          <div className="flex-1 space-y-2 w-full">
            {[
              { label: "Teaching Quality", score: 4.7 },
              { label: "Clarity", score: 4.5 },
              { label: "Engagement", score: 4.3 },
              { label: "Support", score: 4.6 },
              { label: "Materials", score: 4.2 },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-32 flex-shrink-0">{item.label}</span>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div className="h-2 rounded-full transition-all" style={{ width: `${(item.score / 5) * 100}%`, background: `linear-gradient(90deg, ${NAVY}, ${NAVY_LIGHT})` }} />
                </div>
                <span className="text-xs font-semibold text-foreground w-8">{item.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Monthly Trend */}
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Monthly Rating Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lecturerMonthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis domain={[3, 5]} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Line type="monotone" dataKey="rating" stroke={GOLD} strokeWidth={3} dot={{ fill: GOLD, r: 4 }} name="Rating" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Comments */}
        <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Student Comments</h3>
          </div>
          <div className="divide-y divide-border max-h-72 overflow-y-auto">
            {comments.map((c, i) => (
              <div key={i} className="px-5 py-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">{c.student}</span>
                  <div className="flex items-center gap-2">
                    <StarRating rating={c.rating} readonly />
                    <span className="text-xs text-muted-foreground">{c.date}</span>
                  </div>
                </div>
                <p className="text-sm text-foreground leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Reports Page ─────────────────────────────────────────────────────────────
function ReportsPage() {
  const [semester, setSemester] = useState("Spring 2024");
  const [dept, setDept] = useState("All");

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Reports & Analytics</h2>
          <p className="text-sm text-muted-foreground">Comprehensive feedback analytics and insights</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-card text-sm font-medium text-muted-foreground hover:bg-muted transition-colors">
            <Download size={15} /> Export PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: "#10b981" }}>
            <Download size={15} /> Export Excel
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl p-4 shadow-sm border border-border flex flex-wrap gap-3 items-center">
        <Filter size={16} className="text-muted-foreground" />
        <span className="text-sm font-medium text-muted-foreground">Filters:</span>
        {[
          { label: "Semester", value: semester, onChange: setSemester, opts: ["Spring 2024", "Autumn 2023", "Spring 2023"] },
          { label: "Department", value: dept, onChange: setDept, opts: ["All", "Business", "Computing", "Health Sciences", "Law", "Education"] },
        ].map(f => (
          <div key={f.label} className="flex items-center gap-2">
            <label className="text-xs font-medium text-muted-foreground">{f.label}:</label>
            <select value={f.value} onChange={e => f.onChange(e.target.value)}
              className="text-sm border border-border rounded-lg px-3 py-1.5 bg-muted focus:outline-none text-foreground">
              {f.opts.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
        <button className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors" style={{ color: NAVY, background: NAVY + "10" }}>
          <RefreshCw size={13} /> Reset
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<MessageSquare size={20} />} label="Total Responses" value="8,934" change="+1,204" changeType="up" color={NAVY} />
        <StatCard icon={<Star size={20} />} label="Avg Satisfaction" value="4.3 / 5" change="+0.2" changeType="up" color={GOLD} />
        <StatCard icon={<TrendingUp size={20} />} label="Response Rate" value="78.4%" change="+5.2%" changeType="up" color="#10b981" />
        <StatCard icon={<AlertCircle size={20} />} label="Low Ratings (<3)" value="142" change="-23" changeType="down" color="#ef4444" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Feedback Submission Trends</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={feedbackTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Line type="monotone" dataKey="submitted" stroke={NAVY} strokeWidth={2.5} dot={false} name="Submitted" />
              <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2.5} dot={false} name="Completed" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Department Satisfaction Scores</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={deptSatisfactionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
              <XAxis dataKey="dept" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Bar dataKey="score" radius={[6, 6, 0, 0]} barSize={28} name="Avg Score">
                {deptSatisfactionData.map((entry, i) => <Cell key={i} fill={entry.score >= 4.3 ? "#10b981" : entry.score >= 4 ? NAVY_MID : NAVY_LIGHT} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Lecturers Table */}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Top Performing Lecturers</h3>
          <button className="text-xs font-medium" style={{ color: GOLD }}>Full report →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Lecturer", "Department", "Responses", "Avg Rating", "Trend", "Status"].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { name: "Dr. Howard Richards", dept: "Business", responses: 287, rating: 4.7, trend: "up" },
                { name: "Prof. Adaeze Nwosu", dept: "Health Sciences", responses: 341, rating: 4.6, trend: "up" },
                { name: "Dr. Sarah Bloom", dept: "Education", responses: 198, rating: 4.5, trend: "neutral" },
                { name: "Dr. Chen Wei", dept: "Computing", responses: 256, rating: 4.3, trend: "up" },
                { name: "Prof. Linda Osei", dept: "Business", responses: 312, rating: 4.1, trend: "down" },
              ].map((l, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={l.name} size="sm" />
                      <span className="text-sm font-medium text-foreground">{l.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{l.dept}</td>
                  <td className="px-5 py-3.5 text-sm font-medium text-foreground">{l.responses}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{l.rating}</span>
                      <div className="w-16 bg-muted rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${(l.rating / 5) * 100}%`, background: l.rating >= 4.5 ? "#10b981" : l.rating >= 4 ? NAVY_MID : GOLD }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    {l.trend === "up" ? <span className="text-emerald-600 flex items-center gap-1 text-xs"><ArrowUpRight size={13} />Rising</span>
                      : l.trend === "down" ? <span className="text-red-500 flex items-center gap-1 text-xs"><ArrowDownRight size={13} />Falling</span>
                      : <span className="text-muted-foreground text-xs">Stable</span>}
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant={l.rating >= 4.5 ? "success" : l.rating >= 4 ? "info" : "warning"}>
                      {l.rating >= 4.5 ? "Excellent" : l.rating >= 4 ? "Good" : "Average"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── User Management Page ─────────────────────────────────────────────────────
function UsersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [page, setPage] = useState(1);

  const users = [
    { name: "James Okonkwo", email: "j.okonkwo@student.regent.ac.uk", role: "Student", dept: "Business", status: "Active", joined: "Sep 2023" },
    { name: "Aisha Patel", email: "a.patel@student.regent.ac.uk", role: "Student", dept: "Health Sciences", status: "Active", joined: "Sep 2023" },
    { name: "Dr. Howard Richards", email: "h.richards@regent.ac.uk", role: "Lecturer", dept: "Business", status: "Active", joined: "Jan 2021" },
    { name: "Fatima Al-Rashid", email: "f.alrashid@student.regent.ac.uk", role: "Student", dept: "Law", status: "Inactive", joined: "Jan 2024" },
    { name: "Kwame Asante", email: "k.asante@student.regent.ac.uk", role: "Student", dept: "Computing", status: "Active", joined: "Sep 2022" },
    { name: "Prof. Linda Osei", email: "l.osei@regent.ac.uk", role: "Lecturer", dept: "Business", status: "Active", joined: "Mar 2019" },
    { name: "Marcus Thompson", email: "m.thompson@student.regent.ac.uk", role: "Student", dept: "Education", status: "Pending", joined: "Jan 2024" },
    { name: "Dr. Sarah Bloom", email: "s.bloom@regent.ac.uk", role: "Lecturer", dept: "Education", status: "Active", joined: "Aug 2020" },
  ];

  const filtered = users.filter(u =>
    (filter === "All" || u.role === filter) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>User Management</h2>
          <p className="text-sm text-muted-foreground">{users.length} users registered</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: NAVY }}>
          <UserPlus size={15} /> Add User
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 transition-all"
            style={{ "--tw-ring-color": GOLD } as React.CSSProperties} />
        </div>
        <div className="flex gap-2">
          {["All", "Student", "Lecturer", "Admin"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all`}
              style={{
                background: filter === f ? NAVY : "transparent",
                color: filter === f ? "white" : "#6b7280",
                border: `1px solid ${filter === f ? NAVY : "#e5e7eb"}`,
              }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["User", "Email", "Role", "Department", "Status", "Joined", "Actions"].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-5 py-3.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.slice((page - 1) * 5, page * 5).map((u, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} size="sm" />
                      <span className="text-sm font-medium text-foreground">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted-foreground">{u.email}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={u.role === "Admin" ? "info" : u.role === "Lecturer" ? "neutral" : "success"}>
                      {u.role}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{u.dept}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${u.status === "Active" ? "bg-emerald-500" : u.status === "Inactive" ? "bg-gray-400" : "bg-amber-400"}`} />
                      <span className={`text-xs font-medium ${u.status === "Active" ? "text-emerald-600" : u.status === "Inactive" ? "text-gray-500" : "text-amber-600"}`}>{u.status}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted-foreground">{u.joined}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg hover:bg-muted transition-colors"><Eye size={14} className="text-muted-foreground" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-muted transition-colors"><Edit2 size={14} className="text-muted-foreground" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={14} className="text-red-400" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-border">
          <p className="text-xs text-muted-foreground">Showing {(page - 1) * 5 + 1}–{Math.min(page * 5, filtered.length)} of {filtered.length} users</p>
          <div className="flex gap-1">
            {[1, 2].map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${page === p ? "text-white" : "text-muted-foreground hover:bg-muted"}`}
                style={{ background: page === p ? NAVY : "transparent" }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-md border border-border">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Add New User</h3>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-muted transition-colors"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[["Full Name", "text", "e.g. John Smith"], ["Email Address", "email", "e.g. j.smith@regent.ac.uk"], ["Student / Staff ID", "text", "e.g. STU2024050"]].map(([label, type, placeholder]) => (
                <div key={label as string}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
                  <input type={type as string} placeholder={placeholder as string}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:ring-2 transition-all"
                    style={{ "--tw-ring-color": GOLD } as React.CSSProperties} />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Role</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-sm focus:outline-none">
                  <option>Student</option>
                  <option>Lecturer</option>
                  <option>Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Department</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-sm focus:outline-none">
                  <option>Business</option>
                  <option>Computing</option>
                  <option>Health Sciences</option>
                  <option>Law</option>
                  <option>Education</option>
                  <option>Tourism</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4 border-t border-border">
              <button onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition-colors">
                Cancel
              </button>
              <button onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: NAVY }}>
                Create User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Settings Page ────────────────────────────────────────────────────────────
function SettingsPage() {
  const [notifications, setNotifications] = useState({ email: true, push: true, weekly: false, reminders: true });
  const [tab, setTab] = useState<"college" | "academic" | "notifications" | "roles" | "theme">("college");

  const tabs: { id: typeof tab; label: string; icon: React.ReactNode }[] = [
    { id: "college", label: "College Info", icon: <Building2 size={16} /> },
    { id: "academic", label: "Academic Year", icon: <Calendar size={16} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={16} /> },
    { id: "roles", label: "Roles & Permissions", icon: <Shield size={16} /> },
    { id: "theme", label: "Theme", icon: <Settings size={16} /> },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Settings</h2>
        <p className="text-sm text-muted-foreground">Manage your institution preferences and configurations</p>
      </div>

      <div className="flex gap-5 flex-col lg:flex-row">
        {/* Tab List */}
        <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible flex-shrink-0 lg:w-52">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap`}
              style={{
                background: tab === t.id ? NAVY : "transparent",
                color: tab === t.id ? "white" : "#6b7280",
              }}
              onMouseEnter={e => { if (tab !== t.id) (e.currentTarget as HTMLElement).style.background = "#f3f4f6"; }}
              onMouseLeave={e => { if (tab !== t.id) (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 bg-card rounded-xl shadow-sm border border-border p-6 space-y-6">
          {tab === "college" && (
            <>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>College Information</h3>
              <div className="flex items-center gap-4 pb-5 border-b border-border">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: NAVY }}>
                  <GraduationCap size={32} color={GOLD} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Regent College London</p>
                  <p className="text-sm text-muted-foreground">Established 1990 · Accredited Institution</p>
                </div>
                <button className="ml-auto text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors">Change Logo</button>
              </div>
              {[["College Name", "Regent College London"], ["Website", "www.regentcollegelondon.ac.uk"], ["Email Domain", "@regent.ac.uk"], ["Address", "Inner London House, 100 Westminster Bridge Rd, London SE1 7XA"]].map(([label, value]) => (
                <div key={label}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
                  <input type="text" defaultValue={value}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:ring-2 transition-all"
                    style={{ "--tw-ring-color": GOLD } as React.CSSProperties} />
                </div>
              ))}
              <button className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: NAVY }}>
                Save Changes
              </button>
            </>
          )}

          {tab === "academic" && (
            <>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Academic Year Settings</h3>
              {[
                ["Current Academic Year", "2023–2024"],
                ["Semester 1 Start", "September 2023"],
                ["Semester 1 End", "January 2024"],
                ["Semester 2 Start", "February 2024"],
                ["Semester 2 End", "June 2024"],
              ].map(([label, value]) => (
                <div key={label}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
                  <input type="text" defaultValue={value}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:ring-2 transition-all"
                    style={{ "--tw-ring-color": GOLD } as React.CSSProperties} />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Feedback Deadline Policy</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-sm focus:outline-none">
                  <option>End of each semester</option>
                  <option>End of each module</option>
                  <option>Custom per course</option>
                </select>
              </div>
              <button className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: NAVY }}>Save Changes</button>
            </>
          )}

          {tab === "notifications" && (
            <>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Notification Settings</h3>
              <div className="space-y-4">
                {[
                  { key: "email" as const, label: "Email Notifications", desc: "Receive important updates via email" },
                  { key: "push" as const, label: "Push Notifications", desc: "In-app and browser notifications" },
                  { key: "weekly" as const, label: "Weekly Summary Report", desc: "Digest of weekly feedback activity" },
                  { key: "reminders" as const, label: "Feedback Reminders", desc: "Automated reminders to complete pending forms" },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/30 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-foreground">{n.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
                    </div>
                    <div className={`relative w-11 h-6 rounded-full cursor-pointer transition-all duration-200`}
                      style={{ background: notifications[n.key] ? NAVY : "#d1d5db" }}
                      onClick={() => setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key] }))}>
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${notifications[n.key] ? "translate-x-5" : "translate-x-0.5"}`} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "roles" && (
            <>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Roles & Permissions</h3>
              <div className="space-y-3">
                {[
                  { role: "Administrator", color: NAVY, perms: ["All system access", "User management", "Reports", "Settings"] },
                  { role: "Lecturer", color: NAVY_MID, perms: ["View own feedback", "Download reports", "Profile management"] },
                  { role: "Student", color: NAVY_LIGHT, perms: ["Submit feedback", "View submissions", "Update profile"] },
                ].map(r => (
                  <div key={r.role} className="p-4 rounded-xl border border-border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: r.color + "15" }}>
                        <Shield size={15} style={{ color: r.color }} />
                      </div>
                      <span className="font-semibold text-sm text-foreground">{r.role}</span>
                      <button className="ml-auto text-xs px-2.5 py-1 rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors">Edit</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {r.perms.map(p => (
                        <span key={p} className="text-xs px-2.5 py-1 rounded-full border" style={{ background: r.color + "08", color: r.color, borderColor: r.color + "20" }}>
                          <CheckCircle size={10} className="inline mr-1" />{p}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "theme" && (
            <>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Theme & Appearance</h3>
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Colour Mode</label>
                <div className="flex gap-3">
                  {[["Light", "☀️"], ["Dark", "🌙"], ["System", "💻"]].map(([m, e]) => (
                    <button key={m}
                      className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-sm font-medium`}
                      style={{ borderColor: m === "Light" ? NAVY : "#e5e7eb", color: m === "Light" ? NAVY : "#6b7280", background: m === "Light" ? NAVY + "06" : "transparent" }}>
                      <span className="text-xl">{e}</span>
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Accent Colour</label>
                <div className="flex gap-3">
                  {[NAVY, GOLD, "#10b981", "#6366f1", "#f59e0b"].map(c => (
                    <button key={c} className={`w-9 h-9 rounded-full border-4 transition-all hover:scale-110`}
                      style={{ background: c, borderColor: c === NAVY ? "#c9a84c" : "transparent" }} />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Font Size</label>
                <input type="range" min="14" max="20" defaultValue="16" className="w-full accent-[#0d1b3e]" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Small</span><span>Default</span><span>Large</span>
                </div>
              </div>
              <button className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: NAVY }}>Apply Theme</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Layout Wrapper for Admin Screens ────────────────────────────────────────
function AdminLayout({ screen, onScreen, onLogout }: { screen: Screen; onScreen: (s: Screen) => void; onLogout: () => void }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNav>(
    screen === "admin" ? "dashboard"
    : screen === "reports" ? "reports"
    : screen === "users" ? "students"
    : screen === "settings" ? "settings"
    : screen === "feedback-form" ? "feedback"
    : screen === "lecturer" ? "lecturers"
    : "dashboard"
  );

  const titles: Record<Screen, string> = {
    admin: "Dashboard",
    student: "Student Portal",
    "feedback-form": "Feedback Form",
    lecturer: "Lecturer Dashboard",
    reports: "Reports & Analytics",
    users: "User Management",
    settings: "Settings",
    login: "Login",
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar activeNav={activeNav} onNav={setActiveNav} onScreen={onScreen} onLogout={onLogout} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav title={titles[screen]} onMenuClick={() => setSidebarOpen(true)} onScreen={onScreen} />
        <main className="flex-1 overflow-y-auto">
          {screen === "admin" && <AdminDashboard onScreen={onScreen} />}
          {screen === "student" && <StudentDashboard onScreen={onScreen} />}
          {screen === "feedback-form" && <FeedbackFormPage onBack={() => onScreen("student")} />}
          {screen === "lecturer" && <LecturerDashboard />}
          {screen === "reports" && <ReportsPage />}
          {screen === "users" && <UsersPage />}
          {screen === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [role, setRole] = useState<"admin" | "student" | "lecturer">("admin");

  const handleLogin = (r: "admin" | "student" | "lecturer") => {
    setRole(r);
    setScreen(r === "student" ? "student" : r === "lecturer" ? "lecturer" : "admin");
  };

  if (screen === "login") return <LoginPage onLogin={handleLogin} />;

  return <AdminLayout screen={screen} onScreen={setScreen} onLogout={() => setScreen("login")} />;
}
