/**
 * Popup headline and subtitle. The general popup (DEFAULT_COPY) simply invites to talk.
 * The versions per service / direction keep the two promises:
 * a free consultation and a clickable prototype in 24 hours.
 * Keys are the `data-topic` values on service cards and on the «Про нас» direction chips.
 */
export type PopupCopy = {
  /** Two lines of the headline. */
  title: [string, string?];
  /** What we do at the consultation, after «Безкоштовна консультація:». Keep it short: the subtitle must fit in two lines. */
  consult: string;
  /** Replaces the whole «Безкоштовна консультація: …» subtitle. */
  sub?: string;
  /** Kept for reference; not shown, to keep the subtitle to two lines. */
  proto: string;
  /** Short name used in the lead source sent to Telegram / email. */
  name: string;
};

export const DEFAULT_COPY: PopupCopy = {
  title: ["Хочете обговорити проєкт?"],
  consult: "",
  sub: "Заповніть форму\u00a0— і\u00a0ми звʼяжемося з\u00a0вами для обговорення деталей",
  proto: "",
  name: "Обговорити проєкт",
};

export const POPUP_COPY: Record<string, PopupCopy> = {
  // service cards
  landing: {
    title: ["Лендінг, який", "приводить заявки"],
    consult: "розберемо офер і аудиторію",
    proto: "лендінгу",
    name: "Лендінги",
  },
  corporate: {
    title: ["Корпоративний сайт,", "яким легко керувати"],
    consult: "обговоримо структуру, CMS і мови",
    proto: "сайту",
    name: "Корпоративні сайти",
  },
  webapp: {
    title: ["Інтерфейс для вашого", "вебсервісу"],
    consult: "розберемо сценарії та ключові екрани",
    proto: "інтерфейсу",
    name: "UI/UX для вебсервісів",
  },
  mobile: {
    title: ["Мобільний застосунок", "для iOS та Android"],
    consult: "визначимо функції першої версії",
    proto: "застосунку",
    name: "Дизайн мобільних застосунків",
  },
  redesign: {
    title: ["Редизайн без втрати", "користувачів"],
    consult: "знайдемо, що заважає продукту",
    proto: "нового інтерфейсу",
    name: "Редизайн",
  },
  audit: {
    title: ["UX-аудит і впізнаваний", "вигляд продукту"],
    consult: "розберемо слабкі місця інтерфейсу",
    proto: "з рішеннями",
    name: "Аудит і брендинг",
  },
  // «Про нас» directions
  strategy: {
    title: ["Продуктова стратегія", "для вашої ідеї"],
    consult: "визначимо аудиторію й першу версію",
    proto: "продукту",
    name: "Продуктова стратегія",
  },
  uiux: {
    title: ["UI/UX-дизайн, зрозумілий", "з першого кліку"],
    consult: "розберемо сценарії й проблемні місця",
    proto: "інтерфейсу",
    name: "UI/UX-дизайн",
  },
  sites: {
    title: ["Сайт або лендінг", "під ваші цілі"],
    consult: "підберемо формат і структуру сторінок",
    proto: "сайту",
    name: "Вебсайти й лендінги",
  },
  saas: {
    title: ["Інтерфейс для", "вашого SaaS"],
    consult: "розберемо онбординг і кабінет",
    proto: "SaaS\u2011продукту",
    name: "Вебсервіси та SaaS",
  },
  "design-system": {
    title: ["Дизайн-система", "для вашого продукту"],
    consult: "оцінимо ваші інтерфейси й компоненти",
    proto: "на основі дизайн-системи",
    name: "Дизайн-системи",
  },
  branding: {
    title: ["Брендинг, який", "запамʼятовують"],
    consult: "обговоримо характер бренду",
    proto: "сайту в новому стилі",
    name: "Брендинг",
  },
  seo: {
    title: ["Сайт, який знаходять", "і з якого купують"],
    consult: "розберемо, що заважає заявкам",
    proto: "оновлених сторінок",
    name: "SEO й аналітика",
  },
  support: {
    title: ["Підтримка продукту", "після запуску"],
    consult: "обговоримо задачі й формат підтримки",
    proto: "першого покращення",
    name: "Підтримка після запуску",
  },
};
