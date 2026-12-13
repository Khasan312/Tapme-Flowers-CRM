import { useEffect, useRef, useState } from "react";

// Demo orders are fictional; each one ends differently on purpose (delivery vs pickup).
const orders = [
  {
    from: "WhatsApp · Айдана",
    channel: "whatsapp",
    text: "Нужен букет пионов на завтра к 18:00, с открыткой",
    reply: "Здравствуйте! 15 пионов и открытка, 4 500 сом. Оформляю?",
    title: "Пионы, 15 шт. + открытка",
    when: "Завтра, 18:00",
    how: "Доставка",
    sum: "4 500 сом",
    middle: "Курьер в пути",
    done: "Доставлен",
  },
  {
    from: "Instagram · Данияр",
    channel: "instagram",
    text: "Сколько стоит 51 роза с доставкой сегодня?",
    reply: "Здравствуйте! 51 роза, 12 000 сом, привезём к 20:00.",
    title: "Розы красные, 51 шт.",
    when: "Сегодня, 20:00",
    how: "Доставка",
    sum: "12 000 сом",
    middle: "Курьер в пути",
    done: "Доставлен",
  },
  {
    from: "WhatsApp · Алина",
    channel: "whatsapp",
    text: "Можно забрать композицию в коробке в субботу утром?",
    reply: "Да, будет готова к 10:00. 3 200 сом.",
    title: "Композиция в коробке",
    when: "Суббота, 10:00",
    how: "Самовывоз",
    sum: "3 200 сом",
    middle: "Ждёт в магазине",
    done: "Выдан",
  },
];
const steps = [
  {
    label: "Клиент пишет",
    caption: "Сообщение пришло в Tapme. Ответить может любой сотрудник.",
  },
  {
    label: "Заказ",
    caption: "Tapme собрал заказ из переписки. Менеджер проверил и сохранил.",
  },
  {
    label: "Оплата",
    caption: "Клиент оплатил по QR-коду. Менеджер отметил оплату.",
  },
  {
    label: "Готово",
    caption:
      "Флорист и курьер видят свою часть. Клиент следит за статусом по ссылке.",
  },
];
const STEP_MS = 2600;

export function OrderFlow() {
  const [order, setOrder] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Autoplay waits until the block is on screen and stops at the last step.
  useEffect(() => {
    if (!playing || !inView || step >= steps.length - 1) return;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, inView, step]);

  const current = orders[order];
  const status = ["", "Новый", "Оплачен", current.done][step];

  return (
    <section
      ref={section}
      id="how-it-works"
      className="mk-flowbox"
      aria-labelledby="flow-title"
    >
      <div className="mk-flowbox-head">
        <h2 id="flow-title">Как сообщение становится заказом</h2>
        <div className="mk-flowbox-steps" role="group" aria-label="Шаги">
          {steps.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === step}
              onClick={() => {
                setPlaying(false);
                setStep(index);
              }}
            >
              <span>0{index + 1}</span> {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mk-flowbox-body">
        <div className="mk-flowbox-messages">
          <p>Выберите сообщение</p>
          {orders.map(({ from, channel, text }, index) => (
            <button
              key={from}
              type="button"
              aria-pressed={index === order}
              onClick={() => {
                setOrder(index);
                setStep(0);
                setPlaying(true);
              }}
            >
              <strong data-channel={channel}>{from}</strong>
              {text}
            </button>
          ))}
          <small>Пример с вымышленными данными</small>
        </div>
        <div className="mk-flowbox-panel" aria-live="polite">
          <div className="mk-flowbox-chat">
            <p>{current.text}</p>
            <p>{current.reply}</p>
          </div>
          {step === 0 ? (
            <div className="mk-flowbox-empty">Заказ появится здесь</div>
          ) : (
            <div className="mk-flowbox-order">
              <div className="mk-flowbox-order-head">
                <span>Заказ в Tapme</span>
                <b className={step >= 2 ? "is-paid" : undefined}>{status}</b>
              </div>
              <strong>{current.title}</strong>
              <dl>
                <div>
                  <dt>Когда</dt>
                  <dd>{current.when}</dd>
                </div>
                <div>
                  <dt>Как</dt>
                  <dd>{current.how}</dd>
                </div>
                <div>
                  <dt>Сумма</dt>
                  <dd>{current.sum}</dd>
                </div>
              </dl>
              {step >= 2 && (
                <p className="mk-flowbox-qr">
                  <i aria-hidden="true" />
                  QR-код отправлен клиенту в переписке. Оплата отмечена в
                  заказе.
                </p>
              )}
              {step >= 3 && (
                <p className="mk-flowbox-track">
                  <span>Флорист собрал</span>
                  <span>{current.middle}</span>
                  <span>{current.done}</span>
                </p>
              )}
            </div>
          )}
          <p className="mk-flowbox-caption">{steps[step].caption}</p>
        </div>
      </div>
    </section>
  );
}
