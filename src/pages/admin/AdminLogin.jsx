import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import AdminIcon from "../../components/admin/AdminIcon";
import "../../styles/admin.css";

export default function AdminLogin() {
  const { authed, login } = useAdmin();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  if (authed) return <Navigate to="/admin" replace />;
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "اكتبي بريدًا إلكترونيًا صحيحًا.";
    if (password.length < 6) nextErrors.password = "كلمة المرور يجب ألا تقل عن ٦ أحرف.";
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }
    if (login(email.trim(), password)) navigate("/admin", { replace: true });
    else setErrors({ form: "تعذّر تسجيل الدخول. راجعي البيانات وحاولي مرة أخرى." });
  };
  return <div className="adm-login-shell"><main className="adm-login-card"><span className="adm-brand-mark"><AdminIcon name="home" size={24} /></span><h1>تواصُل</h1><p>تسجيل الدخول إلى لوحة الإدارة</p><form onSubmit={submit} noValidate>
    <label>البريد الإلكتروني<input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErrors((old) => ({ ...old, email: "", form: "" })); }} placeholder="name@example.com" autoComplete="username" aria-invalid={!!errors.email} aria-describedby="login-email-error" />{errors.email && <small className="adm-field-error" id="login-email-error">{errors.email}</small>}</label>
    <label>كلمة المرور<input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setErrors((old) => ({ ...old, password: "", form: "" })); }} autoComplete="current-password" aria-invalid={!!errors.password} aria-describedby="login-password-error" />{errors.password && <small className="adm-field-error" id="login-password-error">{errors.password}</small>}</label>
    {errors.form && <p className="adm-error" role="alert">{errors.form}</p>}
    <button className="adm-btn primary" type="submit">تسجيل الدخول <AdminIcon name="back" size={17} /></button>
    <p className="adm-login-hint">وضع تجريبي: استخدمي بريدًا صحيحًا وكلمة مرور من ٦ أحرف على الأقل. هذا الدخول ليس بديلًا عن مصادقة الخادم.</p>
  </form></main></div>;
}
