import { Route } from "react-router-dom";
import Worship from "./pages/child/Worship";
import WuduLesson from "./pages/child/wudu/WuduLesson";
import WuduQuiz from "./pages/child/wudu/WuduQuiz";
import WuduResult from "./pages/child/wudu/WuduResult";
import WuduSort from "./pages/child/wudu/WuduSort";

// راوتات العبادة والوضو. حطيها جوه <Routes>:  {worshipRoutes}
export const worshipRoutes = (
  <>
    <Route path="/worship" element={<Worship />} />
    <Route path="/worship/wudu" element={<WuduLesson />} />
    <Route path="/worship/wudu/quiz" element={<WuduQuiz />} />
    <Route path="/worship/wudu/result" element={<WuduResult />} />
    <Route path="/worship/wudu/sort" element={<WuduSort />} />
  </>
);
