import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { WUDU_STEPS, SORT_ORDER, ar } from "../../../data/wudu";
import { useProgress } from "../../../context/ProgressContext";
import WdHeader from "../../../components/child/WdHeader";
import Icon from "../../../components/child/Icon";
import "../../../styles/wudu.css";

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const stepOf = (n) => WUDU_STEPS.find((s) => s.n === n);

// لعبة الترتيب: كل خطوة صح = نجمة، وإنهاء اللعبة = نجمتين (مرة واحدة)
export default function WuduSort() {
  const navigate = useNavigate();
  const { earn } = useProgress();
  const [deck, setDeck] = useState(() => shuffle(SORT_ORDER));
  const [done, setDone] = useState([]);
  const [wrong, setWrong] = useState(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const finished = done.length === SORT_ORDER.length;

  const tap = (n) => {
    if (done.includes(n) || finished) return;
    if (n === SORT_ORDER[done.length]) {
      const nd = [...done, n]; setDone(nd);
      earn("sortStep");
      if (nd.length === SORT_ORDER.length) setTimeout(() => earn("finishSort"), 900);
    } else { setWrong(n); clearTimeout(timer.current); timer.current = setTimeout(() => setWrong(null), 500); }
  };
  const again = () => { setDeck(shuffle(SORT_ORDER)); setDone([]); };

  return (
    <div className="wd">
      <WdHeader title="رتّب خطوات الوضوء" subtitle={`${ar(done.length)} من ${ar(SORT_ORDER.length)}`} />
      <main className="wd-main quiz">
        <div className="wd-mascot">
          <div className="wd-bubble">{finished ? "أحسنتَ يا بطل! أنهيتَ اللعبة!" : "رتّب الخطوات! اضغط على الخطوة الأولى، ثم التي بعدها."}</div>
          <img className="wd-mimg" src={`/images/wudu/${finished ? "mascot-joy" : "mascot-think"}.png`} alt="" />
        </div>
        <div className="wd-nums" aria-hidden>
          {SORT_ORDER.map((_, k) => <span key={k} className={k < done.length ? "done" : k === done.length ? "cur" : ""}>{ar(k + 1)}</span>)}
        </div>
        {finished ? (
          <div className="center pad">
            <img className="wd-praise" src="/images/wudu/praise.jpg" alt="" />
            <h2 className="wd-gold">رتّبتَ كلَّ الخطوات!</h2>
            <div className="wd-stars">{[0, 1, 2].map((k) => <Icon key={k} name="star" size={46} fill className="on" />)}</div>
          </div>
        ) : (
          <div className="wd-cards">
            {deck.map((n) => {
              const s = stepOf(n); const d = done.indexOf(n);
              return (
                <button key={n} className={`wd-sc${d >= 0 ? " done" : ""}${wrong === n ? " shake" : ""}`} onClick={() => tap(n)} aria-label={s.title}>
                  <img src={s.image} alt="" />
                  <b>{s.title}</b>
                  {d >= 0 && <span className="n">{ar(d + 1)}</span>}
                </button>
              );
            })}
          </div>
        )}
      </main>
      {finished && (
        <footer className="wd-foot">
          <button className="wd-btn white" onClick={again}><Icon name="repeat" /> العب مرّةً أخرى</button>
          <button className="wd-btn" onClick={() => navigate("/worship")}><Icon name="check" /> تمّ</button>
        </footer>
      )}
    </div>
  );
}
