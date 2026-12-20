import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import AdminIcon from "../../components/admin/AdminIcon";

const AGES = [["4-6", "٤–٦ سنوات"], ["7-10", "٧–١٠ سنوات"], ["4-10", "٤–١٠ سنوات"]];
const CATEGORIES = ["تواصل", "مشاعر", "تهدئة"];
const ICONS = [["message", "رسالة"], ["smile", "مشاعر"], ["activity", "تهدئة"], ["users", "تواصل اجتماعي"], ["star", "إنجاز"], ["book", "تعلم"], ["home", "المنزل"]];
export default function ActivityForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { activities, saveActivity } = useAdmin();
  const existing = activities.find((activity) => activity.id === Number(id));
  const [form, setForm] = useState(() => existing ? { title: existing.title, ages: (existing.ages || [4, 10]).join("-"), category: existing.category || "تواصل", icon: existing.icon || "book", description: existing.description || "", visible: existing.visible !== false, image: existing.image || "" } : { title: "", ages: "4-6", category: "تواصل", icon: "book", description: "", visible: true, image: "" });
  const [errors, setErrors] = useState({});
  if (id && !existing) return <div className="adm-card"><p className="adm-hint">النشاط غير موجود.</p><button className="adm-btn soft" onClick={() => navigate("/admin/content")}>العودة للأنشطة</button></div>;
  const set = (key) => (event) => { setForm((current) => ({ ...current, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value })); setErrors((current) => ({ ...current, [key]: "" })); };
  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setErrors((old) => ({ ...old, image: "اختاري ملف صورة صالحًا." })); return; }
    if (file.size > 2 * 1024 * 1024) { setErrors((old) => ({ ...old, image: "حجم الصورة يجب ألا يتجاوز ٢ ميجابايت." })); return; }
    const reader = new FileReader();
    reader.onload = () => { setForm((current) => ({ ...current, image: String(reader.result || "") })); setErrors((old) => ({ ...old, image: "" })); };
    reader.readAsDataURL(file);
  };
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const title = form.title.trim();
    if (!title) nextErrors.title = "اكتبي اسم النشاط.";
    else if (title.length > 60) nextErrors.title = "اسم النشاط يجب ألا يتجاوز ٦٠ حرفًا.";
    if (!CATEGORIES.includes(form.category)) nextErrors.category = "اختاري تصنيفًا صحيحًا.";
    if (form.description.trim().length > 500) nextErrors.description = "الوصف يجب ألا يتجاوز ٥٠٠ حرف.";
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }
    const result = saveActivity({ id: existing?.id, title, ages: form.ages.split("-").map(Number), category: form.category, icon: form.icon, image: form.image, description: form.description.trim(), visible: form.visible, color: existing?.color || "#E4E8F3" });
    if (!result.ok) { setErrors({ title: result.error }); return; }
    navigate("/admin/content");
  };
  return <>
    <div className="adm-page-heading"><div><p className="adm-eyebrow">إدارة المواد التعليمية</p><h1 className="adm-title">{existing ? "تعديل النشاط" : "إضافة نشاط جديد"}</h1><p className="adm-subtitle">املئي البيانات الأساسية ثم احفظي التغييرات.</p></div><button className="adm-btn soft adm-heading-button" onClick={() => navigate("/admin/content")}><AdminIcon name="back" size={17} /> رجوع</button></div>
    <form className="adm-card adm-activity-form" onSubmit={submit} noValidate>
      <label>اسم النشاط <input value={form.title} onChange={set("title")} aria-invalid={!!errors.title} aria-describedby="activity-title-error" maxLength={60} placeholder="مثال: تعلم الصلاة" />{errors.title && <small className="adm-field-error" id="activity-title-error" role="alert">{errors.title}</small>}</label>
      <label>الفئة العمرية <select value={form.ages} onChange={set("ages")}>{AGES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>تصنيف النشاط <select value={form.category} onChange={set("category")} aria-invalid={!!errors.category}>{CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}</select>{errors.category && <small className="adm-field-error" role="alert">{errors.category}</small>}</label>
      <label>أيقونة النشاط <select value={form.icon} onChange={set("icon")}>{ICONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>صورة النشاط <input type="file" accept="image/*" onChange={handleImage} aria-describedby="activity-image-error" />{errors.image && <small className="adm-field-error" id="activity-image-error" role="alert">{errors.image}</small>}{form.image && <span className="adm-activity-image-preview"><img src={form.image} alt="معاينة صورة النشاط" /><button type="button" className="adm-btn soft" onClick={() => setForm((current) => ({ ...current, image: "" }))}>إزالة الصورة</button></span>}<small className="adm-field-help">صورة حتى ٢ ميجابايت. تُحفظ محليًا في هذا المتصفح.</small></label>
      <label>وصف مختصر <textarea rows={4} value={form.description} onChange={set("description")} aria-invalid={!!errors.description} aria-describedby="activity-description-error" maxLength={500} placeholder="اكتبي هدف النشاط ومحتواه باختصار..." />{errors.description && <small className="adm-field-error" id="activity-description-error" role="alert">{errors.description}</small>}</label>
      <label className="adm-setting-toggle"><span><strong>إظهار النشاط للأطفال</strong><small>عند إيقاف الخيار سيظل النشاط محفوظًا لكنه لن يظهر في واجهة الطفل.</small></span><input type="checkbox" checked={form.visible} onChange={set("visible")} /></label>
      <div className="adm-form-actions"><button className="adm-btn primary" type="submit"><AdminIcon name="save" size={18} /> حفظ النشاط</button><button className="adm-btn soft" type="button" onClick={() => navigate("/admin/content")}>إلغاء</button></div>
    </form>
  </>;
}
