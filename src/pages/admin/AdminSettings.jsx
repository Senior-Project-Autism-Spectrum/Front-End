import { useEffect, useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import AdminIcon from "../../components/admin/AdminIcon";

export default function AdminSettings() {
  const { settings, saveSettings } = useAdmin();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState({});
  useEffect(() => { setForm(settings); }, [settings]);
  const update = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [key]: value }));
    setSaved(false);
    setErrors((current) => ({ ...current, [key]: "" }));
  };
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.organizationName.trim()) nextErrors.organizationName = "اكتبي اسم المركز.";
    if (!form.adminName.trim()) nextErrors.adminName = "اكتبي اسم الأدمن الظاهر.";
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }
    saveSettings({ ...form, organizationName: form.organizationName.trim(), adminName: form.adminName.trim() });
    setSaved(true);
  };
  return <>
    <div className="adm-page-heading"><div><p className="adm-eyebrow">تخصيص لوحة الإدارة</p><h1 className="adm-title">الإعدادات</h1><p className="adm-subtitle">التغييرات هنا محفوظة محليًا على هذا المتصفح.</p></div>{saved && <span className="adm-saved-state"><AdminIcon name="check" size={17} /> تم الحفظ</span>}</div>
    <form className="adm-card adm-settings-form" onSubmit={submit} noValidate>
      <div className="adm-settings-section"><span className="adm-settings-icon"><AdminIcon name="settings" size={21} /></span><div><h2>بيانات لوحة الإدارة</h2><p>تظهر هذه البيانات في القائمة الجانبية وبعض أجزاء اللوحة.</p></div></div>
      <label>اسم المركز<input value={form.organizationName} onChange={update("organizationName")} aria-invalid={!!errors.organizationName} aria-describedby="organizationName-error" maxLength={80} />{errors.organizationName && <small className="adm-field-error" id="organizationName-error">{errors.organizationName}</small>}</label>
      <label>اسم الأدمن<input value={form.adminName} onChange={update("adminName")} aria-invalid={!!errors.adminName} aria-describedby="adminName-error" maxLength={60} />{errors.adminName && <small className="adm-field-error" id="adminName-error">{errors.adminName}</small>}</label>
      <label>الدور الظاهر<input value={form.adminRole} onChange={update("adminRole")} maxLength={60} /></label>
      <div className="adm-settings-divider" />
      <div className="adm-settings-section"><span className="adm-settings-icon green"><AdminIcon name="activity" size={21} /></span><div><h2>تفضيلات الواجهة</h2><p>تفضيلات تجريبية محفوظة محليًا.</p></div></div>
      <label className="adm-setting-toggle"><span><strong>إشعارات داخل اللوحة</strong><small>إظهار تنبيهات نجاح الإجراءات.</small></span><input type="checkbox" checked={!!form.notifications} onChange={update("notifications")} /></label>
      <label className="adm-setting-toggle"><span><strong>ملخص أسبوعي</strong><small>تفضيل لملخصات الأداء الأسبوعية.</small></span><input type="checkbox" checked={!!form.weeklySummary} onChange={update("weeklySummary")} /></label>
      <label className="adm-setting-toggle"><span><strong>عرض مضغوط للقوائم</strong><small>تقليل المسافات بين عناصر الجداول والقوائم.</small></span><input type="checkbox" checked={!!form.compactTables} onChange={update("compactTables")} /></label>
      <div className="adm-settings-actions"><button className="adm-btn primary" type="submit"><AdminIcon name="save" size={18} /> حفظ الإعدادات</button>{saved && <span role="status" className="adm-save-feedback">تم حفظ الإعدادات بنجاح.</span>}</div>
    </form>
  </>;
}
