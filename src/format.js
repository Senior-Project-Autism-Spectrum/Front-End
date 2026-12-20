// تنسيق الأرقام والتواريخ بالعربي
export const toAr = (n) => Number(n).toLocaleString("ar-EG");
export const fmtDate = (iso) => new Date(iso).toLocaleDateString("ar-EG", { day: "numeric", month: "short", year: "numeric" });
export const fmtDateTime = (iso) => new Date(iso).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
