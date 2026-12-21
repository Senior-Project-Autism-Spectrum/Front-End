import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CalmCorner from "./pages/child/journey/CalmCorner";
import Achievements from "./pages/child/journey/Achievements";
import { ProgressProvider } from "./context/ProgressContext";

function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFF8EF", direction: "rtl", padding: 20 }}>
      <div style={{ textAlign: "center", padding: "30px 10px" }}>
        <div style={{ fontSize: 42 }}>🌿</div>
        <h1 style={{ color: "#5A3E2B" }}>رحلة الإنجاز والهدوء</h1>
        <p style={{ color: "#8A6D55" }}>خطوة صغيرة كل يوم.. بتوصلك لهدف كبير</p>
      </div>
      <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: 16 }}>
        <Link to="/calm" style={{ textDecoration: "none" }}>
          <div style={{ background: "#EAF6EC", borderRadius: 22, padding: 22 }}>
            <h2 style={{ color: "#2F5D3A", margin: 0 }}>🧘‍♀️ ركن الهدوء</h2>
            <p style={{ color: "#5F7A63" }}>خدي نفس.. موسيقى هادية واكتبي اللي جواكي</p>
          </div>
        </Link>
        <Link to="/achievements" style={{ textDecoration: "none" }}>
          <div style={{ background: "#FFF3D6", borderRadius: 22, padding: 22 }}>
            <h2 style={{ color: "#8A5A00", margin: 0 }}>🏆 ركن الإنجازات</h2>
            <p style={{ color: "#8A6D55" }}>تابعي رحلتك وسجلي كل إنجاز</p>
          </div>
        </Link>
      </div>
      <p style={{ textAlign: "center", color: "#B09A82", marginTop: 28 }}>انتي قدها.. واحدة واحدة 💛</p>
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calm" element={<CalmCorner />} />
          <Route path="/achievements" element={<Achievements />} />
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  );
}