import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { WUDU_QUIZ, PRAISE, ar, starsFor } from "../../../data/wudu";
import { useProgress } from "../../../context/ProgressContext";
import WdHeader from "../../../components/child/WdHeader";
import Icon from "../../../components/child/Icon";
import "../../../styles/wudu.css";

const IMG = "/images/wudu/";

// التحدّي: بعد كل إجابة تظهر لوحة تقول "أحسنت!" (أو تشجيع لو غلط) مع النجوم اللي اتكسبت
export default function WuduQuiz() {
  const navigate = useNavigate();
  const { earn, saveQuiz } = useProgress();
  const [q, setQ] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [earned, setEarned] = useState(0);
  const [gain, setGain] = useState(0);

  const total = WUDU_QUIZ.length;
  const item = WUDU_QUIZ[q];
  const answered = picked !== null;
  const ok = answered && picked === item.answer;
  const mascot = !answered ? "mascot-think.png" : ok ? "mascot-joy.png" : "mascot-wow.png";

  const choose = (k) => {
    if (answered) return;
    setPicked(k);
    let g = earn("answer", { silent: true }).points;
    if (k === item.answer) { g += earn("correct", { silent: true }).points; setScore((s) => s + 1); }
    setGain(g); setEarned((e) => e + g);
  };

  const nextQ = () => {
    if (q === total - 1) {
      saveQuiz(starsFor(score, total));
      earn("quizDone", { silent: true });
      navigate("/worship/wudu/result", { replace: true, state: { score, total, earned } });
    } else { setQ(q + 1); setPicked(null); }
  };

  const cls = (k) => !answered ? "wd-opt" : k === item.answer ? "wd-opt ok" : k === picked ? "wd-opt bad" : "wd-opt";

  return (
    <div className="wd">
      <WdHeader title="تحدّي: الوضوء" subtitle={`السؤال ${ar(q + 1)} من ${ar(total)}`} />
      <div className="wd-segs" aria-hidden>
        {WUDU_QUIZ.map((_, k) => <span key={k} className="wd-seg"><i style={{ width: k < q || (k === q && answered) ? "100%" : "0%" }} /></span>)}
      </div>

      <main className="wd-main quiz">
        <div className="wd-mascot">
          <div className="wd-bubble">{item.q}</div>
          <img className="wd-mimg" src={IMG + mascot} alt="" />
        </div>
        <div className="wd-list">
          {item.options.map((o, k) => (
            <button key={o} className={cls(k)} onClick={() => choose(k)} disabled={answered}>
              <span>{o}</span>
              {answered && k === item.answer && <b aria-label="صح"><Icon name="check" size={28} /></b>}
              {picked === k && k !== item.answer && <b aria-label="خطأ"><Icon name="x" size={28} /></b>}
            </button>
          ))}
        </div>
      </main>

      {answered && (
        <footer className={`wd-fb ${ok ? "ok" : "bad"}`} role="status">
          <img src={IMG + (ok ? "praise.jpg" : "mascot-wow.png")} alt="" />
          <div className="wd-fb-t">
            <strong>{ok ? PRAISE[q % PRAISE.length] : "لا بأس، حاول في المرّة الجاية!"}</strong>
            <span>{ok ? "إجابة صحيحة" : `الإجابة الصحيحة: ${item.options[item.answer]}`}</span>
            <em><Icon name="star" fill size={18} /> <bdi dir="ltr">+{ar(gain)}</bdi> نقطة</em>
          </div>
          <button className="wd-btn" onClick={nextQ}>{q === total - 1 ? "النتيجة" : "التالي"} <Icon name="left" /></button>
        </footer>
      )}
    </div>
  );
}
