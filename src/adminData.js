// بيانات البداية (تجريبية). بعد أول تشغيل بتتحفظ في localStorage، وزرار "إعادة الضبط" في سجل النظام بيرجّعها.
// لما الباك إند يجهز: بنستبدلها بنداءات API داخل AdminContext.
export const USERS = [
  { id: 1, name: "منى أحمد", role: "parent", email: "mona@example.com", status: "active" },
  { id: 2, name: "هبة محمود", role: "parent", email: "heba@example.com", status: "active" },
  { id: 3, name: "سارة علي", role: "parent", email: "sara@example.com", status: "active" },
  { id: 4, name: "أحمد حسن", role: "parent", email: "ahmed@example.com", status: "active" },
  { id: 5, name: "د. كريم سامي", role: "specialist", email: "karim@example.com", status: "pending" },
  { id: 6, name: "د. سلمى عادل", role: "specialist", email: "salma@example.com", status: "disabled" },
  { id: 7, name: "د. ياسر فهمي", role: "specialist", email: "yasser@example.com", status: "active" },
  { id: 8, name: "يوسف", role: "child", parentId: 1, specialistId: 7, status: "active" },
  { id: 9, name: "عمر", role: "child", parentId: 2, specialistId: 7, status: "active" },
  { id: 10, name: "ليلى", role: "child", parentId: 3, specialistId: null, status: "active" },
  { id: 11, name: "آدم", role: "child", parentId: 4, specialistId: 7, status: "active" },
  { id: 12, name: "مريم", role: "child", parentId: 1, specialistId: null, status: "active" },
];

export const ACTIVITIES = [
  { id: 1, title: "لوحة التواصل", type: "تفاعلي", skill: "التواصل", ages: "4-6", icon: "message", color: "#FCF1CD", description: "اختيار الصور للتعبير عن الاحتياجات", visible: true },
  { id: 2, title: "بطاقات المشاعر", type: "تفاعلي", skill: "التعرف على المشاعر", ages: "4-6", icon: "smile", color: "#DFF0E4", description: "التعرف على المشاعر المختلفة", visible: true },
  { id: 3, title: "ركن الهدوء", type: "تمرين", skill: "التنظيم الانفعالي", ages: "4-10", icon: "moon", color: "#E4E8F3", description: "تمارين تنفس وأصوات هادئة", visible: true },
  { id: 4, title: "المواقف الاجتماعية", type: "لعبة", skill: "المهارات الاجتماعية", ages: "7-10", icon: "users", color: "#E6E1F5", description: "اختيار التصرف المناسب في الموقف", visible: true },
  { id: 5, title: "تعلم الصلاة", type: "تعليمي", skill: "التعلّم الديني", ages: "7-10", icon: "book", color: "#DFF0E4", description: "خطوات الصلاة بالترتيب", visible: true },
  { id: 6, title: "الأنشطة اليومية", type: "قصة", skill: "الحياة اليومية", ages: "4-6", icon: "home", color: "#FBE3DC", description: "ترتيب روتين اليوم", visible: true },
  { id: 7, title: "مقياس المشاعر", type: "تفاعلي", skill: "التعرف على المشاعر", ages: "7-10", icon: "heart", color: "#D9ECF7", description: "تحديد المشاعر ودرجة شدتها", visible: true },
];

// الحالة: open | progress | closed. userId = اللي بعت البلاغ
export const TICKETS = [
  { id: 1, userId: 1, title: "مشكلة في تشغيل الصوت", date: "2026-12-12T10:30:00", status: "open", replies: [],
    description: "زرار اسمع في شاشة الصلاة مش بيشتغل على الموبايل." },
  { id: 2, userId: 2, title: "لا أستطيع إضافة طفل جديد", date: "2026-12-11T18:10:00", status: "progress",
    description: "بكتب تاريخ الميلاد وبيطلع خطأ.",
    replies: [{ id: 1, from: "الدعم الفني", text: "جاري مراجعة المشكلة مع فريق التطوير.", at: "2026-12-12T09:00:00" }] },
  { id: 3, userId: 7, title: "نسيت كلمة المرور ولم يصلني الرمز", date: "2026-12-09T08:45:00", status: "closed",
    description: "ضغطت استعادة كلمة المرور ومفيش رسالة وصلت.",
    replies: [{ id: 1, from: "الدعم الفني", text: "تم إرسال رابط جديد على بريدك.", at: "2026-12-10T11:20:00" }] },
  { id: 4, userId: 3, title: "اقتراح: إضافة نشاط للألوان", date: "2026-12-13T07:50:00", status: "open", replies: [],
    description: "ممكن نزوّد نشاط بسيط لتعلّم الألوان للأطفال الصغيرين؟" },
  { id: 5, userId: 6, title: "حسابي معطّل ولا أعرف السبب", date: "2026-12-13T12:15:00", status: "open", replies: [],
    description: "مش قادرة أدخل على حسابي من أمس." },
];

export const LOGS = [
  { id: 1, text: "تشغيل لوحة تحكم الأدمن", at: "2026-12-13T09:00:00" },
];

// سجل إكمال الأنشطة (تجريبي، بيتولّد كل مرة حسب تاريخ النهارده). الحقيقي هييجي من الباك إند.
const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function buildCompletions(days = 28) {
  const out = [];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  for (let k = 0; k < days; k++) {
    const d = new Date(today); d.setDate(d.getDate() - k);
    for (const a of ACTIVITIES) out.push({ date: key(d), activityId: a.id, n: ((a.id * 3 + k * 5) % 6) + (a.id <= 3 ? 2 : 0) + (k % 7 === 3 ? 2 : 0) });
  }
  return out;
}
