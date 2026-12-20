import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { ROLES, ROLE_TONE, TICKET_STATUS, TICKET_TONE } from "../../data/adminOptions";
import { fmtDate, toAr } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import { Badge, EmptyState } from "../../components/admin/ui";

const FILTERS = [["all", "الكل"], ["open", "مفتوح"], ["progress", "قيد المعالجة"], ["closed", "مغلق"]];

// الدعم الفني: بحث بالاسم أو العنوان، وفلتر بالحالة، وبيان نوع اللي بعت
export default function AdminSupport() {
  const { tickets, userById } = useAdmin();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const count = (k) => (k === "all" ? tickets.length : tickets.filter((t) => t.status === k).length);

  const shown = useMemo(() => [...tickets].sort((a, b) => new Date(b.date) - new Date(a.date)).filter((t) => {
    const name = userById(t.userId)?.name ?? "";
    const q = query.trim();
    return (filter === "all" || t.status === filter) && (!q || name.includes(q) || t.title.includes(q));
  }), [tickets, filter, query, userById]);

  return (
    <>
      <h1 className="admin-title">الدعم الفني</h1>
      <label className="admin-searchbox"><AdminIcon name="search" /><input type="search" placeholder="بحث بالاسم أو العنوان" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="بحث في البلاغات" /></label>
      <div className="admin-chips" role="group" aria-label="فلتر بالحالة">
        {FILTERS.map(([k, label]) => <button key={k} className={filter === k ? "admin-chip on" : "admin-chip"} onClick={() => setFilter(k)}>{label} ({toAr(count(k))})</button>)}
      </div>
      {shown.length === 0 ? <EmptyState title="لا توجد بلاغات" hint="مفيش بلاغات مطابقة للبحث أو الفلتر." /> : (
        <ul className="admin-list single">
          {shown.map((t) => {
            const u = userById(t.userId);
            return (
              <li key={t.id}>
                <Link to={`/admin/support/${t.id}`} className="admin-card admin-user">
                  <span className="admin-user-text">
                    <strong>{t.title}</strong>
                    <small>{u?.name} · {fmtDate(t.date)}{t.replies.length > 0 ? ` · ${toAr(t.replies.length)} رد` : ""}</small>
                  </span>
                  <span className="admin-stack">{u && <Badge tone={ROLE_TONE[u.role]}>{ROLES[u.role]}</Badge>}<Badge tone={TICKET_TONE[t.status]}>{TICKET_STATUS[t.status]}</Badge></span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
