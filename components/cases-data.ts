/**
 * Case studies. Card text (type, what the company does, key request) and the screenshots shown in the case viewer.
 * All but the first case are placeholder content: replace the images in /public/cases/ with real screenshots (any number per case, 16:10 works best).
 */
export type CaseShot = { src: string; alt: string; w: number; h: number };
export type CaseData = {
  slug: string; grad: string; initials: string; ava: string; type: string; name: string; about: string; req: string; chips: string[];
  /** label over `req` when it is not a client's request */
  reqLabel?: string;
  big?: string; bigLabel?: string; label?: string; before?: string; after?: string; shots: CaseShot[];
};

export const CASES: CaseData[] = [
  // the first real case, David's own concept (not a client's order); no request or figures were given, so the text only says what the screens show
  {
    "slug": "fashion-app",
    "initials": "F",
    "ava": "linear-gradient(140deg, #2c4a12, #58b400)",
    "grad": "linear-gradient(135deg, #141a14, #2c4a12)",
    "type": "Концепт застосунку",
    "name": "Fashion E-commerce",
    "reqLabel": "Завдання",
    "req": "Зробити шлях від каталогу до оформлення замовлення коротким і зрозумілим.",
    "chips": [
      "Каталог",
      "Картка товару",
      "Кошик",
      "UI/UX"
    ],
    "about": "Мобільний магазин одягу та взуття",
    "shots": [
      { "src": "/cases/fashion-app-1.webp", "alt": "Fashion E-commerce: головна, товар і кошик", "w": 1440, "h": 900 },
      { "src": "/cases/fashion-app-2.webp", "alt": "Fashion E-commerce: каталог", "w": 1440, "h": 900 },
      { "src": "/cases/fashion-app-3.webp", "alt": "Fashion E-commerce: сторінка товару", "w": 1440, "h": 900 },
      { "src": "/cases/fashion-app-4.webp", "alt": "Fashion E-commerce: товар і кошик", "w": 1440, "h": 900 }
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
