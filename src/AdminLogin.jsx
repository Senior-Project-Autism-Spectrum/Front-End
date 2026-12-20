import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import "../../styles/admin.css";

export default function AdminLogin() {
  const { authed, login } = useAdmin();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  if (authed) return <Navigate to="/admin" replace />;

  const submit = (e) => {
    e.preventDefault();
    if (login(email.trim(), password)) navigate("/admin", { replace: true });
    else setError("البريد أو كلمة المرور غير صحيحة (٦ أحرف على الأقل)");
  };
  return (
    <div className="admin-shell">
      <main className="admin-main admin-login">
        <h1 className="admin-title big">تواصُل</h1>
        <p className="admin-hello">دخول مدير النظام</p>
        <form className="admin-form" onSubmit={submit} noValidate>
          <label>البريد الإلكتروني
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="username" />
          </label>
          <label>كلمة المرور
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          </label>
          {error && <p className="admin-error" role="alert">{error}</p>}
          <button className="admin-btn primary" type="submit">تسجيل الدخول</button>
          <p className="admin-hint">للتجربة: أي بريد صحيح وكلمة مرور ٦ أحرف أو أكتر.</p>
        </form>
      </main>
    </div>
  );
}
