import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { TICKET_STATUS } from "../../utils/format";

export default function AdminTicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, addReply, setTicketStatus } = useAdmin();
  const [text, setText] = useState("");
  const ticket = tickets.find((t) => t.id === Number(id));

  if (!ticket) return <p className="adm-hint">البلاغ غير موجود</p>;

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addReply(ticket.id, text.trim());
    setText("");
  };

  return (
    <>
      <div className="adm-row"><button className="adm-link" onClick={() => navigate("/admin/support")}>→ رجوع</button></div>
      <section className="adm-card">
        <div className="adm-row between">
          <h1 className="adm-h2">{ticket.title}</h1>
          <span className={`adm-badge ${ticket.status}`}>{TICKET_STATUS[ticket.status]}</span>
        </div>
        <p className="adm-meta">{ticket.from} ({ticket.role}) · {ticket.date}</p>
        <p>{ticket.description}</p>
      </section>

      {ticket.replies.length > 0 && (
        <section className="adm-thread" aria-label="الردود">
          {ticket.replies.map((r) => (
            <div key={r.id} className="adm-reply">
              <strong>{r.from}</strong><small>{r.at}</small>
              <p>{r.text}</p>
            </div>
          ))}
        </section>
      )}

      {ticket.status !== "closed" ? (
        <form className="adm-form" onSubmit={send}>
          <label>الرد على المستخدم
            <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <button className="adm-btn primary" type="submit">إرسال الرد</button>
          {ticket.status === "open" && (
            <button className="adm-btn soft" type="button" onClick={() => setTicketStatus(ticket.id, "progress")}>قيد المعالجة</button>
          )}
          <button className="adm-btn soft" type="button" onClick={() => setTicketStatus(ticket.id, "closed")}>إغلاق البلاغ</button>
        </form>
      ) : (
        <button className="adm-btn soft" onClick={() => setTicketStatus(ticket.id, "open")}>إعادة فتح البلاغ</button>
      )}
    </>
  );
}
