import AdminIcon from "./AdminIcon";

export function Badge({ children, tone = "neutral", className = "" }) {
  return <span className={`adm-badge ${tone} ${className}`.trim()}>{children}</span>;
}
export function EmptyState({ icon = "inbox", title = "لا توجد بيانات", hint = "جرّبي تغيير البحث أو الفلاتر." }) {
  return <div className="adm-empty"><span className="adm-empty-icon"><AdminIcon name={icon} size={25} /></span><strong>{title}</strong>{hint && <p>{hint}</p>}</div>;
}
export function Loading({ label = "جارٍ تحميل البيانات..." }) {
  return <div className="adm-loading" role="status"><span className="adm-spinner" />{label}</div>;
}
