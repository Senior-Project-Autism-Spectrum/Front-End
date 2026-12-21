import { useLocation, useNavigate } from "react-router-dom";
import { ar, starsFor } from "../../../data/wudu";
import WdHeader from "../../../components/child/WdHeader";
import Icon from "../../../components/child/Icon";
import "../../../styles/wudu.css";

export default function WuduResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { score, total, earned } = state ?? { score: 0, total: 5, earned: 0 };
  const stars = starsFor(score, total);

  return (
    <div className="wd">
      <WdHeader title="تحدّي: الوضوء" subtitle="انتهى التحدّي" />
      <main className="wd-main center pad">
        <img className="wd-praise" src="/images/wudu/praise.jpg" alt="" />
        <h2 className="wd-gold">أتممتَ درس الوضوء!</h2>
        <div className="wd-stars" aria-label={`${stars} من ٣ نجوم`}>
          {[2, 1, 0].map((k) => <Icon key={k} name="star" size={46} fill className={k < stars ? "on" : ""} />)}
        </div>
        <p className="wd-meta">أجبتَ على {ar(score)} من {ar(total)} صح</p>
        {earned > 0 && <p className="wd-earned"><Icon name="star" fill size={20} /> كسبتَ <bdi dir="ltr">+{ar(earned)}</bdi> نقطة في هذا التحدّي</p>}
      </main>
      <footer className="wd-foot col">
        <button className="wd-btn" onClick={() => navigate("/worship/wudu/sort", { replace: true })}><Icon name="list" /> لعبة: رتّب خطوات الوضوء</button>
        <button className="wd-btn white" onClick={() => navigate("/worship")}><Icon name="check" /> تمّ</button>
      </footer>
    </div>
  );
}
