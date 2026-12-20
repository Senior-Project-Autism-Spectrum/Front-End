import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { AGE_GROUPS } from "../../data/adminOptions";
import AdminIcon from "../../components/admin/AdminIcon";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { Badge, EmptyState } from "../../components/admin/ui";

const ageLabel = (v) => AGE_GROUPS.find((g) => g.value === v)?.label ?? v;

// المحتوى والأنشطة: بحث وفلتر بالسن والظهور، إخفاء/إظهار، وحذف بتأكيد
export default function AdminContent() {
  const { activities, deleteActivity, toggleActivity } = useAdmin();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [age, setAge] = useState("all");
  const [vis, setVis] = useState("all");
  const [toDelete, setToDelete] = useState(null);

  const shown = useMemo(() => activities.filter((a) =>
    a.title.includes(query.trim()) && (age === "all" || a.ages === age) && (vis === "all" || (vis === "visible") === (a.visible !== false))), [activities, query, age, vis]);

  return (
    <>
      <h1 className="admin-title">المحتوى والأنشطة</h1>
      <Link to="/admin/content/new" className="admin-btn primary admin-linkbtn"><AdminIcon name="plus" /> إضافة نشاط</Link>
      <label className="admin-searchbox"><AdminIcon name="search" /><input type="search" placeholder="بحث باسم النشاط" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="بحث عن نشاط" /></label>
      <div className="admin-toolbar">
        <select className="admin-select" value={age} onChange={(e) => setAge(e.target.value)} aria-label="فلتر بالسن">
          <option value="all">كل الأعمار</option>{AGE_GROUPS.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
        </select>
        <select className="admin-select" value={vis} onChange={(e) => setVis(e.target.value)} aria-label="فلتر بالظهور">
          <option value="all">ظاهر ومخفي</option><option value="visible">ظاهر للأطفال</option><option value="hidden">مخفي</option>
        </select>
      </div>

      {shown.length === 0 ? <EmptyState icon="book" title="لا توجد أنشطة مطابقة" hint="أضيفي نشاط جديد أو غيّري الفلتر." /> : (
        <ul className="admin-list">
          {shown.map((a) => (
            <li key={a.id} className={`admin-card admin-activity${a.visible === false ? " dim" : ""}`}>
              <span className="admin-thumb" style={{ background: a.color }}><AdminIcon name={a.icon} size={26} /></span>
              <span className="admin-user-text">
                <strong>{a.title}</strong>
                <span className="admin-tags"><Badge tone="neutral">{ageLabel(a.ages)}</Badge><Badge tone="info">{a.skill}</Badge>{a.visible === false && <Badge tone="warn">مخفي</Badge>}</span>
              </span>
              <span className="admin-actions">
                <button className="admin-iconbtn" onClick={() => navigate(`/admin/content/${a.id}/edit`)} aria-label={`تعديل ${a.title}`} title="تعديل"><AdminIcon name="edit" size={18} /></button>
                <button className="admin-iconbtn" onClick={() => toggleActivity(a.id)} aria-label={a.visible === false ? `إظهار ${a.title}` : `إخفاء ${a.title}`} title={a.visible === false ? "إظهار" : "إخفاء"}><AdminIcon name={a.visible === false ? "eye" : "eyeoff"} size={18} /></button>
                <button className="admin-iconbtn danger" onClick={() => setToDelete(a)} aria-label={`حذف ${a.title}`} title="حذف"><AdminIcon name="trash" size={18} /></button>
              </span>
            </li>
          ))}
        </ul>
      )}

      {toDelete && <ConfirmDialog title="حذف النشاط؟" message={`سيتم حذف "${toDelete.title}" نهائيًا ولن يظهر للأطفال.`} confirmLabel="حذف"
        onConfirm={() => { deleteActivity(toDelete.id); setToDelete(null); }} onCancel={() => setToDelete(null)} />}
    </>
  );
}
