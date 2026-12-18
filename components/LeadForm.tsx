"use client";

import { useState, type CSSProperties, type FormEvent } from "react";

const F = "'Montserrat', 'Onest', sans-serif";

export const SERVICES = [
  "Лендінг або\u00a0сайт",
  "Редизайн",
  "Новий продукт",
  "Мобільний застосунок",
  "UI/UX",
  "Аудит і\u00a0брендинг",
];

const label: CSSProperties = { display: "block", marginBottom: 8, fontFamily: F, fontSize: 14, fontWeight: 600, color: "#e6e8df" };
const field: CSSProperties = {
  display: "block", width: "100%", height: 58, boxSizing: "border-box", padding: "0 20px", borderRadius: 16,
  background: "rgba(10,14,10,.35)", border: "1px solid rgba(255,255,255,.14)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.04)",
  fontFamily: F, fontSize: 15, fontWeight: 500, color: "#ffffff", outline: "none",
};
const chipBase: CSSProperties = {
  display: "inline-flex", height: 44, alignItems: "center", padding: "0 18px", borderRadius: 999, fontFamily: F, fontSize: 14,
  fontWeight: 600, color: "#ffffff", cursor: "pointer", transition: "background .2s, border-color .2s, box-shadow .2s",
};
const chipOn: CSSProperties = {
  ...chipBase, background: "rgba(255,255,255,.22)", border: "1px solid rgba(255,255,255,.5)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), 0 8px 22px rgba(0,0,0,.25)", backdropFilter: "blur(10px)",
};
const chipOff: CSSProperties = { ...chipBase, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.16)" };
const star = <span style={{ color: "#D2F53F", marginLeft: 3 }}>*</span>;

type Status = "idle" | "sending" | "sent" | "error";

export default function LeadForm({ align = "left", source }: { align?: "left" | "center"; source: string }) {
  const [services, setServices] = useState<string[]>([SERVICES[0]]);
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const center = align === "center";

  function toggle(s: string) {
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    if (!name || !phone) return setError("Заповніть імʼя і телефон.");
    if (!consent) return setError("Потрібна згода на обробку персональних даних.");
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, email: String(fd.get("email") || "").trim(),
          services: services.map((s) => s.replace(/\u00a0/g, " ")), source,
          company: String(fd.get("company") || ""), // honeypot
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("Не вдалося надіслати. Спробуйте ще раз або напишіть нам у Telegram.");
    }
  }

  if (status === "sent") {
    return (
      <div style={{ textAlign: "center", padding: "40px 0 12px" }}>
        <span style={{ display: "inline-flex", width: 64, height: 64, borderRadius: 20, background: "#D2F53F", alignItems: "center", justifyContent: "center" }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <p style={{ margin: "20px 0 6px", fontFamily: F, fontSize: 22, fontWeight: 800, color: "#fff" }}>Дякуємо, заявку отримали!</p>
        <p style={{ margin: 0, fontFamily: F, fontSize: 15, lineHeight: "23px", color: "#b9bdb3" }}>Звʼяжемося з&nbsp;вами протягом робочого дня.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <span style={{ ...label, marginBottom: 12, textAlign: center ? "center" : "left" }}>Що&nbsp;потрібно</span>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", gap: 10 }}>
        {SERVICES.map((s) => (
          <button type="button" key={s} onClick={() => toggle(s)} aria-pressed={services.includes(s)} style={services.includes(s) ? chipOn : chipOff}>
            {s}
          </button>
        ))}
      </div>
      <div className="lead-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <label style={{ display: "block", marginTop: 18 }}>
          <span style={label}>Імʼя{star}</span>
          <input className="lead-input" name="name" required autoComplete="name" placeholder="Як до вас звертатися" style={field} />
        </label>
        <label style={{ display: "block", marginTop: 18 }}>
          <span style={label}>Телефон{star}</span>
          <input className="lead-input" name="phone" required type="tel" autoComplete="tel" placeholder="+380 50 123 45 67" style={field} />
        </label>
      </div>
      <label style={{ display: "block", marginTop: 18 }}>
        <span style={label}>Email <span style={{ fontWeight: 500, color: "#7f857a" }}>(необовʼязково)</span></span>
        <input className="lead-input" name="email" type="email" autoComplete="email" placeholder="name@company.com" style={field} />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      <label style={{ display: "flex", alignItems: "center", justifyContent: center ? "center" : "flex-start", gap: 12, marginTop: 22, cursor: "pointer" }}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ position: "absolute", opacity: 0, width: 1, height: 1 }} />
        <span aria-hidden="true" style={{ flex: "none", width: 22, height: 22, borderRadius: 7, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", background: consent ? "#D2F53F" : "transparent", border: consent ? "none" : "1.5px solid rgba(255,255,255,.35)", boxShadow: consent ? "0 4px 12px rgba(210,245,63,.25)" : "none" }}>
          {consent && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          )}
        </span>
        <span style={{ fontFamily: F, fontSize: 13.5, lineHeight: "20px", fontWeight: 500, color: "#b9bdb3" }}>
          Даю згоду на&nbsp;
          <a href="/privacy" style={{ color: "#ffffff", textDecoration: "underline", textUnderlineOffset: 3, textDecorationColor: "rgba(255,255,255,.35)" }}>обробку персональних даних</a>
        </span>
      </label>
      {error && <p role="alert" style={{ margin: "14px 0 0", fontFamily: F, fontSize: 13.5, color: "#ffb4a6", textAlign: center ? "center" : "left" }}>{error}</p>}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginTop: 22 }}>
        <button type="submit" disabled={status === "sending"} className="btn-lime" style={{ display: "inline-flex", alignItems: "center", gap: 16, height: 52, boxSizing: "border-box", padding: "0 8px 0 24px", borderRadius: 999, border: "none", cursor: "pointer", fontFamily: F, fontSize: 16, fontWeight: 600, whiteSpace: "nowrap", background: "#D2F53F", color: "#121611", opacity: status === "sending" ? 0.7 : 1 }}>
          <span>{status === "sending" ? "Надсилаємо…" : "Обговорити проєкт"}</span>
          <span aria-hidden="true" style={{ flex: "none", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121611", color: "#ffffff" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
          </span>
        </button>
        <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19px", fontWeight: 500, color: "#8d9188", textAlign: "center" }}>
          Відповімо протягом робочого дня · <span style={{ color: "#D2F53F" }}>*</span> обовʼязкові поля
        </span>
      </div>
    </form>
  );
}
