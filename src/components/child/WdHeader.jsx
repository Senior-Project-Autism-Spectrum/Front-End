import { Link, useNavigate } from "react-router-dom";
import { useProgress } from "../../context/ProgressContext";
import { ar } from "../../data/wudu";
import Icon from "./Icon";
import "../../styles/wudu.css";

// هيدر أزرق مشترك: إغلاق (يمين) ، العنوان ، وعداد النجوم (يضغط عليه يفتح الإنجازات)
export default function WdHeader({ title, subtitle, onClose, side, showStars = true }) {
  const navigate = useNavigate();
  const { points } = useProgress();
  return (
    <header className="wd-head">
      <button className="wd-x" aria-label="إغلاق" onClick={onClose || (() => navigate("/worship"))}><Icon name="x" size={24} /></button>
      <div className="wd-head-t"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      <div className="wd-head-side">
        {side}
        {showStars && <Link to="/worship/achievements" className="wd-pill" aria-label={`${points} نقطة. افتح الإنجازات`}><Icon name="star" fill size={18} /> {ar(points)}</Link>}
      </div>
    </header>
  );
}
