import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { USER_STATUS, ROLE_LABELS, STATUS_TONE, fmtDate, fmtDateTime, toAr, normalizeArabic } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { Badge, EmptyState } from "../../components/admin/ui";

const roleIsChild = (role) => role === "طفل" || role === "child";
const roleIsParent = (role) => role === "ولي الأمر" || role === "parent";
const roleIsSpecialist = (role) => role === "أخصائي" || role === "specialist";

export default function AdminUsers() {
  const { users, setUserStatus } = useAdmin();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(() => searchParams.get("status") || "all");
  const [role, setRole] = useState(() => searchParams.get("role") || "all");
  const [sort, setSort] = useState("newest");
  const [selectedId, setSelectedId] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [reason, setReason] = useState("");
  const selected = users.find((user) => user.id === selectedId);
  const shown = useMemo(() => [...users].filter((user) => {
    const q = normalizeArabic(query);
    const name = normalizeArabic(user.name);
    const email = normalizeArabic(user.email);
    const phone = normalizeArabic(user.phone || "");
    const matchesQuery = !q || name.includes(q) || email.includes(q) || phone.includes(q);
    const matchesRole = role === "all" || (role === "طفل" ? roleIsChild(user.role) : role === "ولي الأمر" ? roleIsParent(user.role) : role === "أخصائي" ? roleIsSpecialist(user.role) : user.role === role);
    return matchesQuery && (status === "all" || user.status === status) && matchesRole;
  }).sort((a, b) => sort === "name" ? a.name.localeCompare(b.name, "ar") : new Date(b.createdAt || 0) - new Date(a.createdAt || 0)), [users, query, status, role, sort]);

  const changeFilter = (key, value) => {
    if (key === "status") setStatus(value); else setRole(value);
    const next = new URLSearchParams(searchParams);
    if (value === "all") next.delete(key); else next.set(key, value);
    setSearchParams(next, { replace: true });
  };
  const requestStatus = (nextStatus) => {
    if (!selected) return;
    setReason("");
    setPendingAction({ id: selected.id, status: nextStatus, name: selected.name, role: selected.role });
  };
  const confirmAction = () => {
    if (pendingAction) setUserStatus(pendingAction.id, pendingAction.status, { reason });
    setPendingAction(null);
    setSelectedId(null);
    setReason("");
  };
  const actionCopy = {
    active: ["تأكيد تفعيل الحساب؟", `سيتم تفعيل حساب ${pendingAction?.name} والسماح له باستخدام المنصة.`, "تفعيل الحساب", "primary"],
    disabled: ["تأكيد تعطيل الحساب؟", `سيتم تعطيل حساب ${pendingAction?.name}.`, "تعطيل الحساب", "danger"],
    rejected: ["تأكيد رفض الطلب؟", `سيتم رفض طلب ${pendingAction?.name}. لن يتم تحويله إلى حساب معطّل.`, "رفض الطلب", "danger"],
  };
  const actionDetails = pendingAction ? actionCopy[pendingAction.status] : null;

  return <>
    <div className="adm-page-heading"><div><p className="adm-eyebrow">إدارة الحسابات والصلاحيات</p><h1 className="adm-title">المستخدمون</h1><p className="adm-subtitle">ابحثي عن الحسابات وراجعي دور كل مستخدم وحالته.</p></div><div className="adm-heading-stat"><strong>{toAr(shown.length)}</strong><span>نتيجة</span></div></div>
    <section className="adm-card adm-toolbar-card">
      <label className="adm-search-wrap"><AdminIcon name="search" size={18} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="بحث بالاسم أو البريد أو رقم الهاتف" aria-label="بحث بالاسم أو البريد الإلكتروني أو رقم الهاتف" /></label>
      <div className="adm-filter-grid users-filters">
        <label><span>الدور</span><select value={role} onChange={(e) => changeFilter("role", e.target.value)} aria-label="فلترة حسب الدور"><option value="all">كل الأدوار</option><option value="ولي الأمر">ولي الأمر</option><option value="أخصائي">أخصائي</option><option value="طفل">طفل</option></select></label>
        <label><span>الحالة</span><select value={status} onChange={(e) => changeFilter("status", e.target.value)} aria-label="فلترة حسب الحالة"><option value="all">كل الحالات</option>{Object.entries(USER_STATUS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <label><span>الترتيب</span><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="ترتيب المستخدمين"><option value="newest">الأحدث إضافة</option><option value="name">الاسم أبجديًا</option></select></label>
      </div>
      <div className="adm-results-line"><span>عدد النتائج المطابقة</span><strong>{toAr(shown.length)} من {toAr(users.length)}</strong></div>
    </section>
    {shown.length === 0 ? <EmptyState icon="users" title="لا يوجد مستخدمون مطابقون" hint="جرّبي تغيير البحث أو الفلاتر." /> : <ul className="adm-user-grid">{shown.map((user) => <li key={user.id}><button className="adm-user-card" onClick={() => setSelectedId(user.id)}>
      <span className={`adm-user-avatar tone-${user.status}`}>{user.name.trim().charAt(0)}</span><span className="adm-user-card-main"><strong>{user.name}</strong><small>{ROLE_LABELS[user.role] || user.role}</small><small>{user.email}</small></span><Badge tone={STATUS_TONE[user.status]}>{USER_STATUS[user.status]}</Badge><span className="adm-user-card-foot"><small>تاريخ التسجيل: {fmtDate(user.createdAt)}</small><AdminIcon name="back" size={17} /></span>
    </button></li>)}</ul>}

    {selected && <div className="adm-overlay" onClick={() => setSelectedId(null)}><section className="adm-dialog adm-user-dialog" role="dialog" aria-modal="true" aria-labelledby="user-dialog-title" onClick={(e) => e.stopPropagation()}>
      <div className="adm-dialog-heading"><span className="adm-user-avatar">{selected.name.trim().charAt(0)}</span><div><h2 id="user-dialog-title">{selected.name}</h2><p>{ROLE_LABELS[selected.role] || selected.role}</p></div><button className="adm-icon-btn" onClick={() => setSelectedId(null)} aria-label="إغلاق تفاصيل المستخدم"><AdminIcon name="close" /></button></div>
      <div className="adm-user-details"><span>البريد الإلكتروني</span><strong>{selected.email || "غير مسجل"}</strong><span>رقم التليفون</span><strong dir="ltr">{selected.phone || "لم يُضف رقم هاتف"}</strong><span>تاريخ التسجيل</span><strong>{fmtDateTime(selected.createdAt)}</strong><span>الحالة الحالية</span><strong><Badge tone={STATUS_TONE[selected.status]}>{USER_STATUS[selected.status] || selected.status}</Badge></strong></div>
      {selected.status === "disabled" && <div className="adm-account-audit"><strong>تفاصيل تعطيل الحساب</strong><p>السبب: {selected.disableReason || "لم يُسجّل سبب"}</p><p>التاريخ: {selected.disabledAt ? fmtDateTime(selected.disabledAt) : "غير متاح"}</p><p>بواسطة: {selected.disabledBy || "غير معروف"}</p></div>}
      {selected.status === "rejected" && <div className="adm-account-audit"><strong>تفاصيل رفض الطلب</strong><p>السبب: {selected.rejectionReason || "لم يُسجّل سبب"}</p><p>التاريخ: {selected.rejectedAt ? fmtDateTime(selected.rejectedAt) : "غير متاح"}</p><p>بواسطة: {selected.rejectedBy || "غير معروف"}</p></div>}
      {roleIsSpecialist(selected.role) && <section className="adm-user-documents"><h3>المستندات المرفوعة</h3>{[["nationalId", "البطاقة الشخصية"], ["certificate", "الشهادة" ]].map(([key, label]) => <div className="adm-document-row" key={key}><span>{label}</span>{selected.documents?.[key] ? <a href={selected.documents[key]} target="_blank" rel="noreferrer">عرض المستند <AdminIcon name="back" size={14}/></a> : <small>لم يتم رفع المستند</small>}</div>)}</section>}
      {roleIsParent(selected.role) && <section className="adm-user-documents"><h3>الأطفال المرتبطون بولي الأمر</h3>{(() => { const children = users.filter((u) => roleIsChild(u.role) && (u.parentId === selected.id || u.parentId === String(selected.id) || (selected.children || []).includes(u.id) || (selected.children || []).includes(u.name))); return children.length ? children.map((child) => <div className="adm-document-row" key={child.id}><span>{child.name}</span><small>{USER_STATUS[child.status] || child.status}</small></div>) : selected.children?.length ? selected.children.map((child, index) => <div className="adm-document-row" key={`${child}-${index}`}><span>{typeof child === "string" ? child : child.name}</span></div>) : <p className="adm-muted-note">لا توجد ملفات أطفال مرتبطة بهذا الحساب بعد.</p>; })()}</section>}
      <div className="adm-user-action-row">
        {selected.status === "pending" && <><button className="adm-btn primary" onClick={() => requestStatus("active")}>قبول الحساب</button><button className="adm-btn danger" onClick={() => requestStatus("rejected")}>رفض الطلب</button></>}
        {selected.status === "active" && <button className="adm-btn danger" onClick={() => requestStatus("disabled")}>تعطيل الحساب</button>}
        {(selected.status === "disabled" || selected.status === "rejected") && <button className="adm-btn primary" onClick={() => requestStatus("active")}>تفعيل الحساب</button>}
      </div>
    </section></div>}
    {pendingAction && actionDetails && <ConfirmDialog title={actionDetails[0]} message={actionDetails[1]} confirmLabel={actionDetails[2]} tone={actionDetails[3]} onConfirm={confirmAction} onCancel={() => setPendingAction(null)} extra={<label className="adm-confirm-reason">{pendingAction.status === "disabled" ? "سبب التعطيل (اختياري)" : "سبب الرفض (اختياري)"}<textarea rows={2} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="اكتبي السبب إن وُجد..." /></label>} />}
  </>;
}
