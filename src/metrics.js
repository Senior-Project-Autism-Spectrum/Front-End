import { toAr } from "./format";
const DAYS = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// يحسب الرسم والأنشطة الأكثر استخدامًا من سجل الإكمال. الأنشطة المحذوفة بتتشال تلقائي.
export function computeMetrics(completions, activities, range) {
  const alive = new Map(activities.map((a) => [a.id, a]));
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const span = range === "week" ? 7 : 28;
  const keys = [];
  for (let k = span - 1; k >= 0; k--) { const d = new Date(today); d.setDate(d.getDate() - k); keys.push({ key: key(d), dow: d.getDay() }); }
  const inRange = new Set(keys.map((k) => k.key));
  const byDay = new Map(); const byAct = new Map();
  for (const c of completions) {
    if (!alive.has(c.activityId) || !inRange.has(c.date)) continue;
    byDay.set(c.date, (byDay.get(c.date) || 0) + c.n);
    byAct.set(c.activityId, (byAct.get(c.activityId) || 0) + c.n);
  }
  const values = range === "week"
    ? keys.map((k) => byDay.get(k.key) || 0)
    : [0, 1, 2, 3].map((w) => keys.slice(w * 7, w * 7 + 7).reduce((s, k) => s + (byDay.get(k.key) || 0), 0));
  const labels = range === "week" ? keys.map((k) => DAYS[k.dow]) : [0, 1, 2, 3].map((w) => `أسبوع ${toAr(w + 1)}`);
  const total = values.reduce((a, b) => a + b, 0);
  const top = [...byAct].map(([id, n]) => ({ activity: alive.get(id), n, percent: total ? Math.round((n / total) * 100) : 0 }))
    .sort((a, b) => b.n - a.n).slice(0, 5);
  return { values, labels, total, top };
}
