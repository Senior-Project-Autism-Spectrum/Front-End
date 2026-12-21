import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JrHeader from "../../../components/child/JrHeader";
import Icon from "../../../components/child/Icon";
import { useProgress } from "../../../context/ProgressContext";
import { SECTIONS, TOTAL_GOAL, catMessage, headline } from "../../../data/journey";
import { ar } from "../../../data/wudu";
import "../../../styles/journey.css";

// مواقع الدواير على الطريق (نسب مئوية من الحاوية). الموبايل: طريق متعرّج في صفين. اللاب: طريق موجي عرضي.
const PHONE = { vb: [100, 62], path: "M -6 10 H 84 C 102 10, 102 31, 84 31 H 18 C -2 31, -2 52, 16 52 H 106",
  pos: [[12, 10], [37, 10], [61, 10], [85, 10], [13, 52], [38, 52], [62, 52], [87, 52]] };
const LAP_X = [90, 78.6, 67.2, 55.8, 44.4, 33, 21.6, 10.2];
const LAP_Y = [17, 25, 24.2, 16.5, 9, 11.4, 18.1, 22.6];
const LAP = { vb: [100, 34], pos: LAP_X.map((x, i) => [x, LAP_Y[i]]) };
// منحنى ناعم يمرّ بالنقط (Catmull-Rom → Bezier)
function smooth(pts) {
  const p = [[104, pts[0][1] - 4], ...pts, [-4, pts[pts.length - 1][1] + 2]];
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C ${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6}, ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6}, ${c[0]} ${c[1]}`;
  }
  return d;
}
LAP.path = smooth(LAP.pos);

function Road({ cfg, className, nodes, onOpen, extras }) {
  return (
    <div className={className} style={{ aspectRatio: `${cfg.vb[0]} / ${cfg.vb[1]}` }}>
      <svg viewBox={`0 0 ${cfg.vb[0]} ${cfg.vb[1]}`} aria-hidden="true">
        <path d={cfg.path} className="jr-road-bg" /><path d={cfg.path} className="jr-road-dash" />
      </svg>
      {extras}
      {nodes.map((n, i) => (
        <button key={n.s.key} className={`jr-node ${n.state}`} style={{ left: `${cfg.pos[i][0]}%`, top: `${(cfg.pos[i][1] / cfg.vb[1]) * 100}%`, "--c": n.s.color, "--p": n.pct }}
          onClick={() => onOpen(n.s)} aria-label={`${n.s.title}: ${n.state === "done" ? "تم" : n.state === "progress" ? "بدأتَ" : "لم تبدأ"}، ${ar(n.got)} من ${ar(n.s.goal)} نجوم`}>
          <span className="jr-ring"><span className="jr-core"><Icon name={n.s.icon} size={28} /></span></span>
          {n.state === "done" && <span className="jr-check"><Icon name="check" size={16} /></span>}
          <span className="jr-label">{n.s.title}</span>
        </button>
      ))}
    </div>
  );
}

// الإنجازات: كل الأرقام والحالات محسوبة من نجوم الطفل الفعلية (من ProgressContext)
export default function Achievements() {
  const { sections, earned } = useProgress();
  const navigate = useNavigate();
  const [all, setAll] = useState(false);
  const [msg, setMsg] = useState("");

  const nodes = SECTIONS.map((s) => {
    const got = Math.min(s.goal, sections[s.key] || 0);
    return { s, got, pct: Math.round((got / s.goal) * 100), state: got >= s.goal ? "done" : got > 0 ? "progress" : "idle" };
  });
  const pct = Math.round((earned / TOTAL_GOAL) * 100);
  const cat = catMessage(TOTAL_GOAL - earned, ar);
  const items = [...nodes.filter((n) => n.state === "done"), ...nodes.filter((n) => n.state !== "done")];
  const shown = all ? items : items.slice(0, 4);

  const open = (s) => {
    if (s.to) navigate(s.to);
    else { setMsg(`قسم "${s.title}" قريبًا`); setTimeout(() => setMsg(""), 2200); }
  };

  return (
    <div className="jr">
      <JrHeader title="إنجازاتي" subtitle="طريقي وتقدّمي" />
      <main className="jr-ach">
        <section className="jr-card jr-prog">
          <h2>{headline(earned, TOTAL_GOAL)}</h2>
          <p>أنجزتُ {ar(earned)} من {ar(TOTAL_GOAL)}</p>
          <div className="jr-bar" role="progressbar" aria-valuenow={earned} aria-valuemin={0} aria-valuemax={TOTAL_GOAL} aria-label="التقدّم">
            <div className="jr-bar-fill" style={{ width: `${pct}%` }}>{pct > 0 && <Icon name="star" fill size={22} className="jr-tip" />}</div>
          </div>
        </section>

        <section className="jr-roadbox" aria-label="طريق الإنجازات" style={{position:"relative",height:320,overflow:"hidden", zIndex:0}}>
          <Road cfg={PHONE} className="jr-road jr-road-p" nodes={nodes} onOpen={open} />
          <Road cfg={LAP} className="jr-road jr-road-l" nodes={nodes} onOpen={open}
            extras={<><span className="jr-flag"><Icon name="flag" size={24} /></span><span className="jr-goal"><Icon name="trophy" size={30} /></span></>} />
          {msg && <p className="jr-msg" role="status">{msg}</p>}
        </section>

        <section className="jr-list" aria-label="قايمة الإنجازات">
          {shown.map(({ s, state }) => (
            <button key={s.key} className={`jr-item ${state}`} style={{ "--c": s.color }} onClick={() => open(s)}>
              <span className="jr-item-i"><Icon name={s.icon} size={22} /></span>
              <span className="jr-item-t"><strong>{state === "done" ? s.done : s.todo}</strong><small>{s.sub}</small></span>
              <span className={state === "done" ? "jr-tag ok" : "jr-tag soon"}>{state === "done" ? <><Icon name="check" size={14} /> تم</> : "قريبًا"}</span>
            </button>
          ))}
          {items.length > 4 && <button className="jr-more" onClick={() => setAll(!all)}>{all ? "عرض أقل" : "عرض الكل"}</button>}
        </section>

        <section className="jr-card jr-cat">
          <div><h2>{cat.title}</h2><p><Icon name="star" fill size={14} /> {cat.sub}</p></div>
          <img src="/images/journey/cat-star.png" alt="" />
        </section>
      </main>
    </div>
  );
}
