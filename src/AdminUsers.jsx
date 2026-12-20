import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { ROLES, ROLE_TONE, USER_STATUS, USER_TONE } from "../../data/adminOptions";
import { toAr } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import { Badge, EmptyState } from "../../components/admin/ui";

const ROLE_FILTERS = [["all", "الكل"], ["parent", "ولي أمر"], ["specialist", "أخصائي"], ["child", "طفل"]];

// المستخدمون: بحث، فلتر بالنوع والحالة، وتعطيل/تفعيل بدل الحذف
export default function AdminUsers() {
  const { users, userById, setUserStatus } = useAdmin();
  const [sp] = useSearchParams();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState(ROLE_FILTERS.some(([k]) => k === sp.get("role")) ? sp.get("role") : "all");
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState(null);

  const shown = useMemo(() => users.filter((u) =>
    (role === "all" || u.role === role) && (status === "all" || u.status === status) && u.name.includes(query.trim())), [users, role, status, query]);
  const selected = users.find((u) => u.id === selectedId);
  const count = (k) => (k === "all" ? users.length : users.filter((u) => u.role === k).length);
  const act = (s) => { setUserStatus(selected.id, s); setSelectedId(null); };

  return (
    <>
      <h1 className="admin-title">إدارة المستخدمين</h1>
      <label className="admin-searchbox"><AdminIcon name="search" /><input type="search" placeholder="بحث بالاسم" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="بحث عن مستخدم" /></label>
      <div className="admin-toolbar">
        <div className="admin-chips" role="group" aria-label="فلتر بالنوع">
          {ROLE_FILTERS.map(([k, label]) => <button key={k} className={role === k ? "admin-chip on" : "admin-chip"} onClick={() => setRole(k)}>{label} ({toAr(count(k))})</button>)}
        </div>
        <select className="admin-select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="فلتر بالحالة">
          <option value="all">كل الحالات</option>
          {Object.entries(USER_STATUS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </div>

      {shown.length === 0 ? <EmptyState icon="users" title="لا يوجد مستخدمون مطابقون" hint="جرّبي تغيير البحث أو الفلتر." /> : (
        <ul className="admin-list">
          {shown.map((u) => (
            <li key={u.id}>
              <button className="admin-card admin-user" onClick={() => setSelectedId(u.id)}>
                <span className={`admin-avatar ${u.status}`}>{u.name.replace("د. ", "")[0]}</span>
                <span className="admin-user-text">
                  <strong>{u.name}</strong>
                  <small>{u.role === "child" ? `ولي الأمر: ${userById(u.parentId)?.name ?? "—"}` : u.email}</small>
                </span>
                <span className="admin-stack"><Badge tone={ROLE_TONE[u.role]}>{ROLES[u.role]}</Badge><Badge tone={USER_TONE[u.status]}>{USER_STATUS[u.status]}</Badge></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="admin-hint">اضغط على المستخدم للتفاصيل والتعطيل أو التفعيل</p>

      {selected && (
        <div className="admin-overlay bottom" onClick={() => setSelectedId(null)}>
          <div className="admin-dialog" role="dialog" aria-modal="true" aria-labelledby="u-t" onClick={(e) => e.stopPropagation()}>
            <h2 id="u-t">{selected.name}</h2>
            <div className="admin-stack row"><Badge tone={ROLE_TONE[selected.role]}>{ROLES[selected.role]}</Badge><Badge tone={USER_TONE[selected.status]}>{USER_STATUS[selected.status]}</Badge></div>
            <dl className="admin-dl">
              {selected.email && (<><dt>البريد</dt><dd>{selected.email}</dd></>)}
              {selected.role === "child" && (<>
                <dt>ولي الأمر</dt><dd>{userById(selected.parentId)?.name ?? "—"}</dd>
                <dt>الأخصائي</dt><dd>{userById(selected.specialistId)?.name ?? "غير مرتبط بأخصائي"}</dd>
              </>)}
            </dl>
            {selected.status === "pending" && (<>
              <button className="admin-btn primary" onClick={() => act("active")}>قبول الطلب</button>
              <button className="admin-btn danger" onClick={() => act("disabled")}>رفض الطلب</button>
            </>)}
            {selected.status === "active" && <button className="admin-btn danger" onClick={() => act("disabled")}>تعطيل الحساب</button>}
            {selected.status === "disabled" && <button className="admin-btn primary" onClick={() => act("active")}>تفعيل الحساب</button>}
            <button className="admin-btn soft" onClick={() => setSelectedId(null)}>إغلاق</button>
          </div>
        </div>
      )}
    </>
  );
}
