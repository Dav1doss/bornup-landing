"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

export const SERVICES = [
  "Лендінг або\u00a0сайт",
  "Редизайн",
  "Новий продукт",
  "Мобільний застосунок",
  "UI/UX",
  "Аудит і\u00a0брендинг",
];

type Country = { code: string; name: string; dial: string; flag: string[]; mask: string };
/** Phone masks per country: each 9 is a digit. */
const COUNTRIES: Country[] = [
  { code: "UA", name: "Україна", dial: "+380", flag: ["#2f6fd6", "#f5cf3a"], mask: "(99) 999-99-99" },
  { code: "PL", name: "Польща", dial: "+48", flag: ["#ffffff", "#dc2f45"], mask: "999-999-999" },
  { code: "DE", name: "Німеччина", dial: "+49", flag: ["#111111", "#dd2c2c", "#f5c400"], mask: "9999 9999999" },
  { code: "CZ", name: "Чехія", dial: "+420", flag: ["#ffffff", "#d7141a"], mask: "999 999 999" },
  { code: "GB", name: "Велика Британія", dial: "+44", flag: ["#1f3a93", "#c8102e"], mask: "9999 999999" },
  { code: "US", name: "США", dial: "+1", flag: ["#b22234", "#ffffff", "#3c3b6e"], mask: "(999) 999-9999" },
];

const maskDigits = (c: Country) => c.mask.replace(/[^9]/g, "").length;

/** Puts the typed digits into the country mask, e.g. 501234567 → (50) 123-45-67. */
function format(raw: string, c: Country) {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("0") && c.code === "UA") d = d.slice(1); // people often type the leading 0
  d = d.slice(0, maskDigits(c));
  let out = "";
  let i = 0;
  for (const ch of c.mask) {
    if (i >= d.length) break;
    if (ch === "9") out += d[i++];
    else out += ch;
  }
  return out;
}

/** Small drawn flags (20×14). Accurate enough to recognise at this size. */
const FLAGS: Record<string, React.ReactNode> = {
  UA: (<><rect width="20" height="7" fill="#0057B7" /><rect y="7" width="20" height="7" fill="#FFD700" /></>),
  PL: (<><rect width="20" height="7" fill="#FFFFFF" /><rect y="7" width="20" height="7" fill="#DC143C" /></>),
  DE: (<><rect width="20" height="4.67" fill="#000000" /><rect y="4.67" width="20" height="4.67" fill="#DD0000" /><rect y="9.33" width="20" height="4.67" fill="#FFCE00" /></>),
  CZ: (<><rect width="20" height="7" fill="#FFFFFF" /><rect y="7" width="20" height="7" fill="#D7141A" /><path d="M0 0 10 7 0 14Z" fill="#11457E" /></>),
  GB: (
    <>
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0 20 14M20 0 0 14" stroke="#FFFFFF" strokeWidth="2.8" />
      <path d="M0 0 20 14M20 0 0 14" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M10 0v14M0 7h20" stroke="#FFFFFF" strokeWidth="4.2" />
      <path d="M10 0v14M0 7h20" stroke="#C8102E" strokeWidth="2.4" />
    </>
  ),
  US: (
    <>
      <rect width="20" height="14" fill="#FFFFFF" />
      {[0, 2, 4, 6, 8, 10, 12].map((y) => (<rect key={y} y={y * 1.077} width="20" height="1.077" fill="#B22234" />))}
      <rect width="9" height="7.54" fill="#3C3B6E" />
    </>
  ),
};

function Flag({ c }: { c: Country }) {
  return (
    <svg className="lf-flag" width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
      {FLAGS[c.code]}
    </svg>
  );
}

const Check = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

type Status = "idle" | "sending" | "sent" | "error";
type Errors = { name?: string; phone?: string; consent?: string };

export default function LeadForm({ align = "left", source, note = true }: { align?: "left" | "center"; source: string; note?: boolean }) {
  const uid = useId();
  const [services, setServices] = useState<string[]>([]) // nothing is chosen until the visitor picks a chip;
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [sendError, setSendError] = useState("");
  const [country, setCountry] = useState<Country>(COUNTRIES[0]);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hl, setHl] = useState(0);
  const phoneRef = useRef<HTMLInputElement>(null);
  const ccRef = useRef<HTMLDivElement>(null);
  const phoneDigits = phone.replace(/\D/g, "").length;
  const phoneOk = phoneDigits === maskDigits(country);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent) => {
      if (!ccRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  function pick(c: Country) {
    setCountry(c);
    setPhone((p) => format(p, c));
    setMenuOpen(false);
    requestAnimationFrame(() => phoneRef.current?.focus());
  }

  function onMenuKey(e: KeyboardEvent) {
    if (!menuOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setHl(COUNTRIES.indexOf(country));
        setMenuOpen(true);
      }
      return;
    }
    if (e.key === "Escape") setMenuOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHl((h) => (h + 1) % COUNTRIES.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHl((h) => (h - 1 + COUNTRIES.length) % COUNTRIES.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(COUNTRIES[hl]);
    } else if (/^\p{L}$/u.test(e.key)) {
      const i = COUNTRIES.findIndex((c) => c.name.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) setHl(i);
    }
  }

  // One service at a time: picking a chip replaces the previous choice.
  function toggle(s: string) {
    setServices((cur) => (cur[0] === s ? [] : [s]));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Errors = {};
    if (!name.trim()) errs.name = "Як до вас звертатися?";
    if (!phoneDigits) errs.phone = "Вкажіть номер телефону";
    else if (!phoneOk) errs.phone = "Номер закороткий";
    if (!consent) errs.consent = "Потрібна згода на обробку даних";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSendError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: `${country.dial} ${phone}`,
          email: String(fd.get("email") || "").trim(),
          services: services.map((s) => s.replace(/\u00a0/g, " ")),
          source,
          company: String(fd.get("company") || ""), // honeypot
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
    } catch {
      setStatus("error");
      setSendError("Не вдалося надіслати. Спробуйте ще раз або напишіть нам у Telegram.");
    }
  }

  if (status === "sent") {
    return (
      <div className="lf-done">
        <span className="lf-done__icon">
          <Check size={28} />
        </span>
        <p className="lf-done__title">Дякуємо, заявку отримали!</p>
        <p className="lf-done__text">Звʼяжемося з&nbsp;вами протягом робочого дня.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={`lf${align === "center" ? " lf--center" : ""}`}>
      <span className="lf-label lf-label--group">Що&nbsp;потрібно</span>
      <div className="lf-chips" role="radiogroup" aria-label="Що потрібно">
        {SERVICES.map((s) => (
          <button type="button" key={s} onClick={() => toggle(s)} role="radio" aria-checked={services.includes(s)} className={`lf-chip${services.includes(s) ? " is-on" : ""}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="lead-2col lf-row">
        <div className={`lf-field${errors.name ? " is-error" : ""}`}>
          <label className="lf-label" htmlFor={`lf-name-${uid}`}>
            Імʼя<i>*</i>
          </label>
          <div className="lf-box">
            <input
              id={`lf-name-${uid}`}
              name="name"
              autoComplete="name"
              placeholder="Як до вас звертатися"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((x) => ({ ...x, name: undefined }));
              }}
              aria-invalid={!!errors.name}
            />
          </div>
          {errors.name && (
            <span className="lf-msg" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className={`lf-field${errors.phone ? " is-error" : ""}${phoneOk ? " is-valid" : ""}`}>
          <label className="lf-label" htmlFor={`lf-phone-${uid}`}>
            Телефон<i>*</i>
          </label>
          <div className={`lf-box lf-box--phone${menuOpen ? " is-open" : ""}`} ref={ccRef}>
            <button
              type="button"
              className="lf-cc"
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              aria-label={`Код країни: ${country.name}, ${country.dial}`}
              onClick={() => {
                setHl(COUNTRIES.indexOf(country));
                setMenuOpen((v) => !v);
              }}
              onKeyDown={onMenuKey}
            >
              <Flag c={country} />
              <span>{country.dial}</span>
              <svg className="lf-cc__chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <input
              id={`lf-phone-${uid}`}
              ref={phoneRef}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={format("501234567890", country)}
              value={phone}
              onChange={(e) => {
                setPhone(format(e.target.value, country));
                if (errors.phone) setErrors((x) => ({ ...x, phone: undefined }));
              }}
              aria-invalid={!!errors.phone}
            />
            {phoneOk && (
              <span className="lf-ok" aria-hidden="true">
                <Check size={11} />
              </span>
            )}
            {menuOpen && (
              <ul className="lf-menu" role="listbox" aria-label="Код країни">
                {COUNTRIES.map((c, i) => (
                  <li
                    key={c.code}
                    role="option"
                    aria-selected={c.code === country.code}
                    className={`${c.code === country.code ? "is-on" : ""}${i === hl ? " is-hl" : ""}`}
                    onMouseEnter={() => setHl(i)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      pick(c);
                    }}
                  >
                    <Flag c={c} />
                    {c.name}
                    <span className="lf-menu__dial">{c.dial}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {errors.phone && (
            <span className="lf-msg" role="alert">
              {errors.phone}
            </span>
          )}
        </div>
      </div>

      <div className="lf-field lf-field--email">
        <label className="lf-label" htmlFor={`lf-email-${uid}`}>
          Email <em>(необовʼязково)</em>
        </label>
        <div className="lf-box">
          <input id={`lf-email-${uid}`} name="email" type="email" autoComplete="email" placeholder="name@company.com" />
        </div>
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="lf-hp" />

      <label className={`lf-consent${consent ? " is-on" : ""}${errors.consent ? " is-error" : ""}`}>
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setErrors((x) => ({ ...x, consent: undefined }));
          }}
        />
        <span className="lf-consent__box" aria-hidden="true">
          <Check />
        </span>
        <span>
          Даю згоду на&nbsp;<a href="/privacy">обробку персональних даних</a>
        </span>
      </label>
      {(errors.consent || sendError) && (
        <p className="lf-msg lf-msg--form" role="alert">
          {errors.consent || sendError}
        </p>
      )}

      <div className="lf-submit">
        <button type="submit" disabled={status === "sending"} className={`btn-lime-pill${status === "sending" ? " is-loading" : ""}`}>
          <span>{status === "sending" ? "Надсилаємо…" : "Обговорити проєкт"}</span>
          <span className="btn-dot" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </button>
        {note && (
          <span className="lf-note">
            Відповімо протягом робочого дня · <i>*</i> обовʼязкові поля
          </span>
        )}
      </div>
    </form>
  );
}
