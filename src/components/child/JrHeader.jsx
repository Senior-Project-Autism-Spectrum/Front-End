import { Link, useNavigate } from "react-router-dom";
import { useProgress } from "../../context/ProgressContext";
import { ar } from "../../data/wudu";
import Icon from "./Icon";
import "../../styles/journey.css";

export default function JrHeader({ title, subtitle }) {
  const navigate = useNavigate();
  const { points } = useProgress();

  return (
    <header className="jr-head">
      <button className="jr-back" onClick={() => navigate("/worship")}>
        <Icon name="arrow" size={20} />
      </button>
      <div className="jr-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="jr-side">
        <Link to="/worship/achievements" className="jr-points">
          <span>⭐</span>
          <span>{points}</span>
        </Link>
        <Link to="/worship/achievements" className="jr-trophy">
          <Icon name="trophy" size={20} />
        </Link>
        <img className="jr-avatar" src="/images/journey/boy-cat.jpg" alt="" />
      </div>
    </header>
  );
}