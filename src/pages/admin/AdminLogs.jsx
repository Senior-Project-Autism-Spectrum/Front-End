import { useMemo, useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import { fmtDateTime, toAr, normalizeArabic } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { EmptyState } from "../../components/admin/ui";

const ACTIONS = [
  ["all", "كل الإجراءات"], ["add_activity", "إضافة نشاط"], ["edit_activity", "تعديل نشاط"], ["delete_activity", "حذف نشاط"], ["toggle_activity", "إظهار أو إخفاء نشاط"],
  ["disable_user", "تعطيل حساب"], ["activate_user", "تفعيل حساب"], ["reject_user", "رفض طلب"], ["update_user", "تعديل مستخدم"], ["close_ticket", "إغلاق تذكرة"], ["update_ticket", "تحديث تذكرة"], ["reply_ticket", "الرد على تذكرة"], ["internal_note", "ملاحظة داخلية"], ["save_settings", "حفظ الإعدادات"], ["other", "أخرى"],
];
const iconFor = (action = "other") => action.includes("activity") ? "book" : action.includes("user") ? "users" : action.includes("ticket") || action.includes("reply") || action.includes("note") ? "message" : action === "save_settings" ? "settings" : "clock";
export default function AdminLogs() {
  const { logs, resetData } = useAdmin();
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("all");
  const [dateRange, setDateRange] = useState("all");
  const [confirm, setConfirm] = useState(false);
  const shown = useMemo(() => logs.filter((log) => {
    const search = normalizeArabic(query);
    const text = normalizeArabic(`${log.text || ""} ${log.targetName || ""} ${log.actor || ""}`);
    const date = new Date(log.at);
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dateOk = dateRange === "all" || (dateRange === "today" && date >= todayStart) || (dateRange === "7d" && date >= new Date(now.getTime() - 7 * 86400000)) || (dateRange === "30d" && date >= new Date(now.getTime() - 30 * 86400000));
    return (!search || text.includes(search)) && (action === "all" || (log.action || "other") === action) && dateOk;
  }), [logs, query, action, dateRange]);
  return <>
    <div className="adm-page-heading"><div><p className="adm-eyebrow">تتبّع إجراءات الإدارة</p><h1 className="adm-title">سجل النشاط</h1><p className="adm-subtitle">كل تغيير إداري يُسجَّل مع توقيته ومن نفّذه وعلى مَن تم.</p></div><span className="adm-heading-stat"><strong>{toAr(shown.length)}</strong><span>من {toAr(logs.length)} إجراء</span></span></div>
    <section className="adm-card adm-toolbar-card adm-logs-toolbar"><label className="adm-search-wrap"><AdminIcon name="search" size={18} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحثي بالإجراء أو اسم الشخص" aria-label="بحث في سجل النشاط" /></label><div className="adm-filter-grid"><label><span>نوع الإجراء</span><select value={action} onChange={(e) => setAction(e.target.value)}>{ACTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label><span>الفترة</span><select value={dateRange} onChange={(e) => setDateRange(e.target.value)}><option value="all">كل التواريخ</option><option value="today">اليوم</option><option value="7d">آخر ٧ أيام</option><option value="30d">آخر ٣٠ يومًا</option></select></label></div></section>
    {shown.length === 0 ? <EmptyState icon="clock" title="لا توجد نتائج في السجل" hint="جرّبي تغيير البحث أو الفلاتر." /> : <ul className="adm-logs-list adm-logs-compact">{shown.map((log) => <li key={log.id}><span className={`adm-log-icon log-${log.action || "other"}`}><AdminIcon name={iconFor(log.action)} size={16} /></span><div className="adm-log-row-main"><strong>{log.text}</strong><small>الإجراء على: {log.targetName || (log.text?.includes(":") ? log.text.split(":").slice(1).join(":").trim() : "لوحة الإدارة")} · نفّذه: {log.actor || "مدير النظام"}</small></div><time dateTime={log.at}>{fmtDateTime(log.at)}</time></li>)}</ul>}
    <button className="adm-btn soft adm-reset-button" onClick={() => setConfirm(true)}>إعادة ضبط البيانات التجريبية</button>
    {confirm && <ConfirmDialog title="إعادة ضبط البيانات؟" message="ستعود المستخدمون والأنشطة والتذاكر والسجل إلى البيانات الأولية، وستُمسح التعديلات المحلية الحالية." confirmLabel="إعادة الضبط" onConfirm={() => { resetData(); setConfirm(false); }} onCancel={() => setConfirm(false)} />}
  </>;
}
