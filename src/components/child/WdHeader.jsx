import { Link, useNavigate } from "react-router-dom";
import { useProgress } from "../../context/ProgressContext";
import { ar } from "../../data/wudu";
import Icon from "./Icon";
import "../../styles/wudu.css";

// مسار أزرار شريط (يمين) إغلاق، والعنوان، وعداد النجوم
export default function WdHeader({ title, subtitle, onClose, side, showStars = true }) {
  const navigate = useNavigate();
  const { points } = useProgress();

  return (
    <header className="wd-head">
      <button className="wd-close" aria-label="رجوع" onClick={onClose || (() => navigate("/worship"))}>
        <Icon name="x" size={20} />
      </button>
      <div className="wd-head-t">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="wd-head-side">
        {side}
        {showStars && (
          <Link to="/worship/achievements" className="wd-pill" aria-label={ar.achievements}>
            ⭐ {points}
          </Link>
        )}
      </div>
    </header>
  );
}
