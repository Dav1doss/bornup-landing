"use client";

import { useT } from "@/components/LangProvider";
import { useState } from "react";

const F = "'Montserrat', 'Onest', sans-serif";

/** Renders **text** as bold. */
function bold(t: string) {
  return t.split("**").map((part, i) => (i % 2 ? <b key={i} style={{ color: "#121611", fontWeight: 700 }}>{part}</b> : part));
}

// Answer 01 is from the design. Answers 02–08 are drafts: replace them with final copy.
const ITEMS: [string, string][] = [
  [
    "Скільки коштує сайт і\u00a0чи\u00a0може ціна зрости?",
    "**Фіксуємо ціну в\u00a0договорі** після короткого брифу. Нові функції, яких не\u00a0було в\u00a0брифі, оцінюємо окремо й\u00a0**лише після вашого погодження**.",
  ],
  [
    "Як\u00a0AI\u00a0впливає на\u00a0якість?",
    "**AI бере на\u00a0себе рутину**: чернетки, варіанти, перевірки. Рішення щодо дизайну, коду й\u00a0текстів **ухвалює засновник**, тож ви\u00a0отримуєте швидкість без\u00a0втрати якості.",
  ],
  [
    "Кому належить код і\u00a0дизайн?",
    "**Вам.** Після оплати передаємо **всі права, вихідний код, макети й\u00a0доступи**.",
  ],
  [
    "Чи\u00a0працюєте ви\u00a0з\u00a0клієнтами за\u00a0межами України?",
    "**Так.** Працюємо **віддалено** з\u00a0клієнтами з\u00a0різних країн.",
  ],
  [
    "Що\u00a0буде після запуску?",
    "**Підтримуємо продукт**: виправляємо помилки, додаємо функції, стежимо за\u00a0швидкістю й\u00a0SEO. **Формат підтримки обираєте ви**.",
  ],
  [
    "Скільки часу потрібно від мене?",
    "**Коротка зустріч на\u00a0старті** й\u00a0відгуки на\u00a0ключових етапах. **Решту беремо на\u00a0себе**.",
  ],
  [
    "Ви\u00a0працюєте самі?",
    "**Так**, проєкт від\u00a0початку до\u00a0кінця веде засновник. Якщо знадобиться вузький фахівець, скажу заздалегідь.",
  ],
  [
    "Як\u00a0почати?",
    "Залиште заявку або напишіть нам. Проведемо **безкоштовну консультацію**, а\u00a0**прототип покажемо вже наступного дня**.",
  ],
];

export default function FaqList() {
  const t = useT();
  const [open, setOpen] = useState(0);
  return (
    <div style={{ marginTop: -12 }}>
      {ITEMS.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div
            key={q}
            className={`faq-item${isOpen ? " is-open" : ""}`}
            style={{ borderRadius: 20, marginTop: 12, background: isOpen ? "#ffffff" : "rgba(255,255,255,.55)", boxShadow: isOpen ? "0 16px 34px rgba(60,70,20,.07)" : "none", transition: "background .25s, box-shadow .25s" }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="faq-q"
              style={{ all: "unset", boxSizing: "border-box", padding: isOpen ? "26px 28px 14px" : "26px 28px", transition: "padding .3s ease", borderRadius: 20, width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, cursor: "pointer" }}
            >
              <span role="heading" aria-level={3} style={{ margin: 0, fontFamily: F, fontSize: 19, fontWeight: 700, letterSpacing: "-0.015em", color: "#121611", display: "flex", gap: 16 }}>
                <span style={{ flex: "none", width: 40, color: "#8b8e85", fontWeight: 700 }}>{String(i + 1).padStart(2, "0")}</span>
                {t(q)}
              </span>
              <span className="faq-plus" style={{ flex: "none", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: isOpen ? "#D2F53F" : "#E6E8DF", color: "#121611", transition: "background .25s" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                  {!isOpen && <path d="M12 5v14" />}
                  <path d="M5 12h14" />
                </svg>
              </span>
            </button>
            <div style={{ display: "grid", gridTemplateRows: isOpen ? "1fr" : "0fr", transition: "grid-template-rows .3s ease" }}>
              <div style={{ overflow: "hidden" }}>
                <p className="faq-a" style={{ margin: "0 64px 0 84px", paddingBottom: 26, fontFamily: F, fontSize: 16, lineHeight: "26px", fontWeight: 500, color: "#55584f" }}>{bold(t(a))}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
