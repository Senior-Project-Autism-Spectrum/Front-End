import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { toAr, normalizeArabic } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { Badge, EmptyState } from "../../components/admin/ui";

export default function AdminContent() {
  const { activities, deleteActivity, toggleActivity } = useAdmin();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [age, setAge] = useState("all");
  const [visibility, setVisibility] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("name");
  const [toDelete, setToDelete] = useState(null);
  const shown = useMemo(() => [...activities].filter((activity) => {
    const q = normalizeArabic(query);
    const matchesQuery = !q || normalizeArabic(activity.title).includes(q) || normalizeArabic(activity.description || "").includes(q);
    const ages = Array.isArray(activity.ages) ? activity.ages : [4, 10];
    const ageLabel = `${ages[0]}-${ages[1]}`;
    return matchesQuery && (category === "all" || (activity.category || "تواصل") === category) && (age === "all" || ageLabel === age || (age === "7-10" && ages[0] >= 7) || (age === "4-6" && ages[0] <= 4 && ages[1] <= 6)) && (visibility === "all" || (visibility === "visible") === (activity.visible !== false));
  }).sort((a, b) => sort === "name" ? a.title.localeCompare(b.title, "ar") : Number(b.visible !== false) - Number(a.visible !== false)), [activities, query, age, visibility, category, sort]);
  return <>
    <div className="adm-page-heading"><div><p className="adm-eyebrow">إدارة المواد التعليمية</p><h1 className="adm-title">المحتوى والأنشطة</h1><p className="adm-subtitle">نظّمي الأنشطة حسب العمر وحالة الظهور.</p></div><Link to="/admin/content/new" className="adm-btn primary adm-heading-button"><AdminIcon name="plus" size={18} /> إضافة نشاط</Link></div>
    <section className="adm-card adm-toolbar-card"><label className="adm-search-wrap"><AdminIcon name="search" size={18} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="بحث باسم النشاط أو وصفه" aria-label="بحث عن نشاط" /></label><div className="adm-filter-grid"><label><span>الفئة العمرية</span><select value={age} onChange={(e) => setAge(e.target.value)} aria-label="فلترة حسب العمر"><option value="all">كل الأعمار</option><option value="4-6">٤–٦ سنوات</option><option value="7-10">٧–١٠ سنوات</option></select></label><label><span>التصنيف</span><select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="فلترة حسب التصنيف"><option value="all">كل التصنيفات</option><option value="تواصل">تواصل</option><option value="مشاعر">مشاعر</option><option value="تهدئة">تهدئة</option></select></label><label><span>الظهور</span><select value={visibility} onChange={(e) => setVisibility(e.target.value)} aria-label="فلترة حسب الظهور"><option value="all">ظاهر ومخفي</option><option value="visible">ظاهر للأطفال</option><option value="hidden">مخفي</option></select></label><label><span>الترتيب</span><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="ترتيب الأنشطة"><option value="name">الاسم أبجديًا</option><option value="visibility">حالة الظهور</option></select></label></div><div className="adm-results-line"><span>الأنشطة المطابقة</span><strong>{toAr(shown.length)} من {toAr(activities.length)}</strong></div></section>
    {shown.length === 0 ? <EmptyState icon="book" title="لا توجد أنشطة مطابقة" hint="غيّري البحث أو الفلاتر، أو أضيفي نشاطًا جديدًا." /> : <ul className="adm-activity-grid">{shown.map((activity) => { const ages = Array.isArray(activity.ages) ? activity.ages : [4, 10]; return <li key={activity.id} className={`adm-card adm-activity-card${activity.visible === false ? " is-hidden" : ""}`}><span className="adm-activity-icon" style={{ background: activity.color || "#e4e8f3" }}>{activity.image ? <img src={activity.image} alt="" /> : <AdminIcon name={activity.icon || (activity.category === "مشاعر" ? "smile" : activity.category === "تهدئة" ? "activity" : "book")} size={23} />}</span><div className="adm-activity-main"><strong>{activity.title}</strong><p>{activity.description || "لا يوجد وصف لهذا النشاط."}</p><div className="adm-inline-badges"><Badge tone="info">{toAr(ages[0])}–{toAr(ages[1])} سنوات</Badge><Badge tone="neutral">{activity.category || "تواصل"}</Badge><Badge tone={activity.visible === false ? "neutral" : "success"}>{activity.visible === false ? "مخفي" : "ظاهر للأطفال"}</Badge></div></div><div className="adm-card-actions"><button className="adm-icon-btn" onClick={() => navigate(`/admin/content/${activity.id}/edit`)} aria-label={`تعديل نشاط ${activity.title}`} title="تعديل"><AdminIcon name="edit" size={18} /></button><button className="adm-icon-btn" onClick={() => toggleActivity(activity.id)} aria-label={activity.visible === false ? `إظهار نشاط ${activity.title}` : `إخفاء نشاط ${activity.title}`} title={activity.visible === false ? "إظهار" : "إخفاء"}><AdminIcon name={activity.visible === false ? "eye" : "eyeOff"} size={18} /></button><button className="adm-icon-btn danger" onClick={() => setToDelete(activity)} aria-label={`حذف نشاط ${activity.title}`} title="حذف"><AdminIcon name="trash" size={18} /></button></div></li>; })}</ul>}
    {toDelete && <ConfirmDialog title="حذف النشاط؟" message={`سيتم حذف «${toDelete.title}» نهائيًا من البيانات المحلية.`} confirmLabel="حذف النشاط" onConfirm={() => { deleteActivity(toDelete.id); setToDelete(null); }} onCancel={() => setToDelete(null)} />}
  </>;
}
