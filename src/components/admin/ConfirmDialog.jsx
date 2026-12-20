import { useEffect, useRef } from "react";
export default function ConfirmDialog({ title, message, confirmLabel = "تأكيد", tone = "danger", onConfirm, onCancel, extra = null }) {
  const cancelRef = useRef(null);
  useEffect(() => {
    cancelRef.current?.focus();
    const handleKey = (event) => { if (event.key === "Escape") onCancel(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onCancel]);
  return <div className="adm-overlay" onClick={onCancel}><section className="adm-dialog adm-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-dialog-title" aria-describedby="confirm-dialog-message" onClick={(event) => event.stopPropagation()}>
    <h2 id="confirm-dialog-title">{title}</h2><p id="confirm-dialog-message">{message}</p>{extra}<div className="adm-confirm-actions"><button className={`adm-btn ${tone}`} onClick={onConfirm}>{confirmLabel}</button><button className="adm-btn soft" onClick={onCancel} ref={cancelRef}>إلغاء</button></div>
  </section></div>;
}
