import { waLink, mailLink } from "@/lib/util";
// "Register / enquire" choice: WhatsApp or Email (plus an online link if the event has one)
export default function Reach({ label, subject, message, link, center = true }) {
  return (
    <div style={{ textAlign: center ? "center" : "left" }}>
      <p className="kick" style={{ margin: "0 0 10px" }}>{label} — choose how</p>
      <div className="btns" style={{ justifyContent: center ? "center" : "flex-start", marginTop: 0 }}>
        {link && <a className="btn" target="_blank" rel="noreferrer" href={link}>{label} online</a>}
        <a className="btn" target="_blank" rel="noreferrer" href={waLink(message)}>WhatsApp</a>
        <a className="btn2" href={mailLink(subject, message)}>Email</a>
      </div>
    </div>
  );
}
