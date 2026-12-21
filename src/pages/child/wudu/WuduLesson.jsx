import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { WUDU_SLIDES, ar } from "../../../data/wudu";
import { useProgress } from "../../../context/ProgressContext";
import WdHeader from "../../../components/child/WdHeader";
import Icon from "../../../components/child/Icon";
import "../../../styles/wudu.css";

const total = WUDU_SLIDES.length;
const textOf = (s) => [s.title, s.body, s.dua].filter(Boolean).join(". ");

// درس الوضوء بنظام الستوري: شريط تقدم، تنقل تلقائي (قابل للإيقاف)، ضغط على الصورة، وأسهم الكيبورد على اللاب
export default function WuduLesson() {
  const navigate = useNavigate();
  const { earn } = useProgress();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [pct, setPct] = useState(0);
  const [saying, setSaying] = useState(false);
  const speechDone = useRef(true);

  const slide = WUDU_SLIDES[i];
  const last = i === total - 1;
  const duration = Math.max(7000, textOf(slide).length * 110);

  const stop = () => window.speechSynthesis?.cancel();
  const speak = useCallback((s) => {
    stop();
    if (!window.speechSynthesis) { speechDone.current = true; return; }
    const u = new SpeechSynthesisUtterance(textOf(s));
    u.lang = "ar-SA";
    speechDone.current = false;
    setSaying(true);
    u.onend = u.onerror = () => { speechDone.current = true; setSaying(false); };
    window.speechSynthesis.speak(u);
  }, []);

  // نجمة لفتح الدرس، ونجمتين لإنهائه (مرة واحدة لكل واحدة)
  useEffect(() => { earn("openLesson"); }, [earn]);
  useEffect(() => { if (last) earn("finishLesson"); }, [last, earn]);

  useEffect(() => {
    setPct(0);
    if (!paused) speak(slide);
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  useEffect(() => {
    if (!auto || paused) return;
    const t = setInterval(() => setPct((p) => Math.min(100, p + (100 / duration) * 100)), 100);
    return () => clearInterval(t);
  }, [auto, paused, slide, duration]);

  useEffect(() => {
    if (pct >= 100 && speechDone.current && auto && !paused && !last) setI((x) => x + 1);
  }, [pct, auto, paused, last, saying]);

  const go = (d) => setI((x) => Math.min(total - 1, Math.max(0, x + d)));
  const next = () => (last ? navigate("/worship/wudu/quiz") : go(1));
  const togglePause = () => { if (paused) { setPaused(false); speak(slide); } else { setPaused(true); stop(); } };
  const tap = (e) => { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX - r.left < r.width / 2) next(); else go(-1); };

  // كيبورد (للاب): ← التالي ، → السابق (اتجاه عربي)
  useEffect(() => {
    const onKey = (e) => { if (e.key === "ArrowLeft") next(); else if (e.key === "ArrowRight") go(-1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="wd">
      <WdHeader title="الوضوء" showStars={false}
        subtitle={slide.kind === "step" ? `الخطوة ${ar(slide.n)} من ${ar(11)}` : "خطوةً خطوة"}
        onClose={() => { stop(); navigate("/worship"); }}
        side={<button role="switch" aria-checked={auto} className={auto ? "wd-sw on" : "wd-sw"} onClick={() => setAuto(!auto)}>تلقائي<i /></button>} />

      <div className="wd-segs" aria-hidden>
        {WUDU_SLIDES.map((_, k) => (
          <span key={k} className="wd-seg"><i style={{ width: k < i ? "100%" : k === i ? `${auto ? pct : 100}%` : "0%" }} /></span>
        ))}
      </div>

      <main className="wd-main lesson">
        <div className="wd-hero" onClick={tap}>
          <img key={slide.image} src={slide.image} alt={slide.title} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
          {slide.kind === "step" && <span className="wd-num">{ar(slide.n)}</span>}
          {slide.times && <span className="wd-times">{slide.times}</span>}
        </div>

        <section className="wd-card">
          <div className="wd-card-top">
            <button className="wd-round" onClick={togglePause} aria-label={paused ? "تشغيل" : "إيقاف مؤقت"}><Icon name={paused ? "play" : "pause"} size={20} fill /></button>
            <h2>{slide.title}</h2>
            <img className="wd-av" src="/images/wudu/step-9.jpg" alt="" />
          </div>
          <p className="wd-body">{slide.body}</p>
          {slide.dua && (
            <div className="wd-dua">
              <p>{slide.dua}</p>
              <button className="wd-btn small" onClick={() => speak({ dua: slide.dua })}>{saying ? "أنس يقولها..." : "ردِّد معي"} <Icon name="repeat" size={20} /></button>
            </div>
          )}
          {slide.tip && <div className="wd-tip"><Icon name="bulb" /> <span>{slide.tip}</span></div>}
          {slide.source && <p className="wd-src"><Icon name="book" size={16} /> {slide.source}</p>}
        </section>
      </main>

      <footer className="wd-foot">
        <button className="wd-circle" onClick={() => go(-1)} disabled={i === 0} aria-label="السابق"><Icon name="right" size={28} /></button>
        <button className="wd-btn" onClick={next}>{last ? <>ابدأ التحدّي <Icon name="target" /></> : <><Icon name="left" /> التالي</>}</button>
      </footer>
    </div>
  );
}
