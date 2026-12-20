import { Link } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { fmtDateTime, toAr, TICKET_STATUS, STATUS_TONE } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import { Badge, EmptyState } from "../../components/admin/ui";

export default function AdminDashboard() {
  const { activities, tickets, users, logs, settings } = useAdmin();
  const openCount = tickets.filter((ticket) => ticket.status !== "closed").length;
  const childNames = new Set(users.filter((user) => user.role === "طفل" || user.role === "child").map((user) => String(user.id)));
  users.filter((user) => user.role === "ولي الأمر" || user.role === "parent").forEach((parent) => (parent.children || []).forEach((child) => childNames.add(typeof child === "object" ? String(child.id || child.name) : String(child))));
  const stats = [
    { label: "المستخدمون", value: users.length, icon: "users", tone: "blue", to: "/admin/users", note: "إجمالي الحسابات" },
    { label: "الأطفال", value: childNames.size, icon: "smile", tone: "green", to: "/admin/users?role=طفل", note: "ملفات الأطفال" },
    { label: "الأنشطة", value: activities.length, icon: "book", tone: "purple", to: "/admin/content", note: "أنشطة المنصة" },
    { label: "التذاكر المفتوحة", value: openCount, icon: "inbox", tone: "gold", to: "/admin/support", note: "تحتاج متابعة" },
  ];
  const latestTickets = [...tickets].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
  return <>
    <div className="adm-dashboard-welcome"><div><p className="adm-eyebrow">لوحة إدارة {settings.organizationName || "تواصُل"}</p><h1 className="adm-title">أهلًا، {settings.adminName || "مدير النظام"}</h1><p className="adm-subtitle">دي نظرة سريعة على حالة المنصة وآخر الإجراءات.</p></div><Link className="adm-btn soft adm-dashboard-action" to="/admin/logs"><AdminIcon name="clock" size={17} /> سجل النشاط</Link></div>
    <section className="adm-stats-grid">{stats.map((item) => { const body = <><span className={`adm-stat-icon ${item.tone}`}><AdminIcon name={item.icon} size={21} /></span><span className="adm-stat-label">{item.label}</span><strong>{toAr(item.value)}</strong><small>{item.note}</small></>; return item.to ? <Link key={item.label} to={item.to} className="adm-card adm-stat-card">{body}</Link> : <div key={item.label} className="adm-card adm-stat-card">{body}</div>; })}</section>
    <div className="adm-dashboard-grid"><section className="adm-card"><div className="adm-card-heading"><div><h2 className="adm-h2">أحدث تذاكر الدعم</h2><p>آخر البلاغات الواردة للمنصة.</p></div><Link to="/admin/support" className="adm-text-link">عرض الكل <AdminIcon name="back" size={15} /></Link></div>{latestTickets.length === 0 ? <EmptyState title="لا توجد تذاكر بعد" /> : <ul className="adm-dashboard-ticket-list">{latestTickets.map((ticket) => <li key={ticket.id}><Link to={`/admin/support/${ticket.id}`}><span className="adm-ticket-avatar"><AdminIcon name="message" size={18} /></span><span className="adm-ticket-item-main"><strong>{ticket.title}</strong><small>#{toAr(ticket.id)} · {ticket.from} · {fmtDateTime(ticket.date)}</small></span><Badge tone={STATUS_TONE[ticket.status]}>{TICKET_STATUS[ticket.status]}</Badge></Link></li>)}</ul>}</section>
      <section className="adm-card"><div className="adm-card-heading"><div><h2 className="adm-h2">آخر نشاطات الأدمن</h2><p>سجل تغييرات الإدارة الأخيرة.</p></div><Link to="/admin/logs" className="adm-text-link">عرض السجل <AdminIcon name="back" size={15} /></Link></div>{logs.length === 0 ? <EmptyState icon="clock" title="السجل فارغ" /> : <ul className="adm-latest-logs">{logs.slice(0, 5).map((log) => <li key={log.id}><span className="adm-log-dot" /><span><strong>{log.text}</strong><small>{fmtDateTime(log.at)}</small></span></li>)}</ul>}</section></div>
    <div className="adm-dashboard-footnote"><AdminIcon name="users" size={17} /> يوجد حاليًا {toAr(users.filter((user) => user.status === "pending").length)} حسابات في انتظار المراجعة. <Link to="/admin/users?status=pending">مراجعة الحسابات</Link></div>
  </>;
}
