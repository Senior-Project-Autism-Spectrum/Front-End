export const specialistProfile = {
  name: 'د. أحمد علي',
  role: 'أخصائي تخاطب وتعديل سلوك',
  initials: 'أع',
}

export const kids = [
  {
    id: 1,
    name: 'يوسف',
    age: '7 سنوات',
    track: '7–10 سنوات',
    progress: 78,
    mood: 'سعيد',
    lastActive: 'منذ ساعتين',
    c: 'bg-emerald-100 text-emerald-700',
  },
  {
    id: 2,
    name: 'سلمى',
    age: '6 سنوات',
    track: '4–6 سنوات',
    progress: 62,
    mood: 'هادئة',
    lastActive: 'اليوم',
    c: 'bg-amber-100 text-amber-700',
  },
  {
    id: 3,
    name: 'محمد',
    age: '10 سنوات',
    track: '7–10 سنوات',
    progress: 90,
    mood: 'متحمس',
    lastActive: 'أمس',
    c: 'bg-violet-100 text-violet-700',
  },
]

export const sectionProgressByTrack = {
  '4–6 سنوات': {
    weekly: [
      { name: 'العب', value: 75 },
      { name: 'اهدأ', value: 60 },
      { name: 'مشاعري', value: 85 },
      { name: 'أتكلم', value: 50 },
      { name: 'جوائزي', value: 90 },
      { name: 'يومي', value: 65 },
      { name: 'فيديوهاتي', value: 45 },
    ],
    monthly: [
      { name: 'العب', value: 80 },
      { name: 'اهدأ', value: 68 },
      { name: 'مشاعري', value: 88 },
      { name: 'أتكلم', value: 62 },
      { name: 'جوائزي', value: 92 },
      { name: 'يومي', value: 74 },
      { name: 'فيديوهاتي', value: 58 },
    ],
  },
  '7–10 سنوات': {
    weekly: [
      { name: 'قراءة', value: 60 },
      { name: 'مواقف اجتماعية', value: 72 },
      { name: 'أتعلّم الصلاة', value: 85 },
      { name: 'ركن الهدوء', value: 68 },
      { name: 'إنجازاتي', value: 90 },
      { name: 'العب', value: 78 },
    ],
    monthly: [
      { name: 'قراءة', value: 74 },
      { name: 'مواقف اجتماعية', value: 80 },
      { name: 'أتعلّم الصلاة', value: 88 },
      { name: 'ركن الهدوء', value: 76 },
      { name: 'إنجازاتي', value: 95 },
      { name: 'العب', value: 84 },
    ],
  },
}

export const initialRequests = [
  { id: 1, parent: 'ولي أمر يوسف', time: 'منذ ساعة', name: 'يوسف', age: '7–10 سنوات' },
  { id: 2, parent: 'ولي أمر سلمى', time: 'أمس', name: 'سلمى', age: '4–6 سنوات' },
]

export const recentActivities = [
  { id: 1, text: 'أكمل يوسف مقياس المشاعر', time: 'منذ ساعتين', badge: '+2 نجمة', tone: 'bg-amber-50 text-amber-700' },
  { id: 2, text: 'أكملت سلمى تمرين ركن الهدوء', time: 'اليوم 11:30 ص', badge: 'ركن الهدوء', tone: 'bg-emerald-50 text-emerald-700' },
  { id: 3, text: 'أكمل محمد موقفًا اجتماعيًا', time: 'أمس', badge: '+3 نجوم', tone: 'bg-violet-50 text-violet-700' },
]

export const achievements = [
  ['أكمل مقياس المشاعر', '+2 نجمة'],
  ['أكمل موقفًا اجتماعيًا', '+3 نجوم'],
  ['أكمل خطوات الصلاة', '+2 نجمة'],
]

export const activities = ['مقياس المشاعر', 'موقف اجتماعي', 'ركن الهدوء']

export const navItems = [
  { to: '/', label: 'الرئيسية', icon: 'home' },
  { to: '/requests', label: 'الطلبات', icon: 'requests' },
  { to: '/children', label: 'الأطفال', icon: 'children' },
  { to: '/messages', label: 'الرسائل', icon: 'messages' },
  { to: '/profile', label: 'الإعدادات', icon: 'profile' },
]

export const quickTemplates = [
  {
    key: 'praise',
    label: 'إشادة بتقدّم',
    badge: 'إشادة بتقدّم',
    tone: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    pillTone: 'bg-emerald-100 text-emerald-700',
    getText: (kidName) => `ممتاز! ${kidName} حقق تطور واضح الأسبوع ده في التفاعل وإتمام الأنشطة بنجاح.`,
  },
  {
    key: 'activity',
    label: 'اقتراح نشاط',
    badge: 'نشاط مقترح',
    tone: 'bg-violet-50 border-violet-200 text-violet-800',
    pillTone: 'bg-violet-100 text-violet-700',
    getText: (kidName) => `نقترح تجربة تمرين ركن الهدوء مع ${kidName} لمدة 5 دقائق قبل النوم لتعزيز التركيز والاسترخاء.`,
  },
  {
    key: 'note',
    label: 'ملاحظة متابعة',
    badge: 'ملاحظة متابعة',
    tone: 'bg-amber-50 border-amber-200 text-amber-800',
    pillTone: 'bg-amber-100 text-amber-700',
    getText: (kidName) => `ملاحظة سريعة بخصوص ${kidName}: يفضّل المتابعة اليومية لمقياس المشاعر بعد العودة من المدرسة.`,
  },
]

export const initialConversations = [
  {
    id: 1,
    kidId: 1,
    kidName: 'يوسف',
    parent: 'ولي أمر يوسف',
    c: 'bg-emerald-100 text-emerald-700',
    unread: 1,
    lastTime: 'منذ 15 د',
    messages: [
      {
        id: 101,
        sender: 'specialist',
        type: 'praise',
        text: 'ممتاز! يوسف أكمل مقياس المشاعر بانتظام النهارده وحصل على نجمتين جديدتين.',
        time: '11:20 ص',
      },
      {
        id: 102,
        sender: 'parent',
        type: 'text',
        text: 'شكرًا جدًا يا دكتور، فعلاً لاحظت إنه بقى يعبر عن مشاعره أسهل في البيت.',
        time: '12:05 م',
      },
    ],
  },
  {
    id: 2,
    kidId: 2,
    kidName: 'سلمى',
    parent: 'ولي أمر سلمى',
    c: 'bg-amber-100 text-amber-700',
    unread: 1,
    lastTime: 'اليوم',
    messages: [
      {
        id: 201,
        sender: 'specialist',
        type: 'activity',
        text: 'نقترح تجربة تمرين ركن الهدوء مع سلمى لمدة 5 دقائق لما تحس بالتوتر.',
        time: '10:00 ص',
      },
      {
        id: 202,
        sender: 'parent',
        type: 'text',
        text: 'تمام هنجربه معاها النهارده، هل نستخدم صوت المطر ولا التنفس بس؟',
        time: '10:40 ص',
      },
    ],
  },
  {
    id: 3,
    kidId: 3,
    kidName: 'محمد',
    parent: 'ولي أمر محمد',
    c: 'bg-violet-100 text-violet-700',
    unread: 0,
    lastTime: 'أمس',
    messages: [
      {
        id: 301,
        sender: 'specialist',
        type: 'note',
        text: 'محمد وصل لنسبة إنجاز 90% هذا الأسبوع، هنبدأ نزود المواقف الاجتماعية المتدرجة.',
        time: 'أمس',
      },
    ],
  },
]

export const sectionDetails = {
  العب: {
    '4–6 سنوات': {
      subtitle: 'ألعاب التفاعل والتركيز والكتابة التمهيدية لمسار 4–6 سنوات',
      summary: { completed: '3 / 4', avgTime: '2 د 50 ث', failedAttempts: 2, accuracy: '80%' },
      items: [
        { id: 1, name: 'لعبة أعمل إيه؟ (تمثيل وتخمين)', status: 'مكتمل', time: '2 د 30 ث', fails: 1, stars: 2 },
        { id: 2, name: 'لعبة إيه اللي ناقص؟ (كمّل الشكل)', status: 'مكتمل', time: '2 د 15 ث', fails: 0, stars: 3 },
        { id: 3, name: 'كتابة وفهم (تتبع الحرف وتركيب الكلمة)', status: 'قيد التقدّم', time: '3 د 45 ث', fails: 1, stars: 1 },
        { id: 4, name: 'فرّقع الفقاعات (فرّغ زعلك)', status: 'مكتمل', time: '3 د 00 ث', fails: 0, stars: 3 },
      ],
    },
    '7–10 سنوات': {
      subtitle: 'مكتبة الألعاب الهادئة للتركيز والذاكرة لمسار 7–10 سنوات',
      summary: { completed: '5 / 6', avgTime: '3 د 20 ث', failedAttempts: 3, accuracy: '84%' },
      items: [
        { id: 1, name: 'رتّب الحكاية (تسلسل المواقف)', status: 'مكتمل', time: '3 د 10 ث', fails: 0, stars: 3 },
        { id: 2, name: 'لعبة الذاكرة (مطابقة الكروت)', status: 'مكتمل', time: '4 د 05 ث', fails: 2, stars: 2 },
        { id: 3, name: 'حاسس بإيه؟ (تمييز المشاعر)', status: 'مكتمل', time: '2 د 20 ث', fails: 0, stars: 3 },
        { id: 4, name: 'أوجد الاختلافات (3 فروق)', status: 'مكتمل', time: '3 د 50 ث', fails: 1, stars: 2 },
        { id: 5, name: 'رتّب النمط (الشكل الناقص)', status: 'مكتمل', time: '2 د 40 ث', fails: 0, stars: 3 },
        { id: 6, name: 'بازل الصورة (القطعة الناقصة)', status: 'قيد التقدّم', time: '1 د 55 ث', fails: 0, stars: 0 },
      ],
    },
  },
  مشاعري: {
    subtitle: 'التعبير عن المشاعر الأساسية (سعيد، حزين، خائف، غاضب)',
    summary: { completed: '4 / 4', avgTime: '1 د 40 ث', failedAttempts: 0, accuracy: '92%' },
    items: [
      { id: 1, name: 'اختيار الشعور: سعيد', status: 'مكتمل', time: '1 د 20 ث', fails: 0, stars: 3 },
      { id: 2, name: 'اختيار الشعور: حزين', status: 'مكتمل', time: '1 د 45 ث', fails: 0, stars: 3 },
      { id: 3, name: 'اختيار الشعور: خائف', status: 'مكتمل', time: '1 د 55 ث', fails: 0, stars: 2 },
      { id: 4, name: 'اختيار الشعور: غاضب', status: 'مكتمل', time: '1 د 40 ث', fails: 0, stars: 3 },
    ],
  },
  اهدأ: {
    subtitle: 'ركن الهدوء للأطفال: تنفس وأصوات مهدّئة وفقاعات',
    summary: { completed: '3 / 4', avgTime: '4 د 10 ث', failedAttempts: 0, accuracy: '88%' },
    items: [
      { id: 1, name: 'تمرين التنفس (شهيق وزفير ببطء)', status: 'مكتمل', time: '4 د 00 ث', fails: 0, stars: 3 },
      { id: 2, name: 'صوت المطر', status: 'مكتمل', time: '5 د 10 ث', fails: 0, stars: 3 },
      { id: 3, name: 'صوت الموج', status: 'مكتمل', time: '4 د 30 ث', fails: 0, stars: 3 },
      { id: 4, name: 'فقاعات الهدوء (فرقعات مريحة)', status: 'قيد التقدّم', time: '2 د 50 ث', fails: 0, stars: 2 },
    ],
  },
  أتكلم: {
    subtitle: 'لوحة التواصل التعبيرية بالصور والصوت (الاحتياجات اليومية)',
    summary: { completed: '4 / 4', avgTime: '2 د 05 ث', failedAttempts: 1, accuracy: '86%' },
    items: [
      { id: 1, name: 'جعان (ساندويتش، تفاحة، أرز، بسكوت)', status: 'مكتمل', time: '2 د 00 ث', fails: 0, stars: 3 },
      { id: 2, name: 'عطشان (مياه، عصير، لبن، شاي)', status: 'مكتمل', time: '1 د 50 ث', fails: 0, stars: 3 },
      { id: 3, name: 'عايز ألعب (كورة، ألوان، مكعبات، حكاية)', status: 'مكتمل', time: '2 د 20 ث', fails: 1, stars: 2 },
      { id: 4, name: 'عايز حضن (ماما، بابا، أخوك، أختك)', status: 'مكتمل', time: '2 د 10 ث', fails: 0, stars: 3 },
    ],
  },
  جوائزي: {
    subtitle: 'النجوم والأوسمة وتقدّم الطفل نحو المكافأة التالية',
    summary: { completed: '3 / 5', avgTime: '—', failedAttempts: 0, accuracy: '90%' },
    items: [
      { id: 1, name: 'وسام 5 أيام متتالية', status: 'مكتمل', time: '—', fails: 0, stars: 3 },
      { id: 2, name: 'فتح لعبة جديدة (12 نجمة)', status: 'مكتمل', time: '—', fails: 0, stars: 3 },
      { id: 3, name: 'إتمام مشاهدة الفيديو', status: 'مكتمل', time: '—', fails: 0, stars: 3 },
      { id: 4, name: '10 مواقف اجتماعية', status: 'قيد التقدّم', time: '—', fails: 0, stars: 1 },
      { id: 5, name: 'حل القصة صح', status: 'قيد التقدّم', time: '—', fails: 0, stars: 0 },
    ],
  },
  يومي: {
    subtitle: 'الروتين اليومي للطفل ومرات التعبير عن احتياجاته',
    summary: { completed: '3 / 4', avgTime: '—', failedAttempts: 0, accuracy: '75%' },
    items: [
      { id: 1, name: 'أصحى', status: 'مكتمل', time: '7:30 ص', fails: 0, stars: 3 },
      { id: 2, name: 'أغسل أسناني', status: 'مكتمل', time: '7:45 ص', fails: 0, stars: 3 },
      { id: 3, name: 'الفطار', status: 'مكتمل', time: '8:10 ص', fails: 0, stars: 2 },
      { id: 4, name: 'أنشطتي اليومية', status: 'قيد التقدّم', time: '—', fails: 0, stars: 0 },
    ],
  },
  فيديوهاتي: {
    subtitle: 'الفيديوهات التعليمية التفاعلية والقصص الصوتية',
    summary: { completed: '2 / 3', avgTime: '4 د 15 ث', failedAttempts: 1, accuracy: '78%' },
    items: [
      { id: 1, name: 'الألوان والأشكال (ألوان بسيطة للأطفال)', status: 'مكتمل', time: '3 د 50 ث', fails: 0, stars: 3 },
      { id: 2, name: 'الحروف والأرقام (بالأغاني)', status: 'مكتمل', time: '4 د 40 ث', fails: 0, stars: 3 },
      { id: 3, name: 'قصة وسؤال: يوم في الحديقة', status: 'قيد التقدّم', time: '4 د 15 ث', fails: 1, stars: 1 },
    ],
  },
  قراءة: {
    subtitle: 'أنشطة القراءة والكتابة والفهم خطوة بخطوة',
    summary: { completed: '4 / 6', avgTime: '3 د 45 ث', failedAttempts: 3, accuracy: '76%' },
    items: [
      { id: 1, name: 'تتبع الحرف (حرف الألف)', status: 'مكتمل', time: '2 د 50 ث', fails: 0, stars: 3 },
      { id: 2, name: 'تركيب الكلمة (ترتيب الحروف)', status: 'مكتمل', time: '3 د 40 ث', fails: 1, stars: 2 },
      { id: 3, name: 'أكمل الكلمة (اختيار الحرف الناقص)', status: 'مكتمل', time: '3 د 15 ث', fails: 1, stars: 2 },
      { id: 4, name: 'معاني الجملة (الولد بيشرب مية)', status: 'مكتمل', time: '3 د 55 ث', fails: 0, stars: 3 },
      { id: 5, name: 'أسئلة سريعة (فهم الكلمات)', status: 'قيد التقدّم', time: '4 د 10 ث', fails: 1, stars: 1 },
      { id: 6, name: 'تعلّم قراءة: قصة سلمى والحديقة', status: 'قيد التقدّم', time: '4 د 40 ث', fails: 0, stars: 2 },
    ],
  },
  'مواقف اجتماعية': {
    subtitle: 'التدرّب على التصرف الهادئ ومقياس شدة المشاعر (1–4)',
    summary: { completed: '3 / 4', avgTime: '3 د 10 ث', failedAttempts: 1, accuracy: '82%' },
    items: [
      { id: 1, name: 'صاحبك بيتريق عليك قدام الناس', status: 'مكتمل', time: '3 د 25 ث', fails: 0, stars: 3 },
      { id: 2, name: 'مقياس المشاعر (تحديد الشعور)', status: 'مكتمل', time: '2 د 15 ث', fails: 0, stars: 3 },
      { id: 3, name: 'شدة الشعور (مقياس 1 إلى 4)', status: 'مكتمل', time: '3 د 10 ث', fails: 1, stars: 2 },
      { id: 4, name: 'التعامل مع التوتر عند الخلاف', status: 'قيد التقدّم', time: '—', fails: 0, stars: 0 },
    ],
  },
  'أتعلّم الصلاة': {
    subtitle: 'الوضوء وأركان الصلاة والتشهد وقصص دينية بالصوت والصورة',
    summary: { completed: '3 / 4', avgTime: '4 د 05 ث', failedAttempts: 1, accuracy: '89%' },
    items: [
      { id: 1, name: 'خطوات الوضوء (7 خطوات)', status: 'مكتمل', time: '4 د 20 ث', fails: 0, stars: 3 },
      { id: 2, name: 'أركان الصلاة (الفاتحة، الركوع، القيام، السجود، التشهد)', status: 'مكتمل', time: '5 د 10 ث', fails: 1, stars: 2 },
      { id: 3, name: 'مشغل التشهد (خطوات التشهد)', status: 'مكتمل', time: '3 د 15 ث', fails: 0, stars: 3 },
      { id: 4, name: 'قصة دينية: جيش الفيل (4 صفحات + سؤال)', status: 'قيد التقدّم', time: '3 د 35 ث', fails: 0, stars: 2 },
    ],
  },
  'ركن الهدوء': {
    subtitle: 'تمارين التنفس العميق (شهيق 4 ثواني / زفير 4 ثواني) والاسترخاء',
    summary: { completed: '2 / 2', avgTime: '4 د 30 ث', failedAttempts: 0, accuracy: '95%' },
    items: [
      { id: 1, name: 'تمرين التنفس (شهيق 4 ثواني / زفير 4 ثواني)', status: 'مكتمل', time: '4 د 00 ث', fails: 0, stars: 3 },
      { id: 2, name: 'جلسة الاسترخاء والهدوء بعد نشاط قوي', status: 'مكتمل', time: '5 د 00 ث', fails: 0, stars: 3 },
    ],
  },
  إنجازاتي: {
    subtitle: 'ملخص النجوم والأوسمة وتحدي اليوم داخل مسار 7–10 سنوات',
    summary: { completed: '3 / 4', avgTime: '—', failedAttempts: 0, accuracy: '90%' },
    items: [
      { id: 1, name: 'إنجازات الدروس (قراءة وفهم)', status: 'مكتمل', time: '—', fails: 0, stars: 3 },
      { id: 2, name: 'خطوات الصلاة والوضوء', status: 'مكتمل', time: '—', fails: 0, stars: 3 },
      { id: 3, name: 'ألعاب التركيز والذاكرة', status: 'مكتمل', time: '—', fails: 0, stars: 2 },
      { id: 4, name: 'تحدي اليوم', status: 'قيد التقدّم', time: '—', fails: 0, stars: 1 },
    ],
  },
}