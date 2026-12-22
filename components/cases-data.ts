/**
 * Case studies. Card text (type, what the company does, key request) and the screenshots shown in the case viewer.
 * Placeholder content: replace the images in /public/cases/ with real screenshots (any number per case, 16:10 works best).
 */
export type CaseShot = { src: string; alt: string; w: number; h: number };
export type CaseData = {
  slug: string; grad: string; initials: string; ava: string; type: string; name: string; about: string; req: string; chips: string[];
  big: string; bigLabel: string; label: string; before: string; after: string; shots: CaseShot[];
};

export const CASES: CaseData[] = [
  {
    "slug": "aroma",
    "initials": "A",
    "ava": "linear-gradient(140deg, #3d2b22, #a8714a)",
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
    "after": "4.6%",
    "about": "Обсмажування й доставка спешелті‑кави",
    "shots": [
      {
        "src": "/cases/aroma-1.webp",
        "alt": "Aroma: головний екран",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/aroma-2.webp",
        "alt": "Aroma: ключовий розділ",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/aroma-3.webp",
        "alt": "Aroma: фінальний блок",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/aroma-4.webp",
        "alt": "Aroma: екрани на телефоні",
        "w": 1440,
        "h": 900
      }
    ]
  },
  {
    "slug": "lumen",
    "initials": "LC",
    "ava": "linear-gradient(140deg, #1f4b5a, #5fa3a3)",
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
    "after": "410",
    "about": "Мережа приватних медичних клінік",
    "shots": [
      {
        "src": "/cases/lumen-1.webp",
        "alt": "Lumen Clinic: головний екран",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/lumen-2.webp",
        "alt": "Lumen Clinic: ключовий розділ",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/lumen-3.webp",
        "alt": "Lumen Clinic: фінальний блок",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/lumen-4.webp",
        "alt": "Lumen Clinic: екрани на телефоні",
        "w": 1440,
        "h": 900
      }
    ]
  },
  {
    "slug": "orbita",
    "initials": "O",
    "ava": "linear-gradient(140deg, #2b2a6a, #6b5fd0)",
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
    "after": "14%",
    "about": "CRM для малого бізнесу",
    "shots": [
      {
        "src": "/cases/orbita-1.webp",
        "alt": "Orbita CRM: головний екран",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/orbita-2.webp",
        "alt": "Orbita CRM: ключовий розділ",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/orbita-3.webp",
        "alt": "Orbita CRM: фінальний блок",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/orbita-4.webp",
        "alt": "Orbita CRM: екрани на телефоні",
        "w": 1440,
        "h": 900
      }
    ]
  },
  {
    "slug": "brightpath",
    "initials": "B",
    "ava": "linear-gradient(140deg, #7a2e2a, #e0785a)",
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
    "after": "6.5 $",
    "about": "Онлайн-школа англійської для IT-фахівців",
    "shots": [
      {
        "src": "/cases/brightpath-1.webp",
        "alt": "Brightpath: головний екран",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/brightpath-2.webp",
        "alt": "Brightpath: ключовий розділ",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/brightpath-3.webp",
        "alt": "Brightpath: фінальний блок",
        "w": 1440,
        "h": 900
      },
      {
        "src": "/cases/brightpath-4.webp",
        "alt": "Brightpath: екрани на телефоні",
        "w": 1440,
        "h": 900
      }
    ]
  }
];
