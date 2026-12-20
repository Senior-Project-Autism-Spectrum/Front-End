import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AdminProvider } from "./context/AdminContext";
import AdminLayout from "./components/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminContent from "./pages/admin/AdminContent";
import ActivityForm from "./pages/admin/ActivityForm";
import AdminSupport from "./pages/admin/AdminSupport";
import AdminMetrics from "./pages/admin/AdminMetrics";
import AdminLogs from "./pages/admin/AdminLogs";
import AdminSettings from "./pages/admin/AdminSettings";

export default function App() {
  return <BrowserRouter><AdminProvider><Routes>
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/admin" element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      <Route path="users" element={<AdminUsers />} />
      <Route path="content" element={<AdminContent />} />
      <Route path="content/new" element={<ActivityForm />} />
      <Route path="content/:id/edit" element={<ActivityForm />} />
      <Route path="support" element={<AdminSupport />} />
      <Route path="support/:id" element={<AdminSupport />} />
      <Route path="metrics" element={<AdminMetrics />} />
      <Route path="logs" element={<AdminLogs />} />
      <Route path="settings" element={<AdminSettings />} />
    </Route>
    <Route path="*" element={<Navigate to="/admin" replace />} />
  </Routes></AdminProvider></BrowserRouter>;
}
