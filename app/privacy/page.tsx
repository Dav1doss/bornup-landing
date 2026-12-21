import type { Metadata } from "next";
import ServiceShell from "@/components/ServiceShell";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Політика конфіденційності",
  description: "Які дані BornUp отримує через форми на сайті, навіщо, де вони зберігаються і як їх видалити.",
  alternates: { canonical: "/privacy" },
};

/* NOTE: draft. The legal entity, address and retention period must be confirmed before launch. */
const UPDATED = "21 грудня 2026";
const OWNER = "ФОП [Прізвище Ім’я По батькові], РНОКПП [—]"; // TODO: real details
const ADDRESS = "[поштова адреса]"; // TODO

const SECTIONS: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "who",
    title: "Хто ми",
    body: (
      <>
        <p>
          Сайт BornUp належить {OWNER} (далі — «BornUp», «ми»). Ми є власником і&nbsp;розпорядником персональних даних, які ви
          залишаєте на&nbsp;сайті, у&nbsp;розумінні Закону України «Про захист персональних даних».
        </p>
        <p>
          З&nbsp;будь-яких питань щодо даних пишіть на&nbsp;<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> або на&nbsp;адресу: {ADDRESS}.
        </p>
      </>
    ),
  },
  {
    id: "data",
    title: "Які дані ми отримуємо",
    body: (
      <>
        <p>Лише ті, що ви самі вводите у&nbsp;форму заявки:</p>
        <ul>
          <li>ім’я або як до&nbsp;вас звертатися;</li>
          <li>номер телефону з&nbsp;кодом країни;</li>
          <li>email, якщо ви його вказали;</li>
          <li>послуги, які вас цікавлять, і&nbsp;сторінку, з&nbsp;якої надіслано заявку.</li>
        </ul>
        <p>
          Ми не&nbsp;просимо паспортних даних, платіжних реквізитів чи&nbsp;інших чутливих відомостей. Будь ласка, не&nbsp;надсилайте їх через форму.
        </p>
      </>
    ),
  },
  {
    id: "why",
    title: "Навіщо",
    body: (
      <>
        <p>Дані потрібні, щоб:</p>
        <ul>
          <li>зв’язатися з&nbsp;вами щодо заявки й&nbsp;домовитися про консультацію;</li>
          <li>підготувати пропозицію під&nbsp;ваш проєкт;</li>
          <li>вести листування, якщо ми почнемо працювати разом.</li>
        </ul>
        <p>Підстава обробки — ваша згода, яку ви даєте, позначаючи відповідний пункт у&nbsp;формі. Ми не&nbsp;надсилаємо розсилок і&nbsp;не&nbsp;передаємо ваші дані для реклами.</p>
      </>
    ),
  },
  {
    id: "where",
    title: "Де зберігаються дані",
    body: (
      <>
        <p>Заявка проходить через сервери, на&nbsp;яких працює сайт, і&nbsp;надходить нам:</p>
        <ul>
          <li>у&nbsp;робочий чат Telegram;</li>
          <li>на&nbsp;робочу пошту.</li>
        </ul>
        <p>
          Сайт розміщено на&nbsp;хостингу Vercel. Ці сервіси можуть обробляти дані за&nbsp;межами України; ми користуємося ними лише для доставки
          заявки до&nbsp;нас. Доступ до&nbsp;заявок мають тільки працівники BornUp, яким це потрібно для відповіді.
        </p>
      </>
    ),
  },
  {
    id: "term",
    title: "Скільки зберігаємо",
    body: (
      <p>
        Не&nbsp;довше 12&nbsp;місяців з&nbsp;моменту останнього контакту, якщо ми не&nbsp;уклали договір. Якщо уклали — стільки, скільки потрібно для
        виконання договору та&nbsp;вимог закону. Після цього дані видаляються.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies та аналітика",
    body: (
      <p>
        Зараз сайт не&nbsp;використовує рекламних чи&nbsp;аналітичних cookies і&nbsp;не&nbsp;відстежує відвідувачів. Якщо ми додамо аналітику, оновимо
        цю сторінку й&nbsp;попросимо вашої згоди там, де вона потрібна.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Ваші права",
    body: (
      <>
        <p>Відповідно до&nbsp;статті 8 Закону України «Про захист персональних даних» ви можете:</p>
        <ul>
          <li>дізнатися, які ваші дані ми маємо і&nbsp;як їх обробляємо;</li>
          <li>попросити виправити або видалити їх;</li>
          <li>відкликати згоду на&nbsp;обробку в&nbsp;будь-який момент;</li>
          <li>поскаржитися Уповноваженому Верховної Ради України з&nbsp;прав людини або до&nbsp;суду.</li>
        </ul>
        <p>
          Для цього напишіть на&nbsp;<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Відповімо протягом 30&nbsp;календарних днів, а&nbsp;прохання
          про видалення виконаємо протягом 10&nbsp;робочих днів.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Зміни до політики",
    body: <p>Ми можемо оновлювати цей текст. Актуальна версія завжди на&nbsp;цій сторінці, дата останньої зміни — вгорі.</p>,
  },
];

export default function Privacy() {
  return (
    <ServiceShell>
      <article className="legal">
        <header className="legal__head">
          <h1 className="legal__title">Політика конфіденційності</h1>
          <p className="legal__lead">
            Коротко: ми отримуємо лише те, що ви вводите у&nbsp;форму, використовуємо це, щоб відповісти на&nbsp;заявку, і&nbsp;видаляємо на&nbsp;ваше прохання.
          </p>
          <p className="legal__date">Оновлено {UPDATED}</p>
        </header>

        <div className="legal__grid">
          <nav className="legal__toc" aria-label="Зміст">
            <p>Зміст</p>
            <ol>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal__body">
            {SECTIONS.map((s, i) => (
              <section key={s.id} id={s.id} className="legal__card">
                <h2>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </article>
    </ServiceShell>
  );
}
