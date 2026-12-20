// بيانات تجريبية؛ طبقة التخزين في AdminContext هي المصدر الوحيد للحالة أثناء التشغيل.
export const USERS = [
  { id: 1, name: "منى أحمد", role: "ولي الأمر", email: "mona@example.com", phone: "01000000001", status: "active", createdAt: "2026-12-01T09:00:00.000Z" },
  { id: 2, name: "د. كريم سامي", role: "أخصائي", email: "karim@example.com", phone: "01000000002", documents: { nationalId: "", certificate: "" }, status: "pending", createdAt: "2026-12-08T10:30:00.000Z" },
  { id: 3, name: "هبة محمود", role: "ولي الأمر", email: "heba@example.com", phone: "01000000003", children: ["يوسف", "سلمى"], status: "active", createdAt: "2026-12-10T12:15:00.000Z" },
  { id: 4, name: "د. سلمى عادل", role: "أخصائي", email: "salma@example.com", phone: "01000000004", documents: { nationalId: "", certificate: "" }, status: "disabled", disabledAt: "2026-11-23T08:00:00.000Z", disabledBy: "مدير النظام", disableReason: "بيانات الحساب تحتاج إلى مراجعة", createdAt: "2026-11-22T08:00:00.000Z" },
];

export const ACTIVITIES = [
  { id: 1, title: "لوحة التواصل", icon: "message", ages: [4, 6], color: "#FCF1CD", category: "تواصل", image: "", description: "اختيار الصور للتعبير عن الاحتياجات", visible: true },
  { id: 2, title: "بطاقات المشاعر", icon: "smile", ages: [4, 6], color: "#DFF0E4", category: "مشاعر", image: "", description: "التعرف على المشاعر", visible: true },
  { id: 3, title: "ركن الهدوء", icon: "activity", ages: [4, 10], color: "#E4E8F3", category: "تهدئة", image: "", description: "تمارين تنفس وأصوات هادئة", visible: true },
  { id: 4, title: "المواقف الاجتماعية", icon: "users", ages: [7, 10], color: "#E6E1F5", category: "تواصل", image: "", description: "اختيار التصرف المناسب", visible: true },
  { id: 5, title: "تعلم الصلاة", icon: "star", ages: [7, 10], color: "#DFF0E4", category: "تهدئة", image: "", description: "خطوات الصلاة بالترتيب", visible: true },
];

export const TICKETS = [
  { id: 1001, title: "مشكلة في تشغيل الصوت", from: "منى أحمد", role: "ولي الأمر", userId: 1, reporterType: "parent", priority: "high", date: "2026-12-12T10:15:00.000Z", description: "زر اسمع في شاشة الصلاة مش بيشتغل على الموبايل.", status: "open", unread: true, replies: [], internalNotes: [] },
  { id: 1002, title: "لا أستطيع إضافة طفل جديد", from: "هبة محمود", role: "ولي الأمر", userId: 3, reporterType: "parent", priority: "medium", date: "2026-12-11T14:30:00.000Z", description: "بكتب تاريخ الميلاد وبيطلع خطأ.", status: "progress", unread: false, replies: [{ id: 1, from: "الدعم الفني", text: "جاري مراجعة المشكلة مع فريق التطوير.", at: "2026-12-12T09:00:00.000Z" }], internalNotes: [] },
  { id: 1003, title: "نسيت كلمة المرور ولم يصلني الرمز", from: "د. كريم سامي", role: "أخصائي", userId: 2, reporterType: "specialist", priority: "low", date: "2026-12-09T08:10:00.000Z", description: "ضغطت استعادة كلمة المرور ومفيش رسالة وصلت.", status: "closed", unread: false, replies: [{ id: 1, from: "الدعم الفني", text: "تم إرسال رابط جديد على بريدك.", at: "2026-12-10T10:00:00.000Z" }], internalNotes: [] },
];

export const LOGS = [{ id: 1, text: "تم تجهيز البيانات التجريبية للوحة الإدارة", at: "2026-12-13T09:00:00.000Z" }];

export const METRICS = {
  week: [14, 7, 11, 19, 12, 6, 15],
  month: [84, 70, 102, 93],
  top: [
    { name: "مقياس المشاعر", percent: 73 },
    { name: "لوحة التواصل", percent: 62 },
    { name: "ركن الهدوء", percent: 47 },
  ],
};
