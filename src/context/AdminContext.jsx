import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { USERS, ACTIVITIES, TICKETS, LOGS } from "../data/adminData";
import { DEFAULT_SETTINGS, ROLE_LABELS, USER_STATUS } from "../utils/format";

// طبقة بيانات واحدة لتسهيل استبدال localStorage بطلبات API لاحقًا.
const Ctx = createContext(null);
export const useAdmin = () => useContext(Ctx);
const DATA_KEY = "tawasol_admin_data_v3";
const LEGACY_DATA_KEY = "tawasol_admin_data_v2";
const AUTH_KEY = "tawasol_admin_auth";
const SETTINGS_KEY = "tawasol_admin_settings_v1";
const initial = () => ({ users: USERS, activities: ACTIVITIES, tickets: TICKETS, logs: LOGS });

function normalizeData(raw) {
  const base = initial();
  if (!raw || !Array.isArray(raw.users) || !Array.isArray(raw.activities) || !Array.isArray(raw.tickets) || !Array.isArray(raw.logs)) return base;
  return {
    ...base, ...raw,
    tickets: raw.tickets.map((t, index) => ({
      priority: "medium", reporterType: t.role === "أخصائي" ? "specialist" : t.role === "طفل" ? "child" : "parent",
      unread: false, internalNotes: [], replies: [], ...t,
      id: Number(t.id) || 1000 + index,
      date: !Number.isNaN(new Date(t.date).getTime()) ? new Date(t.date).toISOString() : new Date().toISOString(),
      replies: Array.isArray(t.replies) ? t.replies : [],
      internalNotes: Array.isArray(t.internalNotes) ? t.internalNotes : [],
    })),
    users: raw.users.map((u) => ({ ...u, phone: u.phone || "", createdAt: u.createdAt || new Date().toISOString(), documents: u.documents || {}, children: u.children || [] })),
    activities: raw.activities.map((a) => ({ category: "تواصل", image: "", icon: "book", ...a })),
  };
}
function loadData() {
  try {
    const saved = localStorage.getItem(DATA_KEY) || localStorage.getItem(LEGACY_DATA_KEY);
    return saved ? normalizeData(JSON.parse(saved)) : initial();
  } catch { return initial(); }
}
function loadSettings() {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") }; }
  catch { return DEFAULT_SETTINGS; }
}
const addLog = (data, text, details = {}) => ({
  ...data,
  logs: [{ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, text, action: details.action || "other", targetName: details.targetName || "لوحة الإدارة", actor: details.actor || "مدير النظام", at: new Date().toISOString(), ...details }, ...data.logs].slice(0, 500),
});

export function AdminProvider({ children }) {
  const [data, setData] = useState(loadData);
  const [settings, setSettings] = useState(loadSettings);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);
  const [authed, setAuthed] = useState(() => { try { return sessionStorage.getItem(AUTH_KEY) === "1"; } catch { return false; } });
  const timer = useRef(null);

  useEffect(() => { const t = window.setTimeout(() => setReady(true), 180); return () => window.clearTimeout(t); }, []);
  useEffect(() => { try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch { /* التخزين غير متاح */ } }, [data]);
  useEffect(() => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* التخزين غير متاح */ } }, [settings]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const notify = useCallback((text, type = "success") => {
    if (!settings.notifications && type === "success") return;
    setToast({ id: Date.now(), text, type });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3000);
  }, [settings.notifications]);
  const login = (email, password) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) return false;
    try { sessionStorage.setItem(AUTH_KEY, "1"); } catch { /* ignore */ }
    setAuthed(true);
    setData((d) => addLog(d, "تسجيل دخول مدير النظام"));
    return true;
  };
  const logout = () => {
    try { sessionStorage.removeItem(AUTH_KEY); } catch { /* ignore */ }
    setAuthed(false);
    notify("تم تسجيل الخروج بنجاح");
  };
  const userById = useCallback((id) => data.users.find((u) => u.id === id), [data.users]);

  const setUserStatus = (id, status, options = {}) => {
    const user = data.users.find((u) => u.id === id);
    if (!user || !USER_STATUS[status]) return;
    const now = new Date().toISOString();
    const update = { status };
    if (status === "disabled") {
      update.disabledAt = now;
      update.disabledBy = settings.adminName || "مدير النظام";
      update.disableReason = options.reason?.trim() || "تم تعطيل الحساب من لوحة الإدارة";
    }
    if (status === "active") {
      update.activatedAt = now;
      update.activatedBy = settings.adminName || "مدير النظام";
    }
    if (status === "rejected") {
      update.rejectedAt = now;
      update.rejectedBy = settings.adminName || "مدير النظام";
      update.rejectionReason = options.reason?.trim() || "لم يتم قبول الطلب";
    }
    const action = status === "active" ? "activate_user" : status === "disabled" ? "disable_user" : status === "rejected" ? "reject_user" : "update_user";
    setData((d) => addLog({ ...d, users: d.users.map((u) => u.id === id ? { ...u, ...update } : u) }, `${USER_STATUS[status]}: ${ROLE_LABELS[user.role] || user.role} ${user.name}`, { action, targetName: user.name }));
    notify(status === "active" ? `تم تفعيل حساب ${user.name}` : status === "disabled" ? `تم تعطيل حساب ${user.name}` : status === "rejected" ? `تم رفض طلب ${user.name}` : `تم تحديث حالة ${user.name}`);
  };
  const saveActivity = (activity) => {
    const title = activity.title?.trim() || "";
    if (!title) return { ok: false, error: "اكتبي اسم النشاط" };
    const duplicate = data.activities.some((item) => item.id !== activity.id && item.title.trim().toLocaleLowerCase() === title.toLocaleLowerCase());
    if (duplicate) return { ok: false, error: "يوجد نشاط بنفس الاسم" };
    if (activity.id) {
      setData((d) => addLog({ ...d, activities: d.activities.map((a) => a.id === activity.id ? { ...a, ...activity, title } : a) }, `تعديل النشاط: ${title}`, { action: "edit_activity", targetName: title }));
      notify("تم حفظ تعديلات النشاط");
    } else {
      setData((d) => addLog({ ...d, activities: [...d.activities, { ...activity, title, id: Date.now() }] }, `إضافة نشاط: ${title}`, { action: "add_activity", targetName: title }));
      notify("تمت إضافة النشاط");
    }
    return { ok: true };
  };
  const toggleActivity = (id) => {
    const activity = data.activities.find((a) => a.id === id);
    if (!activity) return;
    setData((d) => addLog({ ...d, activities: d.activities.map((a) => a.id === id ? { ...a, visible: !a.visible } : a) }, `${activity.visible === false ? "إظهار" : "إخفاء"} النشاط: ${activity.title}`, { action: "toggle_activity", targetName: activity.title }));
    notify(activity.visible === false ? "تم إظهار النشاط للأطفال" : "تم إخفاء النشاط عن الأطفال");
  };
  const deleteActivity = (id) => {
    const activity = data.activities.find((a) => a.id === id);
    if (!activity) return;
    setData((d) => addLog({ ...d, activities: d.activities.filter((a) => a.id !== id) }, `حذف النشاط: ${activity.title}`, { action: "delete_activity", targetName: activity.title }));
    notify("تم حذف النشاط");
  };
  const setTicketStatus = (id, status) => {
    const ticket = data.tickets.find((t) => t.id === Number(id));
    if (!ticket || !["open", "progress", "closed"].includes(status)) return;
    setData((d) => addLog({ ...d, tickets: d.tickets.map((t) => t.id === Number(id) ? { ...t, status, unread: false, updatedAt: new Date().toISOString() } : t) }, `${status === "closed" ? "إغلاق" : status === "open" ? "إعادة فتح" : "تحديث حالة"} التذكرة #${id}: ${ticket.title}`, { action: status === "closed" ? "close_ticket" : "update_ticket", targetName: ticket.title }));
    notify(status === "closed" ? "تم إغلاق التذكرة" : status === "open" ? "تمت إعادة فتح التذكرة" : "تم تحديث الحالة إلى قيد المعالجة");
  };
  const markTicketRead = (id) => {
    setData((d) => {
      const ticket = d.tickets.find((t) => t.id === Number(id));
      if (!ticket || !ticket.unread) return d;
      return { ...d, tickets: d.tickets.map((t) => t.id === Number(id) ? { ...t, unread: false } : t) };
    });
  };
  const addReply = (id, text) => {
    const clean = text.trim();
    if (!clean) return false;
    setData((d) => addLog({ ...d, tickets: d.tickets.map((t) => t.id !== Number(id) ? t : {
      ...t, status: t.status === "open" ? "progress" : t.status,
      replies: [...t.replies, { id: Date.now(), from: "الدعم الفني", text: clean, at: new Date().toISOString() }],
    }) }, `إرسال رد على التذكرة #${id}`, { action: "reply_ticket", targetName: data.tickets.find((t) => t.id === Number(id))?.title || `#${id}` }));
    notify("تم إرسال الرد");
    return true;
  };
  const addInternalNote = (id, text) => {
    const clean = text.trim();
    if (!clean) return false;
    setData((d) => addLog({ ...d, tickets: d.tickets.map((t) => t.id !== Number(id) ? t : {
      ...t, internalNotes: [...(t.internalNotes || []), { id: Date.now(), text: clean, at: new Date().toISOString(), by: settings.adminName || "مدير النظام" }],
    }) }, `إضافة ملاحظة داخلية للتذكرة #${id}`, { action: "internal_note", targetName: data.tickets.find((t) => t.id === Number(id))?.title || `#${id}` }));
    notify("تم حفظ الملاحظة الداخلية");
    return true;
  };
  const saveSettings = (next) => {
    setSettings({ ...DEFAULT_SETTINGS, ...next });
    setData((d) => addLog(d, "حفظ إعدادات لوحة الإدارة", { action: "save_settings", targetName: settings.organizationName }));
    notify("تم حفظ الإعدادات");
  };
  const resetData = () => { setData(initial()); notify("تمت إعادة ضبط البيانات التجريبية"); };

  const value = { ...data, settings, ready, toast, authed, login, logout, userById, setUserStatus, saveActivity, toggleActivity, deleteActivity, setTicketStatus, markTicketRead, addReply, addInternalNote, saveSettings, resetData, notify };
  return <Ctx.Provider value={value}>{children}{toast && <div key={toast.id} className={`adm-toast ${toast.type}`} role="status" aria-live="polite">{toast.text}</div>}</Ctx.Provider>;
}
