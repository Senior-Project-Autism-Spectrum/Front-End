import { useEffect, useRef } from "react";

// نافذة تأكيد عامة (الحذف وإعادة الضبط). Escape بيلغيها، والتركيز بيبدأ على "إلغاء".
export default function ConfirmDialog({ title, message, confirmLabel = "تأكيد", tone = "danger", onConfirm, onCancel }) {
  const cancelRef = useRef(null);
  useEffect(() => {
    cancelRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);
  return (
    <div className="admin-overlay" onClick={onCancel}>
      <div className="admin-dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg-t" aria-describedby="dlg-m" onClick={(e) => e.stopPropagation()}>
        <h2 id="dlg-t">{title}</h2>
        <p id="dlg-m">{message}</p>
        <button className={`admin-btn ${tone}`} onClick={onConfirm}>{confirmLabel}</button>
        <button className="admin-btn soft" onClick={onCancel} ref={cancelRef}>إلغاء</button>
      </div>
    </div>
  );
}
