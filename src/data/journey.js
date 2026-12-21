// رحلة الطفل (السن ٧-١٠): الأقسام، هدف النجوم لكل قسم، وقواعد كسب النجوم والنقاط.
// النجمة بتتاخد لما الطفل يخلّص نشاط فعلًا (قاعدة فيها stars). أي شاشة جديدة تنادي earn("اسم_القاعدة").
export const SECTIONS = [
  { key: "reading", title: "قراءة", icon: "book", color: "#6fb58a", goal: 2, to: null,
    done: "قرأتُ نصًا", todo: "اقرأ نصًا جديدًا", sub: "قراءة وفهم" },
  { key: "social", title: "موقف اجتماعي", icon: "users", color: "#f2c14e", goal: 2, to: null,
    done: "تعاملتُ مع موقف", todo: "جرّب موقفًا اجتماعيًا", sub: "اختر التصرف المناسب" },
  { key: "emotion", title: "مقياس المشاعر", icon: "smile", color: "#f0a07a", goal: 2, to: null,
    done: "عبّرتُ عن مشاعري", todo: "جرّب مقياس المشاعر", sub: "اختر شعورك وشدّته" },
  { key: "wudu", title: "الوضوء", icon: "droplet", color: "#7fb2e8", goal: 3, to: "/worship/wudu",
    done: "أتممتُ الوضوء", todo: "تعلّم الوضوء", sub: "١١ خطوة" },
  { key: "prayer", title: "الصلاة", icon: "moon", color: "#6f93d9", goal: 2, to: null,
    done: "تعلّمتُ الصلاة", todo: "تعلّم الصلاة", sub: "خطوة جديدة" },
  { key: "games", title: "الألعاب", icon: "gamepad", color: "#a98fdc", goal: 1, to: "/worship/wudu/sort",
    done: "لعبتُ لعبة", todo: "العب لعبة", sub: "رتّب خطوات الوضوء" },
  { key: "calm", title: "ركن الهدوء", icon: "lotus", color: "#7aa6e0", goal: 2, to: "/worship/calm",
    done: "جرّبتُ ركن الهدوء", todo: "جرّب ركن الهدوء", sub: "تنفّس ببطء" },
  { key: "stories", title: "القصص", icon: "book", color: "#b69be0", goal: 1, to: null,
    done: "سمعتُ قصة", todo: "استمع لقصة", sub: "قصص قصيرة" },
];
export const TOTAL_GOAL = SECTIONS.reduce((s, x) => s + x.goal, 0);

// القواعد: points = نقاط (دايمًا إلا لو once)، stars = أقسام بتاخد نجمة (أول مرة بس).
// من يبني قسم جديد ينادي: earn("readStory") مثلًا في الوقت اللي الطفل يخلّص فيه النشاط.
export const RULES = {
  // الوضوء
  openLesson:   { points: 5,  label: "فتحتَ درس الوضوء", once: true },
  finishLesson: { points: 10, label: "أنهيتَ درس الوضوء", stars: ["wudu"], once: true },
  answer:       { points: 2,  label: "شاركتَ بإجابة" },
  correct:      { points: 3,  label: "إجابة صحيحة" },
  quizDone:     { points: 10, label: "أنهيتَ تحدّي الوضوء", stars: ["wudu"], once: true },
  sortStep:     { points: 2,  label: "رتّبتَ خطوة صح" },
  finishSort:   { points: 10, label: "أنهيتَ لعبة الترتيب", stars: ["wudu", "games"], once: true },
  // ركن الهدوء
  calmBreath:   { points: 10, label: "أنهيتَ جلسة التنفس", stars: ["calm"] },
  calmCount:    { points: 5,  label: "أنهيتَ العدّ", stars: ["calm"] },
  // أقسام لسه محتاجة شاشاتها (جاهزة للربط)
  readStory:    { points: 10, label: "قرأتَ نصًا", stars: ["reading"] },
  readQuiz:     { points: 10, label: "أجبتَ أسئلة القراءة", stars: ["reading"] },
  socialDone:   { points: 10, label: "أنهيتَ موقفًا اجتماعيًا", stars: ["social"] },
  socialQuiz:   { points: 10, label: "أنهيتَ تحدّي المواقف", stars: ["social"] },
  emotionScale: { points: 10, label: "استخدمتَ مقياس المشاعر", stars: ["emotion"] },
  emotionDone:  { points: 10, label: "عبّرتَ عن شعورك", stars: ["emotion"] },
  prayerLesson: { points: 10, label: "أنهيتَ درس الصلاة", stars: ["prayer"], once: true },
  prayerSteps:  { points: 10, label: "أتممتَ خطوات الصلاة", stars: ["prayer"], once: true },
  storyDone:    { points: 10, label: "سمعتَ قصة", stars: ["stories"] },
  gameDone:     { points: 10, label: "أنهيتَ لعبة", stars: ["games"] },
};

// كلام القطة حسب الباقي
const NUM = ["", "", "نجمتان"];
export function catMessage(remaining, toAr) {
  if (remaining <= 0) return { title: "أحسنت! أكملتَ كل الإنجازات", sub: "أنت بطل حقيقي!" };
  const word = remaining === 1 ? "نجمة واحدة" : remaining === 2 ? NUM[2] : remaining <= 10 ? `${toAr(remaining)} نجوم` : `${toAr(remaining)} نجمة`;
  return { title: `باقي لك ${word} وتكمل الطريق!`, sub: "كل خطوة... نجمة جديدة!" };
}
export function headline(earned, total) {
  if (earned >= total) return "ما شاء الله! أكملتَ كل شيء!";
  if (earned === 0) return "ابدأ رحلتك الآن!";
  return "أنت تتقدم بشكل رائع!";
}
