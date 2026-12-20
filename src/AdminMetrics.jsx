import { useMemo, useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import { computeMetrics } from "../../utils/metrics";
import { toAr } from "../../utils/format";
import { EmptyState } from "../../components/admin/ui";

// المعدلات كلها محسوبة من سجل إكمال الأنشطة (تجريبي). حذف نشاط بيشيله من الأرقام.
export default function AdminMetrics() {
  const { completions, activities } = useAdmin();
  const [range, setRange] = useState("week");
  const m = useMemo(() => computeMetrics(completions, activities, range), [completions, activities, range]);
  const max = Math.max(1, ...m.values);

  return (
    <>
      <h1 className="admin-title">معدلات العمل</h1>
      <div className="admin-seg" role="tablist">
        {[["week", "الأسبوع"], ["month", "الشهر"]].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={range === k} className={range === k ? "on" : ""} onClick={() => setRange(k)}>{l}</button>
        ))}
      </div>

      <section className="admin-card">
        <h2 className="admin-h2">الأنشطة المكتملة {range === "week" ? "يوميًا" : "أسبوعيًا"}</h2>
        <p className="admin-meta">الإجمالي: {toAr(m.total)} نشاط</p>
        {m.total === 0 ? <EmptyState icon="chart" title="لا توجد بيانات بعد" /> : (
          <div className="admin-chart" role="img" aria-label="رسم الأنشطة المكتملة">
            {m.values.map((v, i) => (
              <div key={i} className="admin-col">
                <span className="admin-val">{toAr(v)}</span>
                <div className="admin-barwrap"><div className={v === Math.max(...m.values) ? "admin-bar peak" : "admin-bar"} style={{ height: `${(v / max) * 100}%` }} /></div>
                <span className="admin-lbl">{m.labels[i]}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="admin-card">
        <h2 className="admin-h2">الأكثر استخدامًا</h2>
        {m.top.length === 0 ? <EmptyState icon="chart" title="لا توجد أنشطة" /> : m.top.map((t) => (
          <div key={t.activity.id} className="admin-meter">
            <div className="admin-meter-head"><span>{t.activity.title}</span><strong>{toAr(t.n)} · {toAr(t.percent)}٪</strong></div>
            <div className="admin-track" role="progressbar" aria-label={t.activity.title} aria-valuenow={t.percent} aria-valuemin={0} aria-valuemax={100}><div className="admin-fill" style={{ width: `${t.percent}%` }} /></div>
          </div>
        ))}
      </section>
    </>
  );
}
