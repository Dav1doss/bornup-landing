/** Case studies shown in the «Детальніше» window. Placeholder content until real cases are ready. */
export type CaseData = { slug: string; grad: string; type: string; name: string; req: string; chips: string[]; big: string; bigLabel: string; label: string; before: string; after: string };

export const CASES: CaseData[] = [
  {
    "slug": "aroma",
    "grad": "linear-gradient(135deg, #3d2b22, #9a6a46)",
    "type": "Інтернет-магазин",
    "name": "Aroma",
    "req": "Продавали лише через Instagram — потрібен був магазин із підпискою на зерно.",
    "chips": [
      "Каталог",
      "Кошик в 1 крок",
      "Підписка",
      "Аналітика"
    ],
    "big": "+212%",
    "bigLabel": "продажів за 3 міс.",
    "label": "конверсія кошика",
    "before": "1.8%",
    "after": "4.6%"
  },
  {
    "slug": "lumen",
    "grad": "linear-gradient(135deg, #1f4b5a, #5fa3a8)",
    "type": "Корпоративний сайт",
    "name": "Lumen Clinic",
    "req": "Пацієнти записувались лише телефоном — адміністратори не встигали.",
    "chips": [
      "Онлайн-запис",
      "Розклад лікарів",
      "Блог",
      "SEO"
    ],
    "big": "+3.4×",
    "bigLabel": "записів онлайн",
    "label": "записів онлайн / міс.",
    "before": "120",
    "after": "410"
  },
  {
    "slug": "orbita",
    "grad": "linear-gradient(135deg, #2b2a6b, #6a63d6)",
    "type": "SaaS",
    "name": "Orbita CRM",
    "req": "Користувачі кидали тріал на онбордингу, підтримка тонула в питаннях.",
    "chips": [
      "UX-аудит",
      "Онбординг",
      "Кабінет",
      "Дизайн-система"
    ],
    "big": "+58%",
    "bigLabel": "реєстрацій",
    "label": "тріал → оплата",
    "before": "9%",
    "after": "14%"
  },
  {
    "slug": "brightpath",
    "grad": "linear-gradient(135deg, #7a2e3a, #e07a5f)",
    "type": "Лендінг",
    "name": "Brightpath",
    "req": "Реклама приводила дорогі ліди — треба було знизити ціну заявки.",
    "chips": [
      "Лендінг",
      "4 офери",
      "A/B-тести",
      "Аналітика"
    ],
    "big": "−41%",
    "bigLabel": "вартість ліда",
    "label": "ціна ліда",
    "before": "11 $",
    "after": "6.5 $"
  }
];
