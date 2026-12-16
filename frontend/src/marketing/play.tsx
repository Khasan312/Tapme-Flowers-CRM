import { useEffect, useState } from "react";
import "./play.css";

const logos = import.meta.glob<string>("./channel-logos/*.{svg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const logo = (id: string) =>
  Object.entries(logos).find(([file]) =>
    file.startsWith(`./channel-logos/${id}.`),
  )?.[1];

const channelNames = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  telegram: "Telegram",
} as const;
type Channel = keyof typeof channelNames;

type Chat = {
  channel: Channel;
  name: string;
  text: string;
  reply: string;
  title: string;
  when: string;
  how: string;
  sum: string;
};

// Fictional conversations. Each business ends the order with its own hand-off.
const businesses: {
  id: string;
  name: string;
  handoff: string;
  done: string;
  // Label for the "how" field when "Как" does not fit the trade.
  where?: boolean;
  chats: Chat[];
}[] = [
  {
    id: "flowers",
    name: "Цветы",
    handoff: "Передать флористу",
    done: "Заказ у флориста",
    chats: [
      {
        channel: "whatsapp",
        name: "Айдана",
        text: "Нужен букет пионов на завтра к 18:00, с открыткой",
        reply: "Здравствуйте! 15 пионов и открытка, 4 500 сом. Оформляю?",
        title: "Пионы, 15 шт. + открытка",
        when: "Завтра, 18:00",
        how: "Доставка",
        sum: "4 500 сом",
      },
      {
        channel: "instagram",
        name: "Данияр",
        text: "Сколько стоит 51 роза с доставкой сегодня?",
        reply: "Здравствуйте! 51 роза, 12 000 сом, привезём к 20:00.",
        title: "Розы красные, 51 шт.",
        when: "Сегодня, 20:00",
        how: "Доставка",
        sum: "12 000 сом",
      },
      {
        channel: "telegram",
        name: "Алина",
        text: "Можно забрать композицию в коробке в субботу утром?",
        reply: "Да, будет готова к 10:00. 3 200 сом.",
        title: "Композиция в коробке",
        when: "Суббота, 10:00",
        how: "Самовывоз",
        sum: "3 200 сом",
      },
    ],
  },
  {
    id: "cakes",
    name: "Торты",
    handoff: "Передать кондитеру",
    done: "Заказ у кондитера",
    chats: [
      {
        channel: "instagram",
        name: "Мээрим",
        text: "Хочу торт на 2 кг к субботе, с надписью «Алие 7 лет»",
        reply: "Здравствуйте! Медовик 2 кг с надписью, 3 600 сом. Оформляю?",
        title: "Медовик, 2 кг + надпись",
        when: "Суббота, 12:00",
        how: "Самовывоз",
        sum: "3 600 сом",
      },
      {
        channel: "whatsapp",
        name: "Тимур",
        text: "Нужно 30 капкейков в офис в пятницу к 15:00",
        reply: "Здравствуйте! 30 капкейков, 4 500 сом, привезём к 15:00.",
        title: "Капкейки, 30 шт.",
        when: "Пятница, 15:00",
        how: "Доставка",
        sum: "4 500 сом",
      },
      {
        channel: "telegram",
        name: "Жанна",
        text: "Есть чизкейк на сегодня вечером?",
        reply: "Да, один остался. 1 800 сом, заберёте до 19:00?",
        title: "Чизкейк классический",
        when: "Сегодня, 19:00",
        how: "Самовывоз",
        sum: "1 800 сом",
      },
    ],
  },
  {
    id: "salon",
    name: "Салон",
    where: true,
    handoff: "Передать мастеру",
    done: "Запись у мастера",
    chats: [
      {
        channel: "whatsapp",
        name: "Камила",
        text: "Можно записаться на маникюр завтра после 16:00?",
        reply:
          "Здравствуйте! Есть окно в 16:30, маникюр с покрытием 1 200 сом.",
        title: "Маникюр с покрытием",
        when: "Завтра, 16:30",
        how: "В салоне",
        sum: "1 200 сом",
      },
      {
        channel: "telegram",
        name: "Азиз",
        text: "Стрижка и борода в субботу утром есть?",
        reply: "Да, суббота 10:00. Стрижка и борода, 900 сом.",
        title: "Стрижка + борода",
        when: "Суббота, 10:00",
        how: "В салоне",
        sum: "900 сом",
      },
      {
        channel: "instagram",
        name: "Диана",
        text: "Сколько стоит окрашивание, длина до плеч?",
        reply: "Здравствуйте! От 3 500 сом. Запишу на консультацию в четверг?",
        title: "Окрашивание, консультация",
        when: "Четверг, 14:00",
        how: "В салоне",
        sum: "от 3 500 сом",
      },
    ],
  },
  {
    id: "clothes",
    name: "Одежда",
    handoff: "Передать на сборку",
    done: "Собирается",
    chats: [
      {
        channel: "instagram",
        name: "Айгерим",
        text: "Платье из последнего поста есть в размере M?",
        reply:
          "Здравствуйте! Да, M есть. 4 900 сом, доставка по городу 200 сом.",
        title: "Платье миди, M",
        when: "Завтра, 12:00–15:00",
        how: "Доставка",
        sum: "5 100 сом",
      },
      {
        channel: "whatsapp",
        name: "Нурлан",
        text: "Хочу вернуть худи, не подошёл размер. Можно обменять на L?",
        reply: "Конечно! Привезём L и заберём ваш худи в тот же день.",
        title: "Обмен худи: M на L",
        when: "Четверг, 16:00",
        how: "Курьер",
        sum: "0 сом",
      },
      {
        channel: "telegram",
        name: "Элина",
        text: "Отложите, пожалуйста, джинсы 28 размера, заберу в субботу",
        reply: "Отложили до субботы. 3 500 сом, ждём вас.",
        title: "Джинсы прямые, 28",
        when: "Суббота",
        how: "Самовывоз",
        sum: "3 500 сом",
      },
    ],
  },
  {
    id: "food",
    name: "Еда",
    handoff: "Передать на кухню",
    done: "Готовится",
    chats: [
      {
        channel: "whatsapp",
        name: "Бекзат",
        text: "Можно 2 плова и 2 самсы на Ахунбаева 98, к 13:00?",
        reply: "Здравствуйте! 2 плова и 2 самсы, 1 300 сом. Привезём к 13:00.",
        title: "Плов ×2, самса ×2",
        when: "Сегодня, 13:00",
        how: "Доставка",
        sum: "1 300 сом",
      },
      {
        channel: "instagram",
        name: "Асель",
        text: "Нужен сет на 10 человек в офис в пятницу",
        reply: "Здравствуйте! Сет на 10 персон, 8 500 сом. Пятница, к 12:30?",
        title: "Офисный сет, 10 персон",
        when: "Пятница, 12:30",
        how: "Доставка",
        sum: "8 500 сом",
      },
      {
        channel: "telegram",
        name: "Руслан",
        text: "Заберу 3 бизнес-ланча через 20 минут",
        reply:
          "Принято! 3 бизнес-ланча, 1 050 сом, будут готовы через 20 минут.",
        title: "Бизнес-ланч ×3",
        when: "Через 20 минут",
        how: "Самовывоз",
        sum: "1 050 сом",
      },
    ],
  },
  {
    id: "auto",
    name: "Автосервис",
    where: true,
    handoff: "Передать мастеру",
    done: "Машина в работе",
    chats: [
      {
        channel: "whatsapp",
        name: "Эрлан",
        text: "Нужно поменять масло на Камри, есть время завтра утром?",
        reply:
          "Здравствуйте! Завтра в 9:00 свободно. Замена масла с фильтром, 2 800 сом.",
        title: "Замена масла и фильтра",
        when: "Завтра, 9:00",
        how: "Бокс 2",
        sum: "2 800 сом",
      },
      {
        channel: "telegram",
        name: "Самат",
        text: "Стучит подвеска спереди, можно на диагностику?",
        reply: "Да, приезжайте в среду к 14:00. Диагностика ходовой, 800 сом.",
        title: "Диагностика ходовой",
        when: "Среда, 14:00",
        how: "Бокс 1",
        sum: "800 сом",
      },
      {
        channel: "instagram",
        name: "Айбек",
        text: "Сколько стоит переобуть 4 колеса на R17?",
        reply:
          "Здравствуйте! Шиномонтаж R17, 4 колеса, 2 000 сом. Записать на субботу?",
        title: "Шиномонтаж R17",
        when: "Суббота, 11:00",
        how: "Бокс 3",
        sum: "2 000 сом",
      },
    ],
  },
  {
    id: "furniture",
    name: "Мебель",
    handoff: "Передать в цех",
    done: "Заказ в цехе",
    chats: [
      {
        channel: "instagram",
        name: "Гульмира",
        text: "Хочу шкаф-купе в прихожую, 2 метра. Сколько по времени?",
        reply:
          "Здравствуйте! Приедем на замер в пятницу. Изготовление 14 дней.",
        title: "Шкаф-купе, 2 м",
        when: "Замер: пятница",
        how: "Монтаж",
        sum: "от 45 000 сом",
      },
      {
        channel: "whatsapp",
        name: "Азамат",
        text: "Можно кухню как на фото, но в белом цвете?",
        reply: "Да, сделаем в белом. Пришлите размеры, посчитаем сегодня.",
        title: "Кухня, белый фасад",
        when: "Расчёт: сегодня",
        how: "Монтаж",
        sum: "по расчёту",
      },
      {
        channel: "telegram",
        name: "Ольга",
        text: "Когда привезут стол, который заказывала на прошлой неделе?",
        reply: "Стол готов, привезём в четверг с 10:00 до 13:00.",
        title: "Обеденный стол, дуб",
        when: "Четверг, 10:00–13:00",
        how: "Доставка",
        sum: "28 000 сом",
      },
    ],
  },
];

const stages = ["Чат", "Заказ", "Оплата", "Выдача"];

export function InboxDemo({
  waitlistHref,
  startWithAi = false,
}: {
  waitlistHref: string;
  startWithAi?: boolean;
}) {
  const [business, setBusiness] = useState(0);
  const [filter, setFilter] = useState<Channel | "all">("all");
  const [open, setOpen] = useState(0);
  // 0 new message, 1 replied, 2 draft order, 3 paid, 4 handed over
  const [step, setStep] = useState(0);
  // Who answers: the AI administrator, or a staff member who took over.
  const [ai, setAi] = useState(startWithAi);
  const [aiReplied, setAiReplied] = useState(false);

  const current = businesses[business];
  const chat = current.chats[open];
  const stage = step < 2 ? 0 : step - 1;
  const actions = ai
    ? [
        "Пусть ответит ИИ",
        "ИИ собирает заказ",
        "Подтвердить оплату",
        current.handoff,
      ]
    : ["Ответить клиенту", "Собрать заказ", "Отметить оплату", current.handoff];

  function pick(index: number) {
    setOpen(index);
    setStep(0);
    setAiReplied(false);
  }

  function next() {
    if (step === 0) setAiReplied(ai);
    setStep(step + 1);
  }

  return (
    <div className="mk-play">
      <div className="mk-play-bar">
        <div role="group" aria-label="Бизнес">
          {businesses.map(({ id, name }, index) => (
            <button
              key={id}
              type="button"
              aria-pressed={index === business}
              onClick={() => {
                setBusiness(index);
                setFilter("all");
                pick(0);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Кто отвечает" className="mk-play-mode">
          <button type="button" aria-pressed={ai} onClick={() => setAi(true)}>
            Отвечает ИИ
          </button>
          <button type="button" aria-pressed={!ai} onClick={() => setAi(false)}>
            Отвечаю сам
          </button>
        </div>
        <ol className="mk-play-stages" aria-label="Этапы">
          {stages.map((name, index) => (
            <li key={name} aria-current={index === stage ? "step" : undefined}>
              {name}
            </li>
          ))}
        </ol>
      </div>
      <div className="mk-play-body">
        <div className="mk-play-list">
          <div role="group" aria-label="Канал">
            <button
              type="button"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
            >
              Все
            </button>
            {(Object.keys(channelNames) as Channel[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                aria-label={channelNames[id]}
                onClick={() => setFilter(id)}
              >
                <img src={logo(id)} alt="" />
              </button>
            ))}
          </div>
          <ul>
            {current.chats.map(({ channel, name, text }, index) =>
              filter === "all" || filter === channel ? (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={index === open}
                    onClick={() => pick(index)}
                  >
                    <img src={logo(channel)} alt={channelNames[channel]} />
                    <span>
                      <strong>{name}</strong>
                      <span>{text}</span>
                    </span>
                  </button>
                </li>
              ) : null,
            )}
          </ul>
        </div>
        <div className="mk-play-thread" aria-live="polite">
          <header>
            <img src={logo(chat.channel)} alt="" />
            <strong>{chat.name}</strong>
            <span>{channelNames[chat.channel]}</span>
          </header>
          <div className="mk-play-messages" key={`${current.id}-${open}`}>
            <p>{chat.text}</p>
            {step >= 1 && (
              <p className={aiReplied ? "is-ai" : undefined}>
                {aiReplied && <small>ИИ-администратор</small>}
                {chat.reply}
              </p>
            )}
          </div>
          {step >= 2 && (
            <div className="mk-play-order">
              <div>
                <span>{step === 2 ? "Черновик заказа" : "Заказ"}</span>
                <b className={step >= 3 ? "is-paid" : undefined}>
                  {step === 2 ? "Новый" : step === 3 ? "Оплачен" : current.done}
                </b>
              </div>
              <strong>{chat.title}</strong>
              <dl>
                <div>
                  <dt>Когда</dt>
                  <dd>{chat.when}</dd>
                </div>
                <div>
                  <dt>{current.where ? "Где" : "Как"}</dt>
                  <dd>{chat.how}</dd>
                </div>
                <div>
                  <dt>Сумма</dt>
                  <dd>{chat.sum}</dd>
                </div>
              </dl>
            </div>
          )}
          <footer>
            {step < 4 ? (
              <>
                <button type="button" onClick={next}>
                  {actions[step]}
                </button>
                {ai && (
                  <button
                    type="button"
                    className="is-quiet"
                    onClick={() => setAi(false)}
                  >
                    Подключиться к диалогу
                  </button>
                )}
              </>
            ) : (
              <>
                <span>Готово. Так это работает и у вас.</span>
                <a href={waitlistHref}>Связаться с нами</a>
                <button
                  type="button"
                  className="is-quiet"
                  onClick={() => setStep(0)}
                >
                  Ещё раз
                </button>
              </>
            )}
          </footer>
        </div>
      </div>
      <p className="mk-play-note">
        Пример с вымышленными данными. ИИ-ответы подключаем первым компаниям при
        запуске.
      </p>
    </div>
  );
}

// The message is split into the facts the agent reads; each one fills a card field.
const samples = [
  {
    label: "Букет с доставкой",
    channel: "whatsapp" as Channel,
    name: "Айдана",
    parts: [
      { text: "Здравствуйте! Нужен " },
      { text: "букет из 15 пионов", field: 0 },
      { text: " " },
      { text: "на завтра к 18:00", field: 1 },
      { text: ", доставка " },
      { text: "на Токтогула, 125", field: 2 },
      { text: ". Для " },
      { text: "мамы, Гульнары", field: 3 },
      { text: ". В открытку: " },
      { text: "«С днём рождения!»", field: 4 },
    ],
    values: [
      "Пионы, 15 шт.",
      "Завтра, 18:00",
      "Токтогула, 125",
      "Гульнара (мама)",
      "С днём рождения!",
    ],
  },
  {
    label: "Самовывоз",
    channel: "instagram" as Channel,
    name: "Данияр",
    parts: [
      { text: "Добрый день, хочу " },
      { text: "25 красных роз", field: 0 },
      { text: ", заберу сам " },
      { text: "в субботу в 10 утра", field: 1 },
      { text: " " },
      { text: "из магазина", field: 2 },
      { text: ". Это " },
      { text: "жене, Асель", field: 3 },
      { text: ", открытку " },
      { text: "не нужно", field: 4 },
    ],
    values: [
      "Розы красные, 25 шт.",
      "Суббота, 10:00",
      "Самовывоз",
      "Асель (жена)",
      "Без открытки",
    ],
  },
];
const fields = ["Состав", "Когда", "Куда", "Получатель", "Открытка"];
const FILL_MS = 900;

export function AutofillDemo() {
  const [sample, setSample] = useState(0);
  // Number of fields already filled; fields.length means the draft is ready.
  const [filled, setFilled] = useState(0);
  const [saved, setSaved] = useState(false);
  const { parts, values, name, channel } = samples[sample];

  useEffect(() => {
    if (filled >= fields.length) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(
      () => setFilled(still ? fields.length : filled + 1),
      FILL_MS,
    );
    return () => clearTimeout(timer);
  }, [filled, sample]);

  function restart(index: number) {
    setSample(index);
    setFilled(0);
    setSaved(false);
  }

  const ready = filled >= fields.length;
  return (
    <div className="mk-fill">
      <div className="mk-fill-pick" role="group" aria-label="Пример сообщения">
        {samples.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === sample}
            onClick={() => restart(index)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          className="is-quiet"
          onClick={() => restart(sample)}
        >
          Показать ещё раз
        </button>
      </div>
      <div className="mk-fill-body">
        <div className="mk-fill-chat">
          <header>
            <img src={logo(channel)} alt="" />
            <strong>{name}</strong>
            <span>{channelNames[channel]}</span>
          </header>
          <p>
            {parts.map(({ text, field }) =>
              field === undefined ? (
                text
              ) : (
                <mark
                  key={text}
                  className={
                    field < filled
                      ? "is-read"
                      : field === filled
                        ? "is-reading"
                        : undefined
                  }
                >
                  {text}
                </mark>
              ),
            )}
          </p>
          <small>
            {ready
              ? "Агент прочитал сообщение и собрал черновик."
              : "Агент читает сообщение…"}
          </small>
        </div>
        <div className="mk-fill-card" aria-live="polite">
          <div className="mk-fill-card-head">
            <strong>Заказ</strong>
            <b className={saved ? "is-saved" : undefined}>
              {saved ? "Новый" : "Черновик"}
            </b>
          </div>
          <dl>
            {fields.map((label, index) => (
              <div
                key={label}
                className={index < filled ? "is-filled" : undefined}
              >
                <dt>{label}</dt>
                <dd>{index < filled ? values[index] : ""}</dd>
              </div>
            ))}
          </dl>
          <footer>
            {saved ? (
              <span>Сохранено. Заказ появился в списке на завтра.</span>
            ) : (
              <button
                type="button"
                disabled={!ready}
                onClick={() => setSaved(true)}
              >
                Проверить и сохранить
              </button>
            )}
          </footer>
        </div>
      </div>
      <p className="mk-play-note">
        Пример с вымышленными данными. Черновик всегда проверяет человек.
      </p>
    </div>
  );
}

// Scenario = when to write + what to write. The text is the shop's own template.
const scenarios = [
  {
    name: "Важная дата",
    when: "За 3 дня до даты из карточки клиента",
    text: "{имя}, здравствуйте! Через три дня {повод} у {получатель}. Собрать букет, как в прошлый раз: {состав}?",
  },
  {
    name: "Давно не заказывали",
    when: "Через 90 дней после последнего заказа",
    text: "{имя}, здравствуйте! Это {магазин}. Давно вас не видели. Подобрать для вас букет к выходным?",
  },
  {
    name: "После доставки",
    when: "На следующий день после вручения",
    text: "{имя}, спасибо за заказ! {получатель} получила букет. Будем рады отзыву!",
  },
];
const person: Record<string, string> = {
  имя: "Алина",
  магазин: "Цветочный дом",
  повод: "день рождения",
  получатель: "мамы",
  состав: "пионы, 15 шт.",
};
const fill = (text: string) =>
  text.replace(/\{([^}]+)\}/g, (token, key: string) => person[key] ?? token);

export function TemplateDemo() {
  const [active, setActive] = useState(0);
  const [texts, setTexts] = useState(scenarios.map(({ text }) => text));
  const text = texts[active];
  const update = (value: string) =>
    setTexts(texts.map((item, index) => (index === active ? value : item)));

  return (
    <div className="mk-fill">
      <div className="mk-fill-pick" role="group" aria-label="Сценарий">
        {scenarios.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mk-fill-body">
        <div className="mk-fill-card">
          <div className="mk-fill-card-head">
            <strong>Шаблон</strong>
            <b>{scenarios[active].when}</b>
          </div>
          <textarea
            aria-label="Текст шаблона"
            rows={5}
            value={text}
            onChange={(event) => update(event.target.value)}
          />
          <div className="mk-tpl-vars" role="group" aria-label="Подстановки">
            {Object.keys(person).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => update(`${text} {${key}}`)}
              >
                {`{${key}}`}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="is-quiet"
            onClick={() => update(scenarios[active].text)}
          >
            Вернуть исходный текст
          </button>
        </div>
        <div className="mk-fill-chat" aria-live="polite">
          <header>
            <img src={logo("whatsapp")} alt="" />
            <strong>Алина</strong>
            <span>так увидит клиент</span>
          </header>
          <p className="is-out">{fill(text)}</p>
          <small>
            Сообщение отправляет сотрудник. CRM готовит текст и напоминает, кому
            написать сегодня.
          </small>
        </div>
      </div>
      <p className="mk-play-note">
        Вымышленный пример. Измените текст слева и посмотрите, что получит
        клиент.
      </p>
    </div>
  );
}
