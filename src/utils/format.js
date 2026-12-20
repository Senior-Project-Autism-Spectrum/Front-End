// مصدر موحّد للتسميات والتنسيقات المستخدمة في لوحة الإدارة.
export const toAr = (value) => Number(value ?? 0).toLocaleString("ar-EG");
export const ROLE_LABELS = {
  admin: "مدير النظام",
  parent: "ولي الأمر",
  specialist: "أخصائي",
  child: "طفل",
  "ولي الأمر": "ولي الأمر",
  "أخصائي": "أخصائي",
  "طفل": "طفل",
};
export const USER_STATUS = { active: "نشط", pending: "في الانتظار", disabled: "معطّل", rejected: "مرفوض" };
export const TICKET_STATUS = { open: "مفتوحة", progress: "قيد المعالجة", closed: "مغلقة" };
export const TICKET_PRIORITY = { high: "عالية", medium: "متوسطة", low: "منخفضة" };
export const STATUS_TONE = { active: "success", pending: "warning", disabled: "danger", rejected: "danger", open: "warning", progress: "info", closed: "success" };
export const PRIORITY_TONE = { high: "danger", medium: "warning", low: "neutral" };
export const QUICK_REPLIES = [
  "شكرًا لتواصلك معنا، نراجع المشكلة حاليًا وسنوافيك بالتحديثات.",
  "جرّب تحديث الصفحة وإعادة المحاولة، وأخبرنا إذا استمرت المشكلة.",
  "تم حل المشكلة. شكرًا لصبرك وتعاونك.",
];
export const DEFAULT_SETTINGS = {
  organizationName: "مركز توحّد تواصل",
  adminName: "مدير النظام",
  adminRole: "مدير النظام",
  notifications: true,
  weeklySummary: false,
  compactTables: false,
};
export const fmtDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value ?? "—");
  return date.toLocaleDateString("ar-EG", { year: "numeric", month: "short", day: "numeric" });
};
export const fmtDateTime = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value ?? "—");
  return date.toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" });
};

// تطبيع البحث العربي: ة=ه، ى=ي، وإزالة الهمزات والتشكيل والتطويل.
export const normalizeArabic = (value = "") => String(value)
  .toLocaleLowerCase("ar")
  .normalize("NFD")
  .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
  .replace(/[أإآٱ]/g, "ا")
  .replace(/ؤ/g, "و")
  .replace(/ئ/g, "ي")
  .replace(/ة/g, "ه")
  .replace(/ى/g, "ي")
  .trim();
