export type Review = {
  /** nickname, never translated */
  client: string;
  /** what was ordered; key for t() */
  project: string;
  /** key for t.rich(); <0>…</0> is the highlighted phrase */
  text: string;
  /** ordered from the founder before the studio: shows «До BornUp Studio» */
  freelance?: boolean;
};

const BANNERS = "Банери та креативи для реклами";
const CARDS = "Дизайн візиток";

// Real words of clients about the founder's own design orders (not websites). Nicknames only: no invented names,
// jobs, photos or years, and no link to the marketplace. Column = index % 3; phones show only column 0, tablets 0 and 1.
export const REVIEWS: Review[] = [
  { client: "bert111", project: BANNERS, freelance: true, text: "Переваги: швидкість роботи, адекватні ціни, повне розуміння завдання, індивідуальний підхід. Недоліки: на 100% відсутні. Наполегливо рекомендую цю людину. Завжди приємно спілкуватися, не доводиться витягувати жодної інформації. Одним словом, <0>майстер своєї справи!</0>" },
  { client: "yuri-com", project: BANNERS, freelance: true, text: "Дуже ввічлива й приємна людина! Якість роботи на висоті, <0>перевершила мої очікування!</0> Вніс правки вже після здачі замовлення! Дякую, Давиде, успіхів, звертатимуся ще!" },
  { client: "Prostoorg", project: BANNERS, freelance: true, text: "Чудова робота! <0>Дуже точне влучання в настрій</0>. Рекомендую як відповідального та креативного виконавця. Приємно мати з вами справу!" },
  { client: "SoboR", project: BANNERS, freelance: true, text: "Роботу виконано ідеально, раджу. Людина справді знає свою справу, <0>одразу зрозумів, що потрібно, без правок</0>. Працюватиму тільки з ним. Дякую" },
  { client: "Troy3", project: BANNERS, freelance: true, text: "Дуже подобається результат, кілька варіантів, обидва класні, дуже швидко та якісно. <0>Комунікація на кожному етапі</0>, одну правку внесено швидко та якісно. Однозначно рекомендую цього виконавця всім!" },
  { client: "GoldenShave", project: BANNERS, freelance: true, text: "<0>Давно працюю з Давидом</0>, і якщо ви шукаєте професіонала, який обіцяє зробити все вчасно, то ви його знайшли! Рекомендую і раджу :)" },
  { client: "l_ucky", project: BANNERS, freelance: true, text: "Дякую за швидке й вчасне виконання замовлення! <0>Усі прохання враховано, завжди на звʼязку</0>, загалом молодець! Рекомендую!" },
  { client: "avnasty87", project: BANNERS, freelance: true, text: "Дуже швидко та якісно виконав замовлення! <0>Результат приємно здивував</0>. Зʼясував усі деталі та швидко взявся до роботи. Усе супер! Велике дякую! Звертатимуся ще." },
  { client: "Toriador", project: CARDS, freelance: true, text: "Дуже приємний у спілкуванні й чудовий виконавець! <0>Усе зроблено за техзавданням</0>. Вийшло дуже швидко та якісно! Велике дякую! :)" },
  { client: "denisstruhins", project: CARDS, freelance: true, text: "Швидко, якісно, <0>урахував усі побажання</0>. А ще дуже приємний у спілкуванні. Дуже рекомендую цього спеціаліста!" },
  { client: "center-vos-zap", project: BANNERS, freelance: true, text: "Дякую за миттєве виконання замовлення! <0>Одразу запропонував кілька варіантів</0>, не поскупився. Усе обговорили й дійшли спільного розуміння!" },
  { client: "ZaitcevMedia", project: BANNERS, freelance: true, text: "Дуже приємно працювати з цим виконавцем. <0>Усе зроблено вчасно</0>, усі побажання враховано. Завжди раджу працювати з ним." },
];
