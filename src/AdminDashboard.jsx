import { Link, useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { TICKET_STATUS, TICKET_TONE } from "../../data/adminOptions";
import { toAr } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import { Badge, EmptyState } from "../../components/admin/ui";

// الأرقام كلها محسوبة من البيانات الحالية
export default function AdminDashboard() {
  const { users, activities, tickets, userById, logout } = useAdmin();
  const navigate = useNavigate();
  const openCount = tickets.filter((t) => t.status !== "closed").length;
  const latest = [...tickets].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  const stats = [
    { label: "المستخدمون", value: users.length, to: "/admin/users", icon: "users" },
    { label: "الأطفال", value: users.filter((u) => u.role === "child").length, to: "/admin/users?role=child", icon: "smile" },
    { label: "الأنشطة", value: activities.length, to: "/admin/content", icon: "book" },
    { label: "بلاغات مفتوحة", value: openCount, to: "/admin/support", icon: "inbox" },
  ];

  return (
    <>
      <div className="admin-row between">
        <p className="admin-hello">مرحبًا بك</p>
        <button className="admin-link" onClick={() => { logout(); navigate("/admin/login"); }}><AdminIcon name="logout" size={18} /> تسجيل الخروج</button>
      </div>
      <h1 className="admin-title big">أهلًا، مدير النظام</h1>

      <section className="admin-stats" aria-label="ملخص المنصة">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="admin-card admin-stat">
            <span className="admin-stat-i"><AdminIcon name={s.icon} size={20} /></span>
            <span>{s.label}</span><strong>{toAr(s.value)}</strong>
          </Link>
        ))}
      </section>

      <section className="admin-card">
        <div className="admin-row between"><h2 className="admin-h2">آخر البلاغات</h2><Link to="/admin/support" className="admin-link">عرض الكل</Link></div>
        {latest.length === 0 ? <EmptyState title="لا توجد بلاغات" hint="لما يوصل بلاغ هيظهر هنا." /> : latest.map((t) => (
          <Link key={t.id} to={`/admin/support/${t.id}`} className="admin-row between admin-item">
            <span className="admin-item-t"><strong>{t.title}</strong><small>{userById(t.userId)?.name}</small></span>
            <Badge tone={TICKET_TONE[t.status]}>{TICKET_STATUS[t.status]}</Badge>
          </Link>
        ))}
      </section>

      <Link to="/admin/logs" className="admin-btn soft admin-linkbtn"><AdminIcon name="clock" size={18} /> سجل النظام</Link>
    </>
  );
}
