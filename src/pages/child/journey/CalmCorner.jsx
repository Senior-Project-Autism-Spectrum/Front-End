import { useEffect, useRef, useState } from "react";
import JrHeader from "../../../components/child/JrHeader";
import Icon from "../../../components/child/Icon";
import { useProgress } from "../../../context/ProgressContext";
import { useCalmSound, SOUNDS } from "../../../hooks/useCalmSound";
import { ar } from "../../../data/wudu";
import "../../../styles/journey.css";

const T = 4000;            // ٤ ثواني شهيق و٤ ثواني زفير
const BREATHS = 5;         // عدد الأنفاس في الجلسة
const MODES = [
  { key: "breath", title: "تنفّس", sub: "اهدأ وارتح", icon: "lotus", tone: "#9bbcec" },
  { key: "sound", title: "أصوات هادئة", sub: "استمع واسترخِ", icon: "music", tone: "#8fd0a8" },
  { key: "count", title: "عدّ معي", sub: "عدّ ببطء", icon: "hash", tone: "#f4b08a" },
];

// ركن الهدوء: تنفّس بدايرة بتكبر وتصغر، أصوات هادئة، وعدّ من ١ لـ ٥. مفيش حاجة بتشتغل لوحدها.
export default function CalmCorner() {
  const { earn } = useProgress();
  const [mode, setMode] = useState("breath");
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState("idle");        // idle | inhale | exhale
  const [breaths, setBreaths] = useState(0);
  const [count, setCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [soundOn, setSoundOn] = useState(false);     // مقفول في الأول
  const [kind, setKind] = useState("waves");

  const disc = useRef(null);
  const elapsed = useRef(0);
  const breathRef = useRef(0);
  const phaseRef = useRef("idle");

  useCalmSound(soundOn, kind);

  const setScale = (s) => disc.current?.style.setProperty("--s", String(s));

  // محرّك التنفّس: بيحسب الوقت بنفسه عشان الإيقاف والاستكمال يبقوا دقيقين
  useEffect(() => {
    if (!running || mode !== "breath") return;
    let raf; let last = performance.now();
    const tick = (now) => {
      elapsed.current += now - last; last = now;
      if (elapsed.current >= 2 * T) {
        elapsed.current -= 2 * T;
        breathRef.current += 1; setBreaths(breathRef.current);
        if (breathRef.current >= BREATHS) {
          setRunning(false); setFinished(true); setScale(1); phaseRef.current = "idle"; setPhase("idle");
          earn("calmBreath");
          return;
        }
      }
      const t = elapsed.current;
      const p = t < T ? "inhale" : "exhale";
      if (p !== phaseRef.current) { phaseRef.current = p; setPhase(p); }
      const k = t < T ? t / T : 1 - (t - T) / T;
      setScale((1 + 0.2 * (0.5 - 0.5 * Math.cos(Math.PI * k))).toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, mode, earn]);

  // العدّ من ١ لـ ٥ ببطء (كل ٢٫٥ ثانية)
  useEffect(() => {
    if (!running || mode !== "count") return;
    if (count === 0) { setCount(1); return; }
    const t = setTimeout(() => {
      if (count >= 5) { setRunning(false); setFinished(true); earn("calmCount"); } else setCount(count + 1);
    }, 2500);
    return () => clearTimeout(t);
  }, [running, mode, count, earn]);

  const reset = () => {
    setRunning(false); setFinished(false); setBreaths(0); setCount(0);
    elapsed.current = 0; breathRef.current = 0; phaseRef.current = "idle"; setPhase("idle"); setScale(1);
  };
  const chooseMode = (m) => { reset(); setMode(m); };
  const toggle = () => {
    if (mode === "sound") { setSoundOn((v) => !v); return; }
    if (running) { setRunning(false); return; }
    if (finished) reset();
    setRunning(true);
  };

  const active = mode === "sound" ? soundOn : running;
  const dots = mode === "breath" ? breaths : mode === "count" ? count : 0;
  const text = finished ? { t: "أحسنت!", s: "أنت هادئ الآن" }
    : mode === "sound" ? { t: "استمع", s: soundOn ? `صوت ${SOUNDS.find((x) => x.key === kind).label}` : "... اضغط ابدأ ..." }
    : mode === "count" ? { t: count ? ar(count) : "١", s: count ? "عدّ معي ببطء ..." : "... عدّ معي ..." }
    : phase === "exhale" ? { t: "زفير", s: "ويُخرج الهواء بهدوء ..." } : { t: "شهيق", s: "... تنفّس معي ..." };
  const info = mode === "sound" ? "اختر صوتًا هادئًا واسترخِ" : mode === "count" ? "عدّ ببطء من ١ إلى ٥" : "خذ نفسًا عميقًا من أنفك";

  return (
    <div className="jr jr-calm">
      <JrHeader title="ركن الهدوء" subtitle="مكان هادئ للتنفّس والاسترخاء" />
      <main className="jr-cm">
        <section className="jr-stage">
          <div className="jr-wrap">
            <div className={`jr-disc${mode === "sound" && soundOn ? " pulse" : ""}${mode === "count" && running ? " tick" : ""}`} ref={disc} aria-hidden="true" />
            <div className="jr-ctext" key={mode === "count" ? count : "x"} aria-live="polite">
              <strong>{text.t}</strong><span>{text.s}</span>
            </div>
            <img className="jr-cat-img" src="/images/journey/cat-calm.png" alt="" />
            {finished && <p className="jr-cbubble" role="status">أحسنت! أنت هادئ الآن</p>}
          </div>

          {mode !== "sound" && (
            <div className="jr-dots" role="img" aria-label={`${ar(dots)} من ${ar(5)}`}>
              {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= dots ? "on" : ""} />)}
            </div>
          )}

          <div className="jr-info">
            <strong>{info}</strong>
            {mode === "breath" && <div className="jr-chips"><span className="in"><Icon name="wind" size={18} /> شهيق ٤ ثوانٍ</span><span className="out"><Icon name="wind" size={18} /> زفير ٤ ثوانٍ</span></div>}
            {mode === "count" && <div className="jr-chips"><span className="in">١</span><span className="in">٢</span><span className="in">٣</span><span className="in">٤</span><span className="in">٥</span></div>}
            {mode === "sound" && <div className="jr-chips">{SOUNDS.map((s) => <button key={s.key} className={kind === s.key ? "pick on" : "pick"} aria-pressed={kind === s.key} onClick={() => setKind(s.key)}>{s.label}</button>)}</div>}
          </div>

          <div className="jr-actions">
            <button className={`jr-start${active ? " stop" : ""}`} onClick={toggle}>
              {active ? <>توقّف <Icon name="pause" size={22} fill /></> : <>ابدأ <Icon name="play" size={22} fill /></>}
            </button>
            {mode !== "sound" && <button className="jr-reset" onClick={reset} aria-label="إعادة من الأول"><Icon name="rotate" size={22} /></button>}
          </div>
        </section>

        <nav className="jr-modes" aria-label="اختر النشاط">
          {MODES.map((m) => (
            <button key={m.key} className={mode === m.key ? "jr-mode on" : "jr-mode"} style={{ "--t": m.tone }} aria-pressed={mode === m.key} onClick={() => chooseMode(m.key)}>
              <span className="jr-mode-i"><Icon name={m.icon} size={26} /></span>
              <span className="jr-mode-t"><strong>{m.title}</strong><small>{m.sub}</small></span>
            </button>
          ))}
        </nav>

        <div className="jr-sound">
          <span className="jr-sound-i"><Icon name={soundOn ? "volume" : "volumeoff"} size={22} /></span>
          <span className="jr-sound-t"><strong>{soundOn ? "الصوت مفتوح" : "الصوت مقفول"}</strong><small>{soundOn ? "صوت هادئ منخفض، يمكنك إيقافه" : "يمكنك تشغيله في أي وقت"}</small></span>
          <button role="switch" aria-checked={soundOn} aria-label="الصوت الهادئ" className={soundOn ? "jr-switch on" : "jr-switch"} onClick={() => setSoundOn((v) => !v)}><i /></button>
        </div>
      </main>
    </div>
  );
}
