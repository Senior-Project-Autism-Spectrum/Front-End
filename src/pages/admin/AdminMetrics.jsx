import { useMemo, useState } from "react";
import { METRICS } from "../../data/adminData";
import { toAr } from "../../utils/format";
import { EmptyState } from "../../components/admin/ui";

const LABELS = { week: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"], month: ["الأسبوع ١", "الأسبوع ٢", "الأسبوع ٣", "الأسبوع ٤"] };
export default function AdminMetrics() {
  const [range, setRange] = useState("week");
  const values = METRICS[range] || [];
  const max = Math.max(1, ...values);
  const scaleMax = Math.ceil((max * 1.18) / 10) * 10 || 10;
  const peakIndex = values.indexOf(max);
  const ticks = useMemo(() => [100, 75, 50, 25, 0].map((percent) => ({ percent, value: Math.round((scaleMax * percent) / 100) })), [scaleMax]);
  return <>
    <div className="adm-page-heading"><div><p className="adm-eyebrow">مؤشرات استخدام المنصة</p><h1 className="adm-title">معدلات العمل</h1><p className="adm-subtitle">متابعة الأنشطة المكتملة ومؤشرات التفاعل.</p></div></div>
    <div className="adm-seg" role="tablist" aria-label="الفترة الزمنية"><button role="tab" aria-selected={range === "week"} className={range === "week" ? "on" : ""} onClick={() => setRange("week")}>الأسبوع</button><button role="tab" aria-selected={range === "month"} className={range === "month" ? "on" : ""} onClick={() => setRange("month")}>الشهر</button></div>
    <section className="adm-card adm-chart-card"><div className="adm-card-heading"><div><h2 className="adm-h2">معدلات الإنجاز {range === "week" ? "الأسبوعية" : "الشهرية"}</h2><p>البيانات المعروضة تجريبية لحين ربط مصدر البيانات.</p></div></div>
      {values.length === 0 ? <EmptyState title="لا توجد بيانات للرسم البياني" /> : <div className="adm-chart-shell"><div className="adm-y-axis" aria-hidden="true">{ticks.map((tick) => <span key={tick.percent}>{toAr(tick.value)}</span>)}</div><div className="adm-chart-plot"><div className="adm-grid-lines" aria-hidden="true">{ticks.map((tick) => <i key={tick.percent} style={{ bottom: `${tick.percent}%` }} />)}</div><div className="adm-bars">{values.map((value, index) => <div className="adm-bar-column" key={`${range}-${index}`}><div className="adm-bar-area"><span className={`adm-bar-value${index === peakIndex ? " peak" : ""}`} style={{ bottom: `${(value / scaleMax) * 100}%` }}>{toAr(value)}</span><button type="button" className={`adm-bar${index === peakIndex ? " peak" : ""}`} style={{ height: `${Math.max(3, (value / scaleMax) * 100)}%` }} title={`${LABELS[range][index]}: ${toAr(value)} نشاط`} aria-label={`${LABELS[range][index]}: ${toAr(value)} نشاط مكتمل`} /></div><span className="adm-bar-label">{LABELS[range][index]}</span></div>)}</div></div></div>}
    </section>
    <section className="adm-card"><div className="adm-card-heading"><h2 className="adm-h2">الأنشطة الأكثر استخدامًا</h2></div>{METRICS.top.map((item) => <div key={item.name} className="adm-meter"><div className="adm-meter-label"><span>{item.name}</span><strong>{toAr(item.percent)}٪</strong></div><div className="adm-track" role="progressbar" aria-label={item.name} aria-valuenow={item.percent} aria-valuemin={0} aria-valuemax={100}><div className="adm-fill" style={{ width: `${item.percent}%` }} /></div></div>)}</section>
  </>;
}
