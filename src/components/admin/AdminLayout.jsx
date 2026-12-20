import { NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import AdminIcon from "./AdminIcon";
import { Loading } from "./ui";
import { toAr } from "../../utils/format";
import "../../styles/admin.css";

const TABS = [
  { to: "/admin", label: "الرئيسية", icon: "home", end: true },
  { to: "/admin/users", label: "المستخدمون", icon: "users" },
  { to: "/admin/content", label: "المحتوى والأنشطة", icon: "book" },
  { to: "/admin/support", label: "الدعم", icon: "inbox", badge: true },
  { to: "/admin/metrics", label: "المعدلات", icon: "chart" },
  { to: "/admin/logs", label: "سجل النشاط", icon: "clock" },
  { to: "/admin/settings", label: "الإعدادات", icon: "settings" },
];

export default function AdminLayout() {
  const { authed, ready, tickets, settings, logout } = useAdmin();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  if (!authed) return <Navigate to="/admin/login" replace />;
  const openCount = tickets.filter((ticket) => ticket.status !== "closed").length;
  const handleLogout = () => { logout(); navigate("/admin/login", { replace: true }); };

  return (
    <div className={`adm-shell${settings.compactTables ? " compact" : ""}`}>
      <header className="adm-mobile-header">
        <button className="adm-icon-btn" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setMenuOpen((v) => !v)}><AdminIcon name={menuOpen ? "close" : "menu"} /></button>
        <div><strong>تواصُل</strong><small>لوحة الإدارة</small></div>
        <span className="adm-mobile-avatar">{(settings.adminName || "م").trim().charAt(0)}</span>
      </header>
      {menuOpen && <button className="adm-nav-backdrop" aria-label="إغلاق القائمة" onClick={() => setMenuOpen(false)} />}
      <nav className={`adm-nav${menuOpen ? " is-open" : ""}`} aria-label="التنقل الرئيسي">
        <div className="adm-brand"><span className="adm-brand-mark">ت</span><span>تواصُل<small>لوحة الإدارة</small></span></div>
        <div className="adm-nav-links">
          {TABS.map((tab) => <NavLink key={tab.to} to={tab.to} end={tab.end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `adm-tab${isActive ? " active" : ""}`}>
            <AdminIcon name={tab.icon} size={19} /><span>{tab.label}</span>
            {tab.badge && openCount > 0 && <b className="adm-count" aria-label={`${openCount} تذكرة غير مغلقة`}>{toAr(openCount)}</b>}
          </NavLink>)}
        </div>
        <div className="adm-nav-footer">
          <span className="adm-admin-avatar">{(settings.adminName || "م").trim().charAt(0)}</span>
          <span className="adm-admin-details"><strong>{settings.adminName || "مدير النظام"}</strong><small>{settings.adminRole || "مدير النظام"}</small></span>
          <button className="adm-logout" onClick={handleLogout} aria-label="تسجيل الخروج" title="تسجيل الخروج"><AdminIcon name="logout" size={18} /></button>
          <span className="adm-logout-label">تسجيل الخروج</span>
        </div>
      </nav>
      <main className="adm-main">{ready ? <Outlet /> : <Loading />}</main>
    </div>
  );
}
