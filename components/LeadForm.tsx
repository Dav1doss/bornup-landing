"use client";

import { useT } from "@/components/LangProvider";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

export const SERVICES = [
  "Лендінг або\u00a0сайт",
  "Редизайн",
  "Новий продукт",
  "Мобільний застосунок",
  "UI/UX",
  "Аудит і\u00a0брендинг",
];

type Country = { code: string; name: string; dial: string; mask: string };
/** Phone masks per country: each 9 is a digit. */
const COUNTRIES: Country[] = [
  { code: "UA", name: "Україна", dial: "+380", mask: "(99) 999-99-99" },
  { code: "PL", name: "Польща", dial: "+48", mask: "999-999-999" },
  { code: "GE", name: "Грузія", dial: "+995", mask: "999 99 99 99" },
  { code: "ES", name: "Іспанія", dial: "+34", mask: "999 99 99 99" },
  { code: "FR", name: "Франція", dial: "+33", mask: "9 99 99 99 99" },
  { code: "US", name: "США", dial: "+1", mask: "(999) 999-9999" },
  { code: "GB", name: "Великобританія", dial: "+44", mask: "9999 999999" },
  { code: "MD", name: "Молдова", dial: "+373", mask: "999 99 999" },
  { code: "RO", name: "Румунія", dial: "+40", mask: "999 999 999" },
  { code: "DE", name: "Німеччина", dial: "+49", mask: "9999 9999999" },
  { code: "IT", name: "Італія", dial: "+39", mask: "999 999 9999" },
  { code: "NL", name: "Нідерланди", dial: "+31", mask: "9 99999999" },
];

/** The Polish and German versions start with the local phone code. */
const HOME_COUNTRY: Partial<Record<string, string>> = { pl: "PL", de: "DE" };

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
  GE: (
    <>
      <rect width="20" height="14" fill="#FFFFFF" />
      <path d="M10 0v14M0 7h20" stroke="#FF0000" strokeWidth="2.4" />
      <path d="M5 2.2v3.2M3.4 3.8h3.2M15 2.2v3.2M13.4 3.8h3.2M5 8.6v3.2M3.4 10.2h3.2M15 8.6v3.2M13.4 10.2h3.2" stroke="#FF0000" strokeWidth="1" />
    </>
  ),
  ES: (<><rect width="20" height="14" fill="#AA151B" /><rect y="3.5" width="20" height="7" fill="#F1BF00" /></>),
  FR: (<><rect width="6.67" height="14" fill="#002654" /><rect x="6.67" width="6.67" height="14" fill="#FFFFFF" /><rect x="13.33" width="6.67" height="14" fill="#CE1126" /></>),
  MD: (<><rect width="6.67" height="14" fill="#0046AE" /><rect x="6.67" width="6.67" height="14" fill="#FFD200" /><rect x="13.33" width="6.67" height="14" fill="#CC092F" /><rect x="8.9" y="4.6" width="2.2" height="4.8" rx="1" fill="#A77B3B" /></>),
  RO: (<><rect width="6.67" height="14" fill="#002B7F" /><rect x="6.67" width="6.67" height="14" fill="#FCD116" /><rect x="13.33" width="6.67" height="14" fill="#CE1126" /></>),
  IT: (<><rect width="6.67" height="14" fill="#009246" /><rect x="6.67" width="6.67" height="14" fill="#FFFFFF" /><rect x="13.33" width="6.67" height="14" fill="#CE2B37" /></>),
  NL: (<><rect width="20" height="4.67" fill="#AE1C28" /><rect y="4.67" width="20" height="4.67" fill="#FFFFFF" /><rect y="9.33" width="20" height="4.67" fill="#21468B" /></>),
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
type Errors = { services?: string; name?: string; phone?: string; consent?: string };

export default function LeadForm({ align = "left", source }: { align?: "left" | "center"; source: string; note?: boolean }) {
  const t = useT();
  const uid = useId();
  const [services, setServices] = useState<string[]>([]) // nothing is chosen until the visitor picks a chip;
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [sendError, setSendError] = useState("");
  const [country, setCountry] = useState<Country>(() => COUNTRIES.find((c) => c.code === HOME_COUNTRY[t.lang]) ?? COUNTRIES[0]);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hl, setHl] = useState(0);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const q = query.trim().toLowerCase().replace(/^\+/, "");
  const list = q ? COUNTRIES.filter((c) => t(c.name).toLowerCase().includes(q) || c.dial.slice(1).startsWith(q)) : COUNTRIES;
  const phoneRef = useRef<HTMLInputElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (!menuOpen) setQuery("");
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
    if (e.key === "Escape") {
      e.preventDefault();
      setMenuOpen(false);
      ccRef.current?.querySelector<HTMLButtonElement>(".lf-cc")?.focus();
    } else if (e.key === "Tab") setMenuOpen(false);
    else if (!list.length) return;
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHl((h) => (h + 1) % list.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHl((h) => (h - 1 + list.length) % list.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(list[Math.min(hl, list.length - 1)]);
    }
  }

  // One service at a time: picking a chip replaces the previous choice.
  function toggle(s: string) {
    setServices((cur) => (cur[0] === s ? [] : [s]));
    if (errors.services) setErrors((x) => ({ ...x, services: undefined }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Errors = {};
    if (!services.length) errs.services = t("Оберіть, що потрібно зробити");
    if (!name.trim()) errs.name = t("Як до вас звертатися?");
    if (!phoneDigits) errs.phone = t("Вкажіть номер телефону");
    else if (!phoneOk) errs.phone = t("Номер закороткий");
    if (!consent) errs.consent = t("Потрібна згода на обробку даних");
    setErrors(errs);
    if (Object.keys(errs).length) {
      // The chips sit at the top of the form, so on phones they can be off screen.
      // Centre them: a plain focus() would leave them under the sticky header.
      if (errs.services) {
        chipsRef.current?.querySelector("button")?.focus({ preventScroll: true });
        chipsRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      return;
    }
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
          lang: t.lang,
          trap: String(fd.get("lf_trap") || ""), // honeypot
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
    } catch {
      setStatus("error");
      setSendError(t("Не вдалося надіслати. Спробуйте ще раз або напишіть нам у Telegram."));
    }
  }

  if (status === "sent") {
    return (
      <div className="lf-done">
        <span className="lf-done__icon">
          <Check size={28} />
        </span>
        <p className="lf-done__title">{t("Дякуємо, заявку отримали!")}</p>
        <p className="lf-done__text">{t("Звʼяжемося з\u00a0вами протягом робочого дня.")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={`lf${align === "center" ? " lf--center" : ""}`}>
      <span className="lf-label lf-label--group">{t.rich("Що\u00a0потрібно<0>*</0>", [<i />])}</span>
      <div
        ref={chipsRef}
        className={`lf-chips${errors.services ? " is-error" : ""}`}
        role="radiogroup"
        aria-label={t("Що потрібно")}
        aria-required="true"
        aria-invalid={!!errors.services}
        aria-describedby={errors.services ? `lf-services-${uid}` : undefined}
      >
        {SERVICES.map((s) => (
          <button type="button" key={s} data-chip={s} onClick={() => toggle(s)} role="radio" aria-checked={services.includes(s)} className={`lf-chip${services.includes(s) ? " is-on" : ""}`}>
            {/* phones have room for the short name only */}
            {s === SERVICES[5] ? <><span className="not-phone">{t(s)}</span><span className="only-phone">{t("Брендинг")}</span></> : t(s)}
          </button>
        ))}
      </div>
      {errors.services && (
        <span className="lf-msg" id={`lf-services-${uid}`} role="alert">
          {errors.services}
        </span>
      )}

      <div className="lead-2col lf-row">
        <div className={`lf-field${errors.name ? " is-error" : ""}`}>
          <label className="lf-label" htmlFor={`lf-name-${uid}`}>
            {t.rich("Імʼя<0>*</0>", [<i />])}
          </label>
          <div className="lf-box">
            <input
              id={`lf-name-${uid}`}
              name="name"
              autoComplete="name"
              placeholder={t("Як до вас звертатися")}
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
            {t.rich("Телефон<0>*</0>", [<i />])}
          </label>
          <div className={`lf-box lf-box--phone${menuOpen ? " is-open" : ""}`} ref={ccRef}>
            <button
              type="button"
              className="lf-cc"
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              aria-label={t("Код країни: {name}, {dial}", { name: t(country.name), dial: country.dial })}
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
              <div className="lf-menu">
                <input
                  ref={(el) => {
                    searchRef.current = el;
                    if (el && document.activeElement !== el) el.focus({ preventScroll: true });
                  }}
                  className="lf-menu__search"
                  type="text"
                  placeholder={t("Пошук країни...")}
                  aria-label={t("Пошук країни")}
                  defaultValue=""
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHl(0);
                  }}
                  onKeyDown={onMenuKey}
                />
                <ul className="lf-menu__list" role="listbox" aria-label={t("Код країни")}>
                  {list.map((c, i) => (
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
                      <span className="lf-menu__name">{t(c.name)}</span>
                      <span className="lf-menu__dial">{c.dial}</span>
                      <span className="lf-menu__radio" aria-hidden="true">{c.code === country.code && <Check size={10} />}</span>
                    </li>
                  ))}
                  {!list.length && <li className="lf-menu__empty">{t("Нічого не знайдено")}</li>}
                </ul>
              </div>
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
          {t.rich("Email <0>(необовʼязково)</0>", [<em />])}
        </label>
        <div className="lf-box">
          <input id={`lf-email-${uid}`} name="email" type="email" autoComplete="email" placeholder="name@company.com" />
        </div>
      </div>
      {/* honeypot: the name must mean nothing to browsers, or autofill fills it in and a real lead is lost */}
      <input name="lf_trap" tabIndex={-1} autoComplete="off" aria-hidden="true" className="lf-hp" />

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
          {t.rich("Даю згоду на\u00a0<0>обробку персональних даних</0>", [<a href={t.href("/privacy")} />])}
        </span>
      </label>
      {(errors.consent || sendError) && (
        <p className="lf-msg lf-msg--form" role="alert">
          {errors.consent || sendError}
        </p>
      )}

      <div className="lf-submit">
        <button type="submit" disabled={status === "sending"} className={`btn-lime-pill${status === "sending" ? " is-loading" : ""}`}>
          <span>{status === "sending" ? t("Надсилаємо…") : t("Обговорити проєкт")}</span>
          <span className="btn-dot" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </button>
      </div>
    </form>
  );
}
