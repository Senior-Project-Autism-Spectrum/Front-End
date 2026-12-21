import { Link, useNavigate } from "react-router-dom";
import { useProgress } from "../../context/ProgressContext";
import { ar } from "../../data/wudu";
import Icon from "./Icon";
import "../../styles/journey.css";

// هيدر الإنجازات وركن الهدوء: رجوع للرئيسية، العنوان، والنقاط (كأس على الموبايل، نقاط وصورة على اللاب)
export default function JrHeader({ title, subtitle }) {
  const navigate = useNavigate();
  const { points } = useProgress();
  return (
    <header className="jr-head">
      <button className="jr-back" onClick={() => navigate("/")}><Icon name="arrowr" size={20} /> رجوع</button>
      <div className="jr-title"><h1>{title}</h1><p>{subtitle}</p></div>
      <div className="jr-side">
        <Link to="/achievements" className="jr-points" aria-label={`${points} نقطة`}><Icon name="star" fill size={26} /><span><b>{ar(points)}</b> نقطة</span></Link>
        <Link to="/achievements" className="jr-trophy" aria-label="إنجازاتي"><Icon name="trophy" size={30} /></Link>
        <img className="jr-avatar" src="/images/journey/boy-cat.jpg" alt="" />
      </div>
    </header>
  );
}
