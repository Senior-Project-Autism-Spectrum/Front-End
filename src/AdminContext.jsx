import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { USERS, ACTIVITIES, TICKETS, LOGS, buildCompletions } from "../data/adminData";
import { ROLES, USER_STATUS } from "../data/adminOptions";

// كل بيانات الأدمن وعملياتها هنا. بتتحفظ في localStorage فالـ Refresh ما يضيّعش الشغل.
// لما الباك إند يجهز: بدّلي جسم كل دالة بـ fetch، والشاشات ما بتتغيرش.
const Ctx = createContext(null);
export const useAdmin = () => useContext(Ctx);

const DATA_KEY = "tawasol_admin_data_v2";
const AUTH_KEY = "tawasol_admin_auth";
const initial = () => ({ users: USERS, activities: ACTIVITIES, tickets: TICKETS, logs: LOGS });
const load = () => {
  try { const d = JSON.parse(localStorage.getItem(DATA_KEY)); if (d?.users && d?.activities && d?.tickets && d?.logs) return d; } catch { /* ignore */ }
  return initial();
};
const addLog = (d, text) => ({ ...d, logs: [{ id: Date.now() + Math.random(), text, at: new Date().toISOString() }, ...d.logs].slice(0, 200) });

export function AdminProvider({ children }) {
  const [data, setData] = useState(load);
  const [ready, setReady] = useState(false);      // تحميل بسيط (محاكاة لحد ما الـ API يجهز)
  const [toast, setToast] = useState(null);
  const [authed, setAuthed] = useState(() => { try { return sessionStorage.getItem(AUTH_KEY) === "1"; } catch { return false; } });
  const timer = useRef();
  const completions = useMemo(() => buildCompletions(), []);

  useEffect(() => { const t = setTimeout(() => setReady(true), 350); return () => clearTimeout(t); }, []);
  useEffect(() => { try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch { /* ignore */ } }, [data]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const notify = useCallback((text, type = "success") => {
    setToast({ id: Date.now(), text, type });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const login = (email, password) => {
    if (!email.includes("@") || password.length < 6) return false;
    try { sessionStorage.setItem(AUTH_KEY, "1"); } catch { /* ignore */ }
    setAuthed(true);
    setData((d) => addLog(d, "تسجيل دخول مدير النظام"));
    return true;
  };
  const logout = () => { try { sessionStorage.removeItem(AUTH_KEY); } catch { /* ignore */ } setAuthed(false); };

  const userById = useCallback((id) => data.users.find((u) => u.id === id), [data.users]);

  // ----- المستخدمون: تعطيل وتفعيل بدل الحذف -----
  const setUserStatus = (id, status) => {
    const u = data.users.find((x) => x.id === id);
    setData((d) => addLog({ ...d, users: d.users.map((x) => (x.id === id ? { ...x, status } : x)) }, `${USER_STATUS[status]}: ${ROLES[u.role]} ${u.name}`));
    notify(`تم تغيير حالة ${u.name} إلى ${USER_STATUS[status]}`);
  };

  // ----- الأنشطة -----
  const saveActivity = (a) => {
    const dup = data.activities.some((x) => x.id !== a.id && x.title.trim() === a.title.trim());
    if (dup) return { ok: false, error: "يوجد نشاط بنفس الاسم" };
    if (a.id) {
      setData((d) => addLog({ ...d, activities: d.activities.map((x) => (x.id === a.id ? { ...x, ...a } : x)) }, `تعديل النشاط: ${a.title}`));
      notify("تم حفظ التعديلات");
    } else {
      setData((d) => addLog({ ...d, activities: [...d.activities, { ...a, id: Date.now() }] }, `إضافة نشاط: ${a.title}`));
      notify("تمت إضافة النشاط");
    }
    return { ok: true };
  };
  const toggleActivity = (id) => {
    const a = data.activities.find((x) => x.id === id);
    setData((d) => addLog({ ...d, activities: d.activities.map((x) => (x.id === id ? { ...x, visible: !x.visible } : x)) }, `${a.visible ? "إخفاء" : "إظهار"} النشاط: ${a.title}`));
    notify(a.visible ? "تم إخفاء النشاط عن الأطفال" : "تم إظهار النشاط للأطفال");
  };
  const deleteActivity = (id) => {
    const a = data.activities.find((x) => x.id === id);
    setData((d) => addLog({ ...d, activities: d.activities.filter((x) => x.id !== id) }, `حذف النشاط: ${a.title}`));
    notify("تم حذف النشاط");
  };

  // ----- البلاغات -----
  const setTicketStatus = (id, status) => {
    setData((d) => addLog({ ...d, tickets: d.tickets.map((t) => (t.id === id ? { ...t, status } : t)) }, `تغيير حالة البلاغ #${id}`));
    notify(status === "closed" ? "تم إغلاق البلاغ" : status === "open" ? "تمت إعادة فتح البلاغ" : "البلاغ قيد المعالجة");
  };
  const addReply = (id, text) => {
    setData((d) => addLog({ ...d, tickets: d.tickets.map((t) => t.id !== id ? t : {
      ...t, status: t.status === "open" ? "progress" : t.status,
      replies: [...t.replies, { id: Date.now(), from: "الدعم الفني", text, at: new Date().toISOString() }],
    }) }, `رد على البلاغ #${id}`));
    notify("تم إرسال الرد");
  };

  const resetData = () => { setData(initial()); notify("تمت إعادة ضبط البيانات التجريبية"); };

  return (
    <Ctx.Provider value={{ ...data, completions, ready, authed, login, logout, userById, setUserStatus, saveActivity, toggleActivity, deleteActivity, setTicketStatus, addReply, resetData, notify }}>
      {children}
      {toast && <div key={toast.id} className={`admin-toast ${toast.type}`} role="status">{toast.text}</div>}
    </Ctx.Provider>
  );
}
