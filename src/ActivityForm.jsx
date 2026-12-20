import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { ACTIVITY_COLORS, ACTIVITY_ICONS, ACTIVITY_TYPES, AGE_GROUPS, SKILLS } from "../../data/adminOptions";
import AdminIcon from "../../components/admin/AdminIcon";

// شاشة واحدة للإضافة والتعديل (لو في id في الرابط يبقى تعديل). الاختيارات ثابتة من adminOptions.js
export default function ActivityForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { activities, saveActivity } = useAdmin();
  const existing = activities.find((a) => a.id === Number(id));

  const [f, setF] = useState(() => existing ?? { title: "", type: ACTIVITY_TYPES[0], skill: SKILLS[0], ages: "4-6", icon: ACTIVITY_ICONS[0], color: ACTIVITY_COLORS[0], description: "", visible: true });
  const [errors, setErrors] = useState({});
  if (id && !existing) return <p className="admin-hint">النشاط غير موجود</p>;

  const set = (k) => (e) => { setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })); };
  const pick = (k, v) => setF((x) => ({ ...x, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const title = f.title.trim();
    if (!title) return setErrors({ title: "اكتبي اسم النشاط" });
    if (title.length > 40) return setErrors({ title: "الاسم طويل (٤٠ حرف كحد أقصى)" });
    const res = saveActivity({ ...f, id: existing?.id, title, description: f.description.trim() });
    if (!res.ok) return setErrors({ title: res.error });
    navigate("/admin/content");
  };

  return (
    <>
      <div className="admin-row"><button className="admin-link" onClick={() => navigate(-1)}><AdminIcon name="back" size={18} /> رجوع</button></div>
      <h1 className="admin-title">{existing ? "تعديل النشاط" : "إضافة نشاط"}</h1>
      <div className="admin-preview" aria-hidden><span className="admin-thumb" style={{ background: f.color }}><AdminIcon name={f.icon} size={28} /></span><strong>{f.title.trim() || "اسم النشاط"}</strong></div>

      <form className="admin-form" onSubmit={submit} noValidate>
        <label>اسم النشاط
          <input value={f.title} onChange={set("title")} aria-invalid={!!errors.title} aria-describedby="e-title" maxLength={60} />
          {errors.title && <span id="e-title" className="admin-error" role="alert">{errors.title}</span>}
        </label>
        <div className="admin-two">
          <label>نوع النشاط<select value={f.type} onChange={set("type")}>{ACTIVITY_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label>المهارة<select value={f.skill} onChange={set("skill")}>{SKILLS.map((t) => <option key={t}>{t}</option>)}</select></label>
        </div>
        <fieldset className="admin-fieldset"><legend>الفئة العمرية</legend>
          <div className="admin-chips">{AGE_GROUPS.map((g) => <button type="button" key={g.value} className={f.ages === g.value ? "admin-chip on" : "admin-chip"} aria-pressed={f.ages === g.value} onClick={() => pick("ages", g.value)}>{g.label}</button>)}</div>
        </fieldset>
        <fieldset className="admin-fieldset"><legend>الأيقونة</legend>
          <div className="admin-picks">{ACTIVITY_ICONS.map((n) => <button type="button" key={n} className={f.icon === n ? "admin-pick on" : "admin-pick"} aria-pressed={f.icon === n} aria-label={n} onClick={() => pick("icon", n)}><AdminIcon name={n} size={22} /></button>)}</div>
        </fieldset>
        <fieldset className="admin-fieldset"><legend>اللون</legend>
          <div className="admin-picks">{ACTIVITY_COLORS.map((c) => <button type="button" key={c} className={f.color === c ? "admin-pick swatch on" : "admin-pick swatch"} style={{ background: c }} aria-pressed={f.color === c} aria-label={`لون ${c}`} onClick={() => pick("color", c)} />)}</div>
        </fieldset>
        <label>وصف مختصر (اختياري)<textarea rows={3} value={f.description} onChange={set("description")} /></label>
        <label className="admin-check"><input type="checkbox" checked={f.visible !== false} onChange={set("visible")} /> ظاهر للأطفال</label>
        <button className="admin-btn primary" type="submit">حفظ</button>
        <button className="admin-btn soft" type="button" onClick={() => navigate("/admin/content")}>إلغاء</button>
      </form>
    </>
  );
}
