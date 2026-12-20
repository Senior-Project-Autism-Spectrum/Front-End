import AdminIcon from "./AdminIcon";

// قطع صغيرة مشتركة: شارة، حالة فاضية، تحميل
export const Badge = ({ tone = "neutral", children }) => <span className={`admin-badge ${tone}`}>{children}</span>;

export function EmptyState({ icon = "inbox", title, hint, children }) {
  return (
    <div className="admin-empty">
      <span className="admin-empty-i"><AdminIcon name={icon} size={28} /></span>
      <strong>{title}</strong>
      {hint && <p>{hint}</p>}
      {children}
    </div>
  );
}

export function Loading() {
  return (
    <div className="admin-loading" role="status" aria-live="polite" aria-label="جاري التحميل">
      <div className="admin-skel w40" /><div className="admin-skel h80" /><div className="admin-skel h80" /><div className="admin-skel h80" />
    </div>
  );
}
