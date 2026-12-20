import { NavLink, Navigate, Outlet } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import AdminIcon from "./AdminIcon";
import { Loading } from "./ui";
import { toAr } from "../../utils/format";
import "../../styles/admin.css";

// غلاف الأدمن: قايمة جانبية على اللاب، وشريط سفلي على الموبايل. بيحوّل للدخول لو مش مسجّل.
const TABS = [
  { to: "/admin", label: "الرئيسية", icon: "home", end: true },
  { to: "/admin/users", label: "المستخدمون", icon: "users" },
  { to: "/admin/content", label: "المحتوى", icon: "book" },
  { to: "/admin/support", label: "الدعم", icon: "inbox", badge: true },
  { to: "/admin/metrics", label: "المعدلات", icon: "chart" },
  { to: "/admin/logs", label: "السجل", icon: "clock", desktopOnly: true },
];

export default function AdminLayout() {
  const { authed, ready, tickets } = useAdmin();
  if (!authed) return <Navigate to="/admin/login" replace />;
  const open = tickets.filter((t) => t.status !== "closed").length;
  return (
    <div className="admin-shell">
      <main className="admin-main">{ready ? <Outlet /> : <Loading />}</main>
      <nav className="admin-nav" aria-label="التنقل الرئيسي">
        <div className="admin-brand" aria-hidden="true">تواصُل</div>
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end}
            className={({ isActive }) => `admin-tab${isActive ? " active" : ""}${t.desktopOnly ? " desktop-only" : ""}`}>
            <AdminIcon name={t.icon} size={20} />
            <span>{t.label}</span>
            {t.badge && open > 0 && <b className="admin-count" aria-label={`${open} بلاغ مفتوح`}>{toAr(open)}</b>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
