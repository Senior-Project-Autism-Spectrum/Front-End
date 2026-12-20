import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { fmtDateTime, toAr, normalizeArabic, TICKET_PRIORITY, TICKET_STATUS, PRIORITY_TONE, STATUS_TONE, QUICK_REPLIES, ROLE_LABELS } from "../../utils/format";
import AdminIcon from "../../components/admin/AdminIcon";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { Badge, EmptyState } from "../../components/admin/ui";

const STATUS_FILTERS = [["all", "كل الحالات"], ["open", "مفتوحة"], ["progress", "قيد المعالجة"], ["closed", "مغلقة"]];
const REPORTER_LABELS = { all: "كل المُبلّغين", parent: "ولي أمر", specialist: "أخصائي", child: "طفل" };

export default function AdminSupport() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, userById, markTicketRead, addReply, addInternalNote, setTicketStatus } = useAdmin();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [reporter, setReporter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [reply, setReply] = useState("");
  const [note, setNote] = useState("");
  const [composeMode, setComposeMode] = useState("reply");
  const [confirmClose, setConfirmClose] = useState(false);
  const selectedId = id ? Number(id) : null;
  const selected = tickets.find((ticket) => ticket.id === selectedId) || null;

  useEffect(() => {
    if (selected) markTicketRead(selected.id);
  }, [selected?.id, selected?.unread, markTicketRead]);

  const shown = useMemo(() => {
    const q = normalizeArabic(query);
    return [...tickets].filter((ticket) => {
      const user = userById(ticket.userId);
      const name = normalizeArabic(`${ticket.from || ""} ${user?.name || ""}`);
      const matchQuery = !q || name.includes(q) || normalizeArabic(ticket.title).includes(q) || String(ticket.id).includes(q);
      const type = ticket.reporterType || (ticket.role === "أخصائي" ? "specialist" : ticket.role === "طفل" ? "child" : "parent");
      return matchQuery && (status === "all" || ticket.status === status) && (priority === "all" || ticket.priority === priority) && (reporter === "all" || type === reporter);
    }).sort((a, b) => sort === "priority" ? ({ high: 3, medium: 2, low: 1 }[b.priority] || 0) - ({ high: 3, medium: 2, low: 1 }[a.priority] || 0) || new Date(b.date) - new Date(a.date) : new Date(b.date) - new Date(a.date));
  }, [tickets, query, status, priority, reporter, sort, userById]);

  const sendReply = (event) => {
    event.preventDefault();
    if (!reply.trim() || !selected || selected.status === "closed") return;
    if (addReply(selected.id, reply)) setReply("");
  };
  const saveNote = (event) => {
    event.preventDefault();
    if (!note.trim() || !selected) return;
    if (addInternalNote(selected.id, note)) setNote("");
  };
  const chooseTicket = (ticket) => navigate(`/admin/support/${ticket.id}`);
  const changeStatus = (next) => {
    if (!selected) return;
    setTicketStatus(selected.id, next);
    setConfirmClose(false);
  };

  return <>
    <div className="adm-page-heading"><div><p className="adm-eyebrow">متابعة البلاغات والطلبات</p><h1 className="adm-title">الدعم الفني</h1><p className="adm-subtitle">ابحثي عن التذاكر وتابعي الردود والحالة من نفس الشاشة.</p></div><Badge tone="info">{toAr(tickets.filter((t) => t.status !== "closed").length)} تذكرة مفتوحة</Badge></div>
    <section className={`adm-support-layout${selected ? " has-selection" : ""}`}>
      <div className={`adm-support-list-panel${selected ? " mobile-hidden" : ""}`}>
        <label className="adm-search-wrap"><AdminIcon name="search" size={18} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="بحث بالاسم أو رقم التذكرة أو العنوان" aria-label="بحث بالاسم أو رقم التذكرة أو العنوان" /></label>
        <div className="adm-filter-grid">
          <label><span>الحالة</span><select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="فلترة حسب حالة التذكرة">{STATUS_FILTERS.map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></label>
          <label><span>الأولوية</span><select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="فلترة حسب الأولوية"><option value="all">كل الأولويات</option>{Object.entries(TICKET_PRIORITY).map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></label>
          <label><span>نوع المُبلّغ</span><select value={reporter} onChange={(e) => setReporter(e.target.value)} aria-label="فلترة حسب نوع المبلغ">{Object.entries(REPORTER_LABELS).map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></label>
          <label><span>الترتيب</span><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="ترتيب التذاكر"><option value="newest">الأحدث أولًا</option><option value="priority">الأعلى أولوية</option></select></label>
        </div>
        <div className="adm-results-line"><span>نتائج البحث</span><strong>{toAr(shown.length)} من {toAr(tickets.length)}</strong></div>
        {shown.length === 0 ? <EmptyState icon="inbox" title="لا توجد تذاكر مطابقة" hint="جرّبي تعديل كلمات البحث أو الفلاتر." /> : <ul className="adm-ticket-list">
          {shown.map((ticket) => {
            const user = userById(ticket.userId);
            const type = ticket.reporterType || (ticket.role === "أخصائي" ? "specialist" : ticket.role === "طفل" ? "child" : "parent");
            return <li key={ticket.id}><button className={`adm-ticket-item${selectedId === ticket.id ? " selected" : ""}${ticket.unread ? " unread" : ""}`} onClick={() => chooseTicket(ticket)} aria-pressed={selectedId === ticket.id}>
              <span className="adm-ticket-avatar">{(ticket.from || user?.name || "؟").trim().charAt(0)}</span>
              <span className="adm-ticket-item-main"><span className="adm-ticket-title-row"><strong>{ticket.title}</strong>{ticket.unread && <i className="adm-unread-dot" aria-label="غير مقروءة" />}</span><small>#{toAr(ticket.id)} · {ticket.from || user?.name || "مستخدم"}</small><small>{fmtDateTime(ticket.date)}</small><span className="adm-ticket-badges"><Badge tone={STATUS_TONE[ticket.status]}>{TICKET_STATUS[ticket.status]}</Badge><Badge tone={PRIORITY_TONE[ticket.priority || "medium"]}>{TICKET_PRIORITY[ticket.priority || "medium"]}</Badge><Badge tone="neutral">{ROLE_LABELS[type] || type}</Badge></span></span>
            </button></li>;
          })}
        </ul>}
      </div>
      <div className={`adm-ticket-detail-panel${!selected ? " detail-empty" : ""}${selected && !id ? " mobile-hidden" : ""}`}>
        {!selected ? <EmptyState icon="message" title="اختاري تذكرة لعرض تفاصيلها" hint="هتظهر هنا بيانات المُبلّغ والمحادثة والملاحظات الداخلية." /> : <>
          <div className="adm-detail-top"><button className="adm-back-mobile" onClick={() => navigate("/admin/support")} aria-label="العودة لقائمة التذاكر"><AdminIcon name="back" size={18} /> كل التذاكر</button><div className="adm-detail-heading"><div><p className="adm-eyebrow">تذكرة رقم #{toAr(selected.id)}</p><h2>{selected.title}</h2></div><Badge tone={STATUS_TONE[selected.status]}>{TICKET_STATUS[selected.status]}</Badge></div>
            <p className="adm-detail-meta">{selected.from} · {ROLE_LABELS[selected.reporterType] || selected.role || "مستخدم"} · {fmtDateTime(selected.date)}</p>
            <div className="adm-detail-tags"><Badge tone={PRIORITY_TONE[selected.priority || "medium"]}>الأولوية: {TICKET_PRIORITY[selected.priority || "medium"]}</Badge><Badge tone="neutral">{toAr(selected.replies.length)} ردود</Badge></div>
          </div>
          <div className="adm-ticket-description"><h3>وصف المشكلة</h3><p>{selected.description || "لم يضف المُبلّغ وصفًا."}</p></div>
          <div className="adm-ticket-status-actions"><label>تغيير الحالة<select value={selected.status} onChange={(e) => e.target.value === "closed" ? setConfirmClose(true) : changeStatus(e.target.value)} aria-label="تغيير حالة التذكرة"><option value="open">مفتوحة</option><option value="progress">قيد المعالجة</option><option value="closed">مغلقة</option></select></label>{selected.status === "closed" && <button className="adm-btn soft" onClick={() => changeStatus("open")}>إعادة فتح التذكرة</button>}</div>
          <div className="adm-conversation"><h3>المحادثة</h3>{selected.replies.length === 0 ? <p className="adm-inline-empty">لا توجد ردود حتى الآن.</p> : selected.replies.map((item) => <article className="adm-reply" key={item.id}><div><strong>{item.from}</strong><small>{fmtDateTime(item.at)}</small></div><p>{item.text}</p></article>)}</div>
          {selected.status !== "closed" && <div className="adm-compose"><div className="adm-compose-tabs" role="tablist" aria-label="نوع الرسالة"><button type="button" role="tab" aria-selected={composeMode === "reply"} className={composeMode === "reply" ? "active" : ""} onClick={() => setComposeMode("reply")}>رد للمُبلّغ</button><button type="button" role="tab" aria-selected={composeMode === "note"} className={composeMode === "note" ? "active" : ""} onClick={() => setComposeMode("note")}>ملاحظة داخلية للأدمن</button></div>
            {composeMode === "reply" ? <form onSubmit={sendReply} className="adm-compose-form"><label className="sr-only" htmlFor="ticket-reply">اكتبي الرد للمُبلّغ</label><textarea id="ticket-reply" rows={3} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="اكتبي ردًا واضحًا ولطيفًا..." required maxLength={2000} /><div className="adm-quick-replies">{QUICK_REPLIES.map((item) => <button key={item} type="button" onClick={() => setReply(item)}>{item}</button>)}</div><button className="adm-btn primary" type="submit" disabled={!reply.trim()}><AdminIcon name="message" size={17} /> إرسال الرد</button></form> : <form onSubmit={saveNote} className="adm-compose-form"><p className="adm-note-warning"><AdminIcon name="alert" size={16} /> هذه الملاحظة داخلية ولن تُضاف إلى ردود المُبلّغ.</p><label className="sr-only" htmlFor="ticket-note">ملاحظة داخلية</label><textarea id="ticket-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="اكتبي ملاحظة لفريق الإدارة..." required maxLength={2000} /><button className="adm-btn primary" type="submit" disabled={!note.trim()}><AdminIcon name="save" size={17} /> حفظ الملاحظة</button></form>}</div>}
          {(selected.internalNotes || []).length > 0 && <div className="adm-internal-notes"><h3>الملاحظات الداخلية <Badge tone="warning">للأدمن فقط</Badge></h3>{selected.internalNotes.map((item) => <article key={item.id}><strong>{item.by || "مدير النظام"}</strong><small>{fmtDateTime(item.at)}</small><p>{item.text}</p></article>)}</div>}
        </>}
      </div>
    </section>
    {confirmClose && <ConfirmDialog title="إغلاق التذكرة؟" message="بعد الإغلاق لن تتمكني من إرسال رد جديد حتى تعيدي فتحها. هل تريدين المتابعة؟" confirmLabel="إغلاق التذكرة" onConfirm={() => changeStatus("closed")} onCancel={() => setConfirmClose(false)} />}
  </>;
}
