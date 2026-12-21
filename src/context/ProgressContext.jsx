import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { RULES, SECTIONS } from "../data/journey";
import { ar } from "../data/wudu";
import Icon from "../components/child/Icon";
import "../styles/wudu.css";

// تقدّم الطفل: النقاط (points) والنجوم لكل قسم (sections). بيتحفظ في المتصفح (localStorage).
// لما الباك يجهز: بدّلي load/commit بنداءات API من غير ما تغيّري الشاشات.
const KEY = "tawasol_child_progress_v2";
const EMPTY = { points: 0, sections: {}, done: {}, quizBest: 0, days: [], log: [] };
const load = () => { try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return EMPTY; } };
const goalOf = Object.fromEntries(SECTIONS.map((s) => [s.key, s.goal]));

const Ctx = createContext(null);
export const useProgress = () => useContext(Ctx);

export function ProgressProvider({ children }) {
  const [p, setP] = useState(load);
  const ref = useRef(p);
  const [toast, setToast] = useState(null);
  const timer = useRef();
  const commit = useCallback((next) => { ref.current = next; setP(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ } }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  // earn: يطبّق قاعدة من RULES. يرجّع { points, stars } اللي اتكسبوا فعلًا
  const earn = useCallback((key, { silent = false } = {}) => {
    const rule = RULES[key];
    const cur = ref.current;
    if (!rule) return { points: 0, stars: 0 };
    const first = !cur.done[key];
    const points = rule.once && !first ? 0 : rule.points || 0;
    const sections = { ...cur.sections };
    let stars = 0;
    if (first) for (const s of rule.stars || []) if ((sections[s] || 0) < goalOf[s]) { sections[s] = (sections[s] || 0) + 1; stars++; }
    if (!points && !stars) return { points: 0, stars: 0 };
    const today = new Date().toISOString().slice(0, 10);
    commit({ ...cur, points: cur.points + points, sections, done: { ...cur.done, [key]: true },
      days: cur.days.includes(today) ? cur.days : [...cur.days, today],
      log: [{ label: rule.label, points, stars, at: Date.now() }, ...cur.log].slice(0, 30) });
    if (!silent) {
      setToast({ id: Date.now(), points, stars, label: rule.label });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(null), 2200);
    }
    return { points, stars };
  }, [commit]);

  const saveQuiz = useCallback((stars) => { const cur = ref.current; commit({ ...cur, quizBest: Math.max(cur.quizBest, stars) }); }, [commit]);
  const reset = useCallback(() => commit(EMPTY), [commit]);

  const earned = SECTIONS.reduce((s, x) => s + Math.min(x.goal, p.sections[x.key] || 0), 0);

  return (
    <Ctx.Provider value={{ ...p, earned, earn, saveQuiz, reset }}>
      {children}
      {toast && (
        <div key={toast.id} className="wd-toast" role="status">
          <Icon name="star" fill size={22} />
          <span>{toast.stars > 0 ? "نجمة جديدة! " : ""}<b dir="ltr">+{ar(toast.points)}</b> نقطة</span>
        </div>
      )}
    </Ctx.Provider>
  );
}
