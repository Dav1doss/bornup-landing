/**
 * Popup headline and subtitle per service / direction. Every version keeps the two promises:
 * a free consultation and a clickable prototype in 24 hours.
 * Keys are the `data-topic` values on service cards and on the «Про нас» direction chips.
 */
export type PopupCopy = {
  /** Two lines of the headline. */
  title: [string, string];
  /** What we do during the 20-minute consultation (after «За 20 хвилин безкоштовної консультації»). */
  consult: string;
  /** What the prototype will be (after «покажемо клікабельний прототип»), may be empty. */
  proto: string;
  /** Short name used in the lead source sent to Telegram / email. */
  name: string;
};

export const DEFAULT_COPY: PopupCopy = {
  title: ["Прототип вашого сайту", "за 24 години"],
  consult: "оцінимо задачу, строки й бюджет",
  proto: "",
  name: "Обговорити проєкт",
};

export const POPUP_COPY: Record<string, PopupCopy> = {
  // service cards
  landing: {
    title: ["Лендінг, який", "приводить заявки"],
    consult: "розберемо ваш офер, аудиторію й рекламні канали",
    proto: "лендінгу",
    name: "Лендінги",
  },
  corporate: {
    title: ["Корпоративний сайт,", "яким легко керувати"],
    consult: "обговоримо структуру, CMS, мови й SEO",
    proto: "сайту",
    name: "Корпоративні сайти",
  },
  webapp: {
    title: ["Інтерфейс для вашого", "вебсервісу"],
    consult: "розберемо сценарії користувачів і ключові екрани: кабінет, дашборд чи складні форми",
    proto: "інтерфейсу",
    name: "UI/UX для вебсервісів",
  },
  mobile: {
    title: ["Мобільний застосунок", "для iOS та Android"],
    consult: "визначимо ключові функції першої версії",
    proto: "застосунку",
    name: "Мобільні застосунки",
  },
  redesign: {
    title: ["Редизайн без втрати", "користувачів"],
    consult: "знайдемо, що заважає вашому продукту зараз",
    proto: "нового інтерфейсу",
    name: "Редизайн",
  },
  audit: {
    title: ["UX-аудит і впізнаваний", "вигляд продукту"],
    consult: "розберемо слабкі місця інтерфейсу й візуалу",
    proto: "з рішеннями",
    name: "Аудит і брендинг",
  },
  // «Про нас» directions
  strategy: {
    title: ["Продуктова стратегія", "для вашої ідеї"],
    consult: "визначимо аудиторію, цінність і склад першої версії",
    proto: "продукту",
    name: "Продуктова стратегія",
  },
  uiux: {
    title: ["UI/UX дизайн, зрозумілий", "з першого кліку"],
    consult: "розберемо сценарії користувачів і проблемні місця",
    proto: "інтерфейсу",
    name: "UI/UX дизайн",
  },
  sites: {
    title: ["Сайт або лендінг", "під ваші цілі"],
    consult: "підберемо формат і структуру сторінок",
    proto: "сайту",
    name: "Вебсайти й лендінги",
  },
  saas: {
    title: ["Інтерфейс для", "вашого SaaS"],
    consult: "розберемо онбординг, кабінет і ключові сценарії",
    proto: "SaaS\u2011продукту",
    name: "Вебсервіси та SaaS",
  },
  "design-system": {
    title: ["Дизайн-система", "для вашого продукту"],
    consult: "оцінимо інтерфейси й компоненти, які вже є",
    proto: "на основі дизайн-системи",
    name: "Дизайн-системи",
  },
  branding: {
    title: ["Брендинг, який", "запамʼятовують"],
    consult: "обговоримо характер бренду й аудиторію",
    proto: "сайту в новому стилі",
    name: "Брендинг",
  },
  seo: {
    title: ["Сайт, який знаходять", "і з якого купують"],
    consult: "розберемо, як вас шукають клієнти і що заважає заявкам",
    proto: "оновлених сторінок",
    name: "SEO й аналітика",
  },
  support: {
    title: ["Підтримка продукту", "після запуску"],
    consult: "обговоримо задачі й зручний формат підтримки",
    proto: "першого покращення",
    name: "Підтримка після запуску",
  },
};
