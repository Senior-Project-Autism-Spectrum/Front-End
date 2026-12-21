import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProgressProvider } from "./context/ProgressContext";
import { worshipRoutes } from "./worshipRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <Routes>
          {worshipRoutes}
          <Route path="*" element={<Navigate to="/worship" replace />} />
        </Routes>
      </ProgressProvider>
    </BrowserRouter>
  );
}
