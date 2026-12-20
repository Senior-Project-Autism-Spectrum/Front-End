import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { QUICK_REPLIES, ROLES, ROLE_TONE, TICKET_STATUS, TICKET_TONE } from "../../data/adminOptions";
import { fmtDate, fmtDateTime } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import { Badge } from "../../components/admin/ui";

// تفاصيل البلاغ: الرد بيتحفظ ويظهر، والحالة بتتحول من مفتوح لقيد المعالجة مع أول رد، والإغلاق بزرار
export default function AdminTicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, userById, addReply, setTicketStatus } = useAdmin();
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const ticket = tickets.find((t) => t.id === Number(id));
  if (!ticket) return <><button className="admin-link" onClick={() => navigate("/admin/support")}><AdminIcon name="back" size={18} /> رجوع</button><p className="admin-hint">البلاغ غير موجود</p></>;

  const sender = userById(ticket.userId);
  const quick = QUICK_REPLIES[sender?.role] ?? [];

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return setError("اكتبي نص الرد قبل الإرسال");
    addReply(ticket.id, text.trim()); setText(""); setError("");
  };

  return (
    <>
      <div className="admin-row"><button className="admin-link" onClick={() => navigate("/admin/support")}><AdminIcon name="back" size={18} /> رجوع</button></div>
      <section className="admin-card">
        <div className="admin-row between">
          <h1 className="admin-h2">{ticket.title}</h1>
          <Badge tone={TICKET_TONE[ticket.status]}>{TICKET_STATUS[ticket.status]}</Badge>
        </div>
        <p className="admin-meta">
          {sender?.name} <Badge tone={ROLE_TONE[sender?.role]}>{ROLES[sender?.role]}</Badge> · {fmtDate(ticket.date)}
          {sender?.email && <> · <bdi dir="ltr">{sender.email}</bdi></>}
        </p>
        <p>{ticket.description}</p>
      </section>

      {ticket.replies.length > 0 && (
        <section className="admin-thread" aria-label="الردود">
          {ticket.replies.map((r) => (
            <div key={r.id} className="admin-reply"><strong>{r.from}</strong><small>{fmtDateTime(r.at)}</small><p>{r.text}</p></div>
          ))}
        </section>
      )}

      {ticket.status !== "closed" ? (
        <form className="admin-form" onSubmit={send} noValidate>
          {quick.length > 0 && <div className="admin-chips" aria-label="ردود سريعة">{quick.map((q) => <button type="button" key={q} className="admin-chip" onClick={() => { setText(q); setError(""); }}>{q}</button>)}</div>}
          <label>الرد على {ROLES[sender?.role] ?? "المستخدم"}
            <textarea rows={4} value={text} onChange={(e) => { setText(e.target.value); setError(""); }} aria-invalid={!!error} aria-describedby="e-reply" />
            {error && <span id="e-reply" className="admin-error" role="alert">{error}</span>}
          </label>
          <button className="admin-btn primary" type="submit">إرسال الرد</button>
          {ticket.status === "open" && <button className="admin-btn soft" type="button" onClick={() => setTicketStatus(ticket.id, "progress")}>تحويل لقيد المعالجة</button>}
          <button className="admin-btn soft" type="button" onClick={() => setTicketStatus(ticket.id, "closed")}>إغلاق البلاغ</button>
        </form>
      ) : <button className="admin-btn soft" onClick={() => setTicketStatus(ticket.id, "open")}>إعادة فتح البلاغ</button>}
    </>
  );
}
