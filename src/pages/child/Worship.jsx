import { Link } from "react-router-dom";
import WdHeader from "../../components/child/WdHeader";
import Icon from "../../components/child/Icon";
import { useProgress } from "../../context/ProgressContext";
import "../../styles/wudu.css";

// الشاشة الرئيسية للعبادة. ملحوظة: غيّري onClose لو الرئيسية ليها راوت تاني
export default function Worship() {
  const { sections } = useProgress();
  const wuduStars = sections.wudu || 0;
  const lessons = [
    { title: "أركان الإسلام", sub: "قريبًا", img: "/images/wudu/thumb-arkan.jpg", to: null },
    { title: "الوضوء", sub: wuduStars >= 3 ? "تعلّمته" : "خطوةً خطوة", img: "/images/wudu/intro.jpg", to: "/worship/wudu", stars: wuduStars },
    { title: "الصلاة", sub: "قريبًا", img: "/images/wudu/outro.jpg", to: null },
  ];
  return (
    <div className="wd">
      <WdHeader title="عبادتي" subtitle="أتعلّم أركان الإسلام والوضوء والصلاة" onClose={() => window.history.back()} />
      <main className="wd-main pad">
        <h2 className="wd-h2"><Icon name="book" /> دروسي</h2>
        <div className="wd-lessons">
          {lessons.map((l) => {
            const body = (<>
              <img className="wd-thumb" src={l.img} alt="" />
              <span className="wd-lt">
                <strong>{l.title}</strong><small>{l.sub}</small>
                {l.stars !== undefined && <span className="wd-mini" aria-label={`${l.stars} من ٣ نجوم`}>{[0, 1, 2].map((k) => <Icon key={k} name="star" size={16} fill className={k < l.stars ? "on" : ""} />)}</span>}
              </span>
              <Icon name="left" />
            </>);
            return l.to ? <Link key={l.title} to={l.to} className="wd-lesson">{body}</Link> : <div key={l.title} className="wd-lesson off" aria-disabled="true">{body}</div>;
          })}
        </div>

        <h2 className="wd-h2"><Icon name="target" /> ألعاب العبادة</h2>
        <div className="wd-games">
          <Link to="/worship/wudu/sort" className="wd-game"><span className="wd-gi"><Icon name="list" /></span><strong>رتّب خطوات الوضوء</strong></Link>
          <div className="wd-game off" aria-disabled="true"><span className="wd-gi"><Icon name="list" /></span><strong>رتّب حركات الصلاة</strong><small>قريبًا</small></div>
        </div>
      </main>
    </div>
  );
}
