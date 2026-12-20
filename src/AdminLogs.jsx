import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { fmtDateTime } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { EmptyState } from "../../components/admin/ui";

// سجل النظام: بيتكتب لوحده مع كل فعل. وفيه زرار إعادة ضبط البيانات التجريبية.
export default function AdminLogs() {
  const { logs, resetData } = useAdmin();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <div className="admin-row"><button className="admin-link" onClick={() => navigate("/admin")}><AdminIcon name="back" size={18} /> رجوع</button></div>
      <h1 className="admin-title">سجل النظام</h1>
      {logs.length === 0 ? <EmptyState icon="clock" title="السجل فاضي" /> : (
        <ul className="admin-list single">
          {logs.map((l) => <li key={l.id} className="admin-card admin-log"><span>{l.text}</span><small>{fmtDateTime(l.at)}</small></li>)}
        </ul>
      )}
      <button className="admin-btn soft admin-linkbtn" onClick={() => setConfirm(true)}>إعادة ضبط البيانات التجريبية</button>
      {confirm && <ConfirmDialog title="إعادة ضبط البيانات؟" message="هترجع كل المستخدمين والأنشطة والبلاغات والسجل للبيانات الأولية، وأي تعديلات هتتمسح." confirmLabel="إعادة الضبط"
        onConfirm={() => { resetData(); setConfirm(false); }} onCancel={() => setConfirm(false)} />}
    </>
  );
}
