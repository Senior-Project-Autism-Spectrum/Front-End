// كل الاختيارات الثابتة للأدمن في مكان واحد. اتفقي عليها مع فريق الطفل وعدّلي هنا بس.
export const ROLES = { parent: "ولي أمر", specialist: "أخصائي", child: "طفل" };
export const USER_STATUS = { active: "نشط", pending: "في الانتظار", disabled: "معطّل" };
export const TICKET_STATUS = { open: "مفتوح", progress: "قيد المعالجة", closed: "مغلق" };

// درجة لون الشارة لكل حالة/نوع
export const USER_TONE = { active: "success", pending: "warn", disabled: "danger" };
export const TICKET_TONE = { open: "warn", progress: "info", closed: "success" };
export const ROLE_TONE = { parent: "info", specialist: "violet", child: "teal" };

export const ACTIVITY_TYPES = ["تفاعلي", "لعبة", "قصة", "تعليمي", "تمرين"];
export const SKILLS = ["التواصل", "التعرف على المشاعر", "التنظيم الانفعالي", "المهارات الاجتماعية", "المهارات التعليمية", "الحياة اليومية", "التعلّم الديني"];
export const AGE_GROUPS = [
  { value: "4-6", label: "٤–٦ سنوات", ages: [4, 6] },
  { value: "7-10", label: "٧–١٠ سنوات", ages: [7, 10] },
  { value: "4-10", label: "٤–١٠ سنوات", ages: [4, 10] },
];
export const ACTIVITY_ICONS = ["message", "smile", "moon", "users", "book", "home", "heart", "droplet", "sun", "music"];
export const ACTIVITY_COLORS = ["#FCF1CD", "#DFF0E4", "#E4E8F3", "#E6E1F5", "#FBE3DC", "#D9ECF7"];

// ردود سريعة بتختلف حسب مين اللي بعت البلاغ
export const QUICK_REPLIES = {
  parent: ["شكرًا لتواصلك، جاري مراجعة المشكلة مع فريق التطوير.", "جرّبي تحديث الصفحة، ولو المشكلة مستمرة ابعتيلنا اسم الجهاز والمتصفح."],
  specialist: ["شكرًا لتواصلك، بنراجع صلاحيات حسابك المهني.", "تم التحقق من بيانات الحساب، جرّب تسجيل الدخول من جديد."],
  child: ["شكرًا، تم تسجيل المشكلة وسنتواصل مع ولي الأمر."],
};
