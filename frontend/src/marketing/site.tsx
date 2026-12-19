import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Headphones,
  Layers3,
  Menu,
  MessageCircle,
  Plus,
  Store,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandBadge } from "./brand";
import {
  features,
  guides,
  legalLinks,
  operator,
  questions,
  solutions,
  waitlist,
} from "./content";
import { legalDocuments } from "./legal";
import { AutofillDemo, InboxDemo, TemplateDemo } from "./play";
import { TabStage, useTabIndicator } from "./tab-motion";
import { siteUrl } from "./routes";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/unbounded/700.css";
import "./site.css";

type Link = { path: string; label: string };

const navigation = [
  {
    label: "Продукт",
    links: [
      { path: "product", label: "Возможности" },
      { path: "demo", label: "Интерактивное демо" },
      ...features.map((item) => ({
        path: `product/${item.id}`,
        label: item.title,
      })),
    ],
  },
  {
    label: "Решения",
    links: [
      { path: "solutions", label: "Все решения" },
      ...solutions.map((item) => ({
        path: `solutions/${item.id}`,
        label: item.title,
      })),
    ],
  },
  { label: "Компания", links: [{ path: "company", label: "О Tapme" }] },
  {
    label: "Помощь",
    links: [
      { path: "help", label: "База знаний" },
      { path: "faq", label: "Частые вопросы" },
      { path: "support", label: "Поддержка" },
    ],
  },
];

const titles: Record<string, string> = {
  flowers: "Tapme Flowers — CRM для цветочного магазина",
  product: "Возможности",
  solutions: "Решения",
  company: "О компании",
  help: "База знаний",
  support: "Поддержка",
  faq: "Частые вопросы",
  demo: "Интерактивное демо",
};
const icons = [MessageCircle, ClipboardList, Truck, Bell];
const solutionIcons = [BrandBadge, Store, Layers3];
const guideIcons = [CircleHelp, MessageCircle, ClipboardList, Truck];
const HEADER_CONDENSE_SCROLL_Y = 24;
const DESKTOP_HEADER_HOVER = "(width > 980px) and (any-hover: hover)";

function SiteLink({ link, current }: { link: Link; current?: string }) {
  return (
    <a
      href={siteUrl(link.path)}
      aria-current={current === link.path ? "page" : undefined}
    >
      {link.label}
    </a>
  );
}

function Logo() {
  return (
    <a className="mk-logo" href={siteUrl()} aria-label="Tapme, главная">
      <img
        className="mk-logo-word"
        src={siteUrl("brand/tapme-wordmark.svg")}
        alt="tapme"
      />
    </a>
  );
}

function Header({ path }: { path: string }) {
  const [condensed, setCondensed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<{
    index: number;
    fromHover: boolean;
  } | null>(null);
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const groupButtons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function syncHeader() {
      setCondensed(window.scrollY > HEADER_CONDENSE_SCROLL_Y);
    }

    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, []);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) nav.current?.querySelector("a")?.focus();
  }, [mobileOpen]);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;

      const focusInHeader = header.current?.contains(document.activeElement);
      if (openGroup) {
        if (focusInHeader) groupButtons.current[openGroup.index]?.focus();
        setOpenGroup(null);
      } else if (mobileOpen) {
        if (focusInHeader) menuButton.current?.focus();
        setMobileOpen(false);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen, openGroup]);

  return (
    <header
      className={`mk-header${condensed ? " is-condensed" : ""}`}
      ref={header}
    >
      <div className="mk-header-inner">
        <Logo />
        <nav
          id="site-navigation"
          ref={nav}
          className={`mk-nav${mobileOpen ? " is-open" : ""}`}
          aria-label="Основная навигация"
        >
          <SiteLink link={{ path: "", label: "Главная" }} current={path} />
          {navigation.slice(0, 1).map(({ label, links }, index) => {
            const isOpen = openGroup?.index === index;

            function closeHoverMenu() {
              setOpenGroup((current) =>
                current?.index === index && current.fromHover ? null : current,
              );
            }

            return (
              <div
                className="mk-nav-group"
                key={label}
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    window.matchMedia(DESKTOP_HEADER_HOVER).matches &&
                    !document.activeElement?.closest(".mk-nav-group ul")
                  ) {
                    setOpenGroup((current) =>
                      current?.index === index
                        ? current
                        : { index, fromHover: true },
                    );
                  }
                }}
                onPointerLeave={(event) => {
                  if (!event.currentTarget.contains(document.activeElement)) {
                    closeHoverMenu();
                  }
                }}
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(event.relatedTarget) &&
                    !event.currentTarget.matches(":hover")
                  ) {
                    closeHoverMenu();
                  }
                }}
              >
                <button
                  type="button"
                  ref={(node) => {
                    groupButtons.current[index] = node;
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`site-menu-${index}`}
                  onClick={() =>
                    setOpenGroup((current) =>
                      current?.index === index && !current.fromHover
                        ? null
                        : { index, fromHover: false },
                    )
                  }
                >
                  {label}
                  <ChevronDown size={13} aria-hidden="true" />
                </button>
                <ul id={`site-menu-${index}`} inert={!isOpen}>
                  {links.map((link) => (
                    <li key={link.path}>
                      <SiteLink link={link} current={path} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <SiteLink
            link={{ path: "flowers", label: "Tapme Flowers" }}
            current={path}
          />
          <SiteLink link={{ path: "faq", label: "Вопросы" }} current={path} />
          <a className="mk-mobile-demo" href={siteUrl("demo")}>
            Попробовать демо
          </a>
        </nav>
        <div className="mk-header-actions">
          {path === "flowers" ? (
            <a className="mk-login" href={siteUrl("login")}>
              Войти
            </a>
          ) : null}
          <a
            className="mk-btn mk-btn-dark mk-header-demo"
            href={`${siteUrl()}#waitlist`}
          >
            Связаться с нами
          </a>
          <button
            className="mk-menu-toggle"
            type="button"
            ref={menuButton}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
            aria-controls="site-navigation"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setOpenGroup(null);
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

const footerGroups = [
  {
    title: "Продукт",
    links: [
      { path: "flowers", label: "Tapme Flowers" },
      { path: "demo", label: "Интерактивное демо" },
      { path: "product", label: "Возможности" },
      // The header shows the login only on the Flowers page; shop staff who open
      // the main page still need a way into the CRM.
      { path: "login", label: "Вход для клиентов" },
    ],
  },
  {
    title: "Компания",
    links: [
      { path: "company", label: "О Tapme" },
      { path: "support", label: "Поддержка" },
      { path: "faq", label: "Частые вопросы" },
    ],
  },
];

function Footer() {
  const ruLegal = legalLinks.filter((link) => !link.path.startsWith("en/"));
  const enLegal = legalLinks.filter((link) => link.path.startsWith("en/"));
  return (
    <footer className="mk-footer">
      <div className="mk-wrap">
        <div className="mk-footer-main">
          <div className="mk-footer-brand">
            <Logo />
            <p>ИИ-администратор для бизнеса в мессенджерах.</p>
            <ul className="mk-footer-contacts">
              <li>
                <a href={operator.phoneHref}>{operator.phone}</a>
              </li>
              <li>
                <a href={`mailto:${operator.supportEmail}`}>
                  {operator.supportEmail}
                </a>
              </li>
              <li>{operator.location}</li>
            </ul>
          </div>
          {footerGroups.map((group) => (
            <nav
              key={group.title}
              className="mk-footer-col"
              aria-label={group.title}
            >
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.path}>
                    <a href={siteUrl(link.path)}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav className="mk-footer-col" aria-label="Правовая информация">
            <h2>Документы</h2>
            <ul>
              {ruLegal.map((link) => (
                <li key={link.path}>
                  <a href={siteUrl(link.path)}>{link.label}</a>
                </li>
              ))}
            </ul>
            <ul className="mk-footer-en" lang="en">
              {enLegal.map((link) => (
                <li key={link.path}>
                  <a href={siteUrl(link.path)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mk-footer-bottom">
          <span>
            © {new Date().getFullYear()} Tapme · {operator.name}
          </span>
        </div>
      </div>
    </footer>
  );
}

function Card({
  title,
  description,
  path,
  icon: Icon,
}: {
  title: string;
  description: string;
  path: string;
  icon: LucideIcon | typeof BrandBadge;
}) {
  return (
    <a className="mk-card" href={siteUrl(path)}>
      <span className="mk-card-icon">
        <Icon size={21} aria-hidden="true" />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      <ArrowUpRight className="mk-card-arrow" size={19} aria-hidden="true" />
    </a>
  );
}

function FAQ({ limit = questions.length }: { limit?: number }) {
  return (
    <div className="mk-faq-list">
      {questions.slice(0, limit).map(({ title, answer }) => (
        <details key={title}>
          <summary>
            {title}
            <Plus size={19} aria-hidden="true" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

// With the Google Form entry ids set, the answer is sent from the page and lands in the
// form's response sheet. Without them (or without JavaScript) the form opens Google Forms.
function WaitlistForm({ id, flowers }: { id?: string; flowers?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const inPage = Boolean(waitlist.shopEntry && waitlist.phoneEntry);

  if (state === "sent") {
    return (
      <p id={id} className="mk-waitlist-done" role="status">
        Спасибо, заявка у нас. Напишем вам в WhatsApp в ближайшее время.
      </p>
    );
  }

  return (
    <form
      id={id}
      className="mk-waitlist"
      action={`${waitlist.formUrl}/viewform`}
      method="get"
      target="_blank"
      rel="noopener"
      onSubmit={(event) => {
        if (!inPage) return;
        event.preventDefault();
        setState("sending");
        // Google answers with an opaque response, so a network error is the only failure we can see.
        fetch(`${waitlist.formUrl}/formResponse`, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams(
            new FormData(event.currentTarget) as unknown as Record<
              string,
              string
            >,
          ),
        }).then(
          () => setState("sent"),
          () => {
            setState("idle");
            window.open(`${waitlist.formUrl}/viewform`, "_blank", "noopener");
          },
        );
      }}
    >
      <input
        type="text"
        name={waitlist.shopEntry || undefined}
        aria-label={flowers ? "Название магазина" : "Название компании"}
        placeholder={flowers ? "Название магазина" : "Название компании"}
        autoComplete="organization"
        required={inPage}
      />
      {flowers ? (
        <input
          type="hidden"
          name={waitlist.businessEntry || undefined}
          value="Цветы"
        />
      ) : (
        <input
          type="text"
          name={waitlist.businessEntry || undefined}
          aria-label="Чем вы занимаетесь"
          placeholder="Чем вы занимаетесь"
        />
      )}
      <input
        type="tel"
        name={waitlist.phoneEntry || undefined}
        aria-label="Номер WhatsApp"
        placeholder="Номер WhatsApp"
        autoComplete="tel"
        required={inPage}
      />
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Отправляем…" : "Связаться с нами"}
      </button>
    </form>
  );
}

function WaitlistNote() {
  return (
    <p className="mk-waitlist-note">
      Напишем вам в WhatsApp. Отправляя форму, вы принимаете{" "}
      <a href={siteUrl("privacy")}>политику конфиденциальности</a>.
    </p>
  );
}

function CTA({ flowers }: { flowers?: boolean }) {
  return (
    <section className="mk-wrap mk-section">
      <div className="mk-cta">
        <span className="mk-kicker">Связаться с нами</span>
        <h2>{flowers ? waitlist.flowersOffer : waitlist.offer}</h2>
        <p>
          {flowers
            ? "Успейте до главных дней года: 14 февраля и 8 Марта. Подключим WhatsApp и Instagram и настроим CRM вместе с вами."
            : "Расскажите, как вы принимаете заказы. Подключим WhatsApp и Instagram и соберём Tapme под ваш бизнес."}
        </p>
        <WaitlistForm flowers={flowers} />
        <WaitlistNote />
      </div>
    </section>
  );
}

// Official logo files are added by hand; see channel-logos/README.md.
const channelLogos = import.meta.glob<string>(
  "./channel-logos/*.{svg,png,webp}",
  { eager: true, import: "default", query: "?url" },
);
const channels = [
  {
    id: "whatsapp",
    name: "WhatsApp",
  },
  {
    id: "instagram",
    name: "Instagram",
  },
  {
    id: "telegram",
    name: "Telegram",
  },
];
const channelLogo = (id: string) =>
  Object.entries(channelLogos).find(([file]) =>
    file.startsWith(`./channel-logos/${id}.`),
  )?.[1];
// Real Tapme Flowers screens captured with demo data, in the order an order moves.
const screens = [
  {
    id: "orders",
    tab: "Заказы",
    image: "orders",
    alt: "Экран заказов Tapme Flowers: карточки заказов на сегодня и задачи",
    title: "Все заказы на сегодня на одном экране",
    text: "Видно, что собрать, что опаздывает и что не оплачено. Заказ создаётся из переписки, без тетради и таблиц.",
    path: "product/orders",
  },
  {
    id: "order",
    tab: "Карточка заказа",
    image: "order",
    alt: "Карточка заказа Tapme Flowers: состав, получатель, сумма и этапы",
    title: "Состав, получатель и оплата в одной карточке",
    text: "Менеджер отмечает оплату, флорист видит, что собрать, и заказ переходит по этапам до вручения.",
    path: "product/orders",
  },
  {
    id: "delivery",
    tab: "Доставка",
    image: "deliveries",
    alt: "Экран доставки Tapme Flowers: заказы по окнам и маршруты курьеров",
    title: "Курьер знает адрес и время, клиент видит статус",
    text: "Заказы разложены по окнам доставки. Покупателю уходит ссылка, по которой он следит за букетом.",
    path: "product/delivery",
  },
  {
    id: "reminders",
    tab: "Напоминания",
    image: "reminders",
    alt: "Экран напоминаний Tapme Flowers: кому написать сегодня по важным датам",
    title: "CRM подскажет, кому написать сегодня",
    text: "Дни рождения и годовщины клиентов сохраняются из заказов и возвращаются напоминанием перед датой.",
    path: "product/customers",
  },
];

function ProductScreens() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const { list, indicator } = useTabIndicator(active);
  const screen = screens[active];

  return (
    <section
      id="how-it-works"
      className="mk-screens"
      aria-labelledby="screens-title"
    >
      <div className="mk-screens-head">
        <h2 id="screens-title">Как это выглядит в работе</h2>
        <div
          ref={list}
          role="tablist"
          aria-label="Экраны Tapme Flowers"
          className="mk-tabs"
        >
          {indicator}
          {screens.map(({ id, tab }, index) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`screen-tab-${id}`}
              aria-selected={index === active}
              aria-controls="screen-panel"
              onClick={() => {
                setDirection(index - active);
                setActive(index);
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div
        id="screen-panel"
        role="tabpanel"
        aria-labelledby={`screen-tab-${screen.id}`}
        className="mk-screens-panel"
      >
        <div
          className="mk-screens-text mk-tab-enter"
          data-direction={direction < 0 ? "back" : "forward"}
          key={screen.id}
        >
          <h3>{screen.title}</h3>
          <p>{screen.text}</p>
          <a className="mk-text-link" href={siteUrl(screen.path)}>
            Подробнее <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <img
          key={screen.image}
          className="mk-tab-enter"
          data-direction={direction < 0 ? "back" : "forward"}
          src={siteUrl(`screens/${screen.image}.jpg`)}
          alt={screen.alt}
          width={1200}
          height={718}
        />
      </div>
      <p className="mk-screens-note">
        Настоящие экраны Tapme Flowers с демонстрационными данными.
      </p>
    </section>
  );
}

function Channels() {
  return (
    <ul className="mk-channels" aria-label="Каналы">
      {channels.map(({ id, name }) => {
        const logo = channelLogo(id);
        return (
          <li key={id} data-channel={id}>
            {logo ? (
              <img src={logo} alt="" />
            ) : (
              <i className="mk-channel-dot" aria-hidden="true" />
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );
}

// Fictional conversations from different trades: the main site is not about one business.
const inbox = [
  {
    channel: "whatsapp",
    name: "Айдана",
    text: "Можно заказать торт на субботу к 12:00?",
    time: "10:42",
    tag: "Ответил ИИ",
  },
  {
    channel: "instagram",
    name: "Данияр",
    text: "Сколько стоит доставка сегодня?",
    time: "10:40",
    tag: "Ждёт ответа",
  },
  {
    channel: "whatsapp",
    name: "Алина",
    text: "Оплатила, чек отправила",
    time: "10:31",
    tag: "Оплачен",
  },
  {
    channel: "instagram",
    name: "Тимур",
    text: "Хочу записаться на завтра, 15:00",
    time: "10:18",
    tag: "Записал ИИ",
  },
];

function Inbox() {
  return (
    <figure className="mk-inbox">
      <ul className="mk-inbox-sources" aria-label="Каналы">
        {channels.map(({ id, name }) => (
          <li key={id}>
            <img src={channelLogo(id)} alt="" />
            {name}
          </li>
        ))}
      </ul>
      <div className="mk-inbox-join" aria-hidden="true" />
      <div className="mk-inbox-card">
        <div className="mk-inbox-head">
          <strong>Все чаты в Tapme</strong>
          <span>4 новых</span>
        </div>
        <ul>
          {inbox.map(({ channel, name, text, time, tag }) => (
            <li key={name}>
              <img src={channelLogo(channel)} alt="" />
              <div>
                <strong>{name}</strong>
                <span>{text}</span>
              </div>
              <div>
                <time>{time}</time>
                <b data-tag={tag}>{tag}</b>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>Пример с вымышленными данными</figcaption>
    </figure>
  );
}

function Hero({ flowers }: { flowers?: boolean }) {
  return (
    <section className="mk-hero">
      <div className="mk-wrap">
        <span className="mk-offer">
          <i className="mk-kicker-dot" aria-hidden="true" />{" "}
          {flowers ? waitlist.flowersOffer : waitlist.offer}
        </span>
        {flowers ? (
          <h1>
            От сообщения <em>до вручённого</em> букета
          </h1>
        ) : (
          <h1>
            <span className="mk-nowrap">ИИ-администратор</span>{" "}
            <em>для бизнеса</em> в мессенджерах
          </h1>
        )}
        <p>
          {flowers
            ? "Tapme Flowers — CRM для цветочного магазина: переписка из WhatsApp и Instagram, заказы, флористы и доставка. Подключим и настроим сами."
            : "Отвечает клиентам в WhatsApp, Instagram и Telegram, собирает заказы и передаёт их команде. Вы подключаетесь, когда нужно."}
        </p>
        <WaitlistForm id="waitlist" flowers={flowers} />
        <WaitlistNote />
        {flowers ? (
          <>
            <Channels />
            <figure className="mk-hero-screen">
              <img
                src={siteUrl("screens/orders.jpg")}
                alt="Экран заказов Tapme Flowers с демонстрационными данными"
                width={1440}
                height={900}
              />
            </figure>
          </>
        ) : (
          <Inbox />
        )}
      </div>
    </section>
  );
}

function Trust() {
  return (
    <ul className="mk-trust" aria-label="Данные и безопасность">
      <li>
        <strong>Официальные API Meta.</strong> Магазин сам подключает WhatsApp и
        Instagram.
      </li>
      <li>
        <strong>Данные в ЕС.</strong> Не продаём и не используем для рекламы.{" "}
        <a href={siteUrl("privacy")}>Политика</a>
      </li>
      <li>
        <strong>Удаление по запросу</strong> за 30 дней.{" "}
        <a href={siteUrl("data-deletion")}>Как это сделать</a>
      </li>
      <li>
        <strong>ИИ в рамках вашего бизнеса.</strong> Отвечает только по данным
        магазина и передаёт диалог сотруднику.
      </li>
    </ul>
  );
}

function Flowers() {
  return (
    <>
      <Hero flowers />
      <div className="mk-wrap">
        <ProductScreens />
        <div className="mk-demo-cta">
          <div>
            <strong>Попробуйте сами, без регистрации</strong>
            <span>
              Ответьте клиенту, соберите заказ и передайте его флористу. Две
              минуты.
            </span>
          </div>
          <a className="mk-btn mk-btn-dark" href={siteUrl("demo")}>
            Открыть демо <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <Trust />
      </div>
      <CTA flowers />
    </>
  );
}

// Every feature is shown working, not described: pick a tab and try it.
const featureTabs = [
  {
    id: "chats",
    tab: "Отвечает в чатах",
    line: "WhatsApp, Instagram и Telegram в одном окне. ИИ отвечает клиенту по данным вашего магазина, а сотрудник подключается в любой момент.",
    path: "product/chats",
  },
  {
    id: "orders",
    tab: "Собирает заказ",
    line: "ИИ читает переписку и сам заполняет карточку заказа. Вы проверяете и сохраняете.",
    path: "product/orders",
  },
  {
    id: "delivery",
    tab: "Ведёт доставку",
    line: "Заказы разложены по окнам, курьер знает адрес, клиент видит статус по ссылке.",
    path: "product/delivery",
  },
  {
    id: "reminders",
    tab: "Напоминает клиентам",
    line: "Подскажет, кому написать сегодня перед важной датой. Текст сообщения ваш: измените шаблон и посмотрите.",
    path: "product/customers",
  },
];

function FeatureTabs() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const { list, indicator } = useTabIndicator(active);
  const feature = featureTabs[active];

  return (
    <section
      id="features"
      className="mk-screens"
      aria-labelledby="features-title"
    >
      <div className="mk-screens-head">
        <h2 id="features-title">Что делает ИИ-администратор</h2>
        <div
          ref={list}
          role="tablist"
          aria-label="Возможности Tapme"
          className="mk-tabs"
        >
          {indicator}
          {featureTabs.map(({ id, tab }, index) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`feature-tab-${id}`}
              aria-selected={index === active}
              aria-controls="feature-panel"
              onClick={() => {
                setDirection(index - active);
                setActive(index);
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div
        id="feature-panel"
        role="tabpanel"
        aria-labelledby={`feature-tab-${feature.id}`}
      >
        <TabStage id={feature.id} direction={direction}>
          <div className="mk-feature-panel">
            <p>
              {feature.line}{" "}
              <a className="mk-text-link" href={siteUrl(feature.path)}>
                Подробнее <ArrowRight size={17} aria-hidden="true" />
              </a>
            </p>
            {feature.id === "chats" && (
              <InboxDemo waitlistHref="#waitlist" startWithAi />
            )}
            {feature.id === "orders" && <AutofillDemo />}
            {feature.id === "reminders" && <TemplateDemo />}
            {feature.id === "delivery" && (
              <figure className="mk-feature-screen">
                <img
                  src={siteUrl("screens/deliveries.jpg")}
                  alt="Экран доставки Tapme Flowers: заказы по окнам и маршруты курьеров"
                  width={1200}
                  height={718}
                  loading="lazy"
                />
                <figcaption>
                  Настоящий экран Tapme Flowers с демонстрационными данными.
                </figcaption>
              </figure>
            )}
          </div>
        </TabStage>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <div className="mk-wrap">
        <FeatureTabs />
        <section
          id="products"
          className="mk-tailor"
          aria-labelledby="tailor-title"
        >
          <h2 id="tailor-title">Соберём Tapme под ваш бизнес</h2>
          <div className="mk-products">
            <article className="mk-product is-ready">
              <span className="mk-status">Уже работает</span>
              <h3>Tapme Flowers</h3>
              <p>Готовая версия для цветочных магазинов.</p>
              <a className="mk-btn mk-btn-dark" href={siteUrl("flowers")}>
                Открыть Tapme Flowers{" "}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </article>
            <article className="mk-product">
              <span className="mk-status">Под заказ</span>
              <h3>Tapme для вашего бизнеса</h3>
              <p>
                Торты, салон, одежда, еда, автосервис, мебель: настроим этапы
                под вас.
              </p>
              <a className="mk-btn mk-btn-light" href="#waitlist">
                Обсудить свою версию
              </a>
            </article>
          </div>
        </section>
        <Trust />
      </div>
      <section
        className="mk-wrap mk-section mk-faq-section mk-faq-home"
        aria-labelledby="home-faq-title"
      >
        <div className="mk-section-head">
          <span className="mk-kicker">ПОМОЩЬ</span>
          <h2 id="home-faq-title">Частые вопросы</h2>
          <p>
            Как попробовать CRM без аккаунта, подключить WhatsApp и Instagram и
            дать доступ команде.
          </p>
          <a className="mk-text-link" href={siteUrl("faq")}>
            Все вопросы <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <FAQ limit={5} />
        <a className="mk-faq-contact" href={siteUrl("support")}>
          <span className="mk-faq-contact-icon">
            <Headphones size={19} aria-hidden="true" />
          </span>
          <span>
            <strong>Не нашли ответ?</strong>
            <span>Перейти в поддержку</span>
          </span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </section>
      <CTA />
    </>
  );
}

function Intro({
  kicker,
  title,
  description,
  children,
}: {
  kicker: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mk-intro">
      <div className="mk-wrap">
        <span className="mk-kicker">{kicker}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>
    </section>
  );
}

function DemoLink() {
  return (
    <a className="mk-btn mk-btn-dark" href={siteUrl("demo")}>
      Попробовать демо <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

function Subpage({ path }: { path: string }) {
  const [group, detail] = path.split("/");
  const feature = features.find((item) => path === `product/${item.id}`);
  const solution = solutions.find((item) => path === `solutions/${item.id}`);
  const guide = guides.find((item) => path === `help/${item.id}`);
  const item = feature ?? solution ?? guide;
  const document = Object.hasOwn(legalDocuments, path)
    ? legalDocuments[path]
    : undefined;

  if (document)
    return (
      <div lang={document.lang}>
        <Intro
          kicker={document.lang === "en" ? "LEGAL" : "ПРАВОВАЯ ИНФОРМАЦИЯ"}
          title={document.title}
        />
        <article className="mk-wrap mk-section mk-article">
          <p className="mk-legal-notice">{document.notice}</p>
          <nav
            className="mk-legal-toc"
            aria-label={document.lang === "en" ? "Contents" : "Содержание"}
          >
            {document.sections.map(({ title }, i) => (
              <a key={title} href={`#section-${i + 1}`}>
                {title}
              </a>
            ))}
          </nav>
          {document.sections.map(({ title, paragraphs }, i) => (
            <section id={`section-${i + 1}`} key={title}>
              <h2>{title}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <nav
            className="mk-related"
            aria-label={
              document.lang === "en" ? "Other documents" : "Другие документы"
            }
          >
            {legalLinks
              .filter((link) => link.path !== path)
              .map((link) => (
                <a key={link.path} href={siteUrl(link.path)}>
                  {link.label}
                </a>
              ))}
          </nav>
        </article>
      </div>
    );

  if (path === "product/chats")
    return (
      <>
        <Intro
          kicker="ПРОДУКТ"
          title="Переписка с клиентами"
          description="WhatsApp, Instagram и Telegram в одном окне. Отвечайте клиенту и оформляйте заказ, не выходя из диалога."
        />
        <section className="mk-wrap mk-page-demo">
          <InboxDemo waitlistHref={`${siteUrl()}#waitlist`} />
          <div className="mk-page-block">
            <h2>Что есть в разделе «Чаты»</h2>
            <ul className="mk-page-facts">
              <li>
                <strong>Один список на все каналы</strong>
                Сообщения из разных мессенджеров приходят в общий список. Фильтр
                по каналу остаётся под рукой.
              </li>
              <li>
                <strong>Видно, кто ждёт ответа</strong>
                Отдельные вкладки: все диалоги, ждут ответа, мои и архив.
              </li>
              <li>
                <strong>Папки под ваш порядок</strong>
                Соберите чаты в группы: например, оптовые клиенты или предзаказы
                к празднику.
              </li>
              <li>
                <strong>Поиск по имени и телефону</strong>
                Клиент находится за секунды, даже если писал полгода назад.
              </li>
              <li>
                <strong>Заказы и карточка клиента рядом</strong>
                Справа от переписки видно, что человек заказывал раньше и что в
                работе сейчас.
              </li>
              <li>
                <strong>Заказ прямо из диалога</strong>
                Черновик собирается из сообщений. Менеджер проверяет и
                сохраняет.
              </li>
            </ul>
          </div>
          <div className="mk-page-block">
            <h2>Каналы</h2>
            <ul className="mk-page-facts">
              <li>
                <strong>WhatsApp</strong>
                Номер магазина для заказов: переписка, фото и QR-код оплаты.
                Подключается через официальную платформу Meta.
              </li>
              <li>
                <strong>Instagram</strong>
                Сообщения в Direct профессионального аккаунта магазина.
              </li>
              <li>
                <strong>Telegram</strong>
                Переписка с аккаунта магазина через бота Tapme.
              </li>
            </ul>
          </div>
        </section>
        <CTA />
      </>
    );

  if (path === "product/customers")
    return (
      <>
        <Intro
          kicker="ПРОДУКТ"
          title="Клиенты и напоминания"
          description="CRM помнит даты и покупки каждого клиента и подсказывает, кому написать сегодня. Текст сообщения ваш."
        />
        <section className="mk-wrap mk-page-demo">
          <TemplateDemo />
          <div className="mk-page-block">
            <h2>Зачем это нужно</h2>
            <ul className="mk-page-facts">
              <li>
                <strong>Повод повторяется каждый год</strong>
                День рождения мамы, годовщина, 8 Марта. Клиент, которому
                напомнили вовремя, заказывает у вас, а не ищет магазин заново.
              </li>
              <li>
                <strong>Постоянный клиент дешевле нового</strong>
                Написать тому, кто уже покупал, ничего не стоит. Нового клиента
                приходится привлекать рекламой.
              </li>
              <li>
                <strong>Память магазина, а не одного сотрудника</strong>
                Даты и предпочтения хранятся в CRM и не уходят вместе с
                менеджером или его телефоном.
              </li>
            </ul>
          </div>
          <div className="mk-page-block">
            <h2>Свои шаблоны</h2>
            <ul className="mk-page-facts">
              <li>
                <strong>Сценарий = когда написать + что написать</strong>
                Важная дата, долгая пауза в заказах, сообщение после доставки.
                Можно добавить свой сценарий.
              </li>
              <li>
                <strong>Текст под ваш голос</strong>
                Напишите шаблон своими словами. Имя, повод, получатель, состав,
                дата и сумма подставятся сами.
              </li>
              <li>
                <strong>Проверка перед запуском</strong>
                Отправьте тест себе в WhatsApp и посмотрите, как выглядит
                сообщение.
              </li>
              <li>
                <strong>Шаблоны для всей команды</strong>
                Сохранённые тексты доступны сотрудникам магазина. Менять
                сценарии может владелец.
              </li>
            </ul>
          </div>
          <div className="mk-page-block">
            <h2>Напоминания без спама</h2>
            <ul className="mk-page-facts">
              <li>
                <strong>Только с согласием клиента</strong>
                Напоминания идут тем, кто разрешил себе писать.
              </li>
              <li>
                <strong>Пауза между сообщениями</strong>
                Вы задаёте минимум дней между сообщениями одному клиенту и лимит
                новых напоминаний в день.
              </li>
              <li>
                <strong>Пауза при жалобе</strong>
                Если у клиента открыта жалоба, напоминания ему не готовятся.
              </li>
              <li>
                <strong>Отправляет человек</strong>
                CRM готовит текст и список на сегодня. Сотрудник проверяет и
                отправляет сообщение сам.
              </li>
            </ul>
            <img
              className="mk-page-screen"
              src={siteUrl("screens/reminders.jpg")}
              alt="Экран напоминаний Tapme Flowers: кому написать сегодня по важным датам"
              width={1200}
              height={718}
              loading="lazy"
            />
          </div>
        </section>
        <CTA flowers />
      </>
    );

  if (path === "product/orders")
    return (
      <>
        <Intro
          kicker="ПРОДУКТ"
          title="Заказы и оплаты"
          description="Агент читает переписку и сам заполняет карточку заказа. Вам остаётся проверить и сохранить."
        />
        <section className="mk-wrap mk-page-demo">
          <AutofillDemo />
          <div className="mk-page-block">
            <h2>Как агент заполняет заказ</h2>
            <ul className="mk-page-facts">
              <li>
                <strong>Читает сообщения клиента</strong>
                Находит в переписке состав, дату и время, адрес, получателя и
                текст открытки.
              </li>
              <li>
                <strong>Собирает черновик</strong>
                Поля карточки заполняются сами. То, чего в переписке нет,
                остаётся пустым.
              </li>
              <li>
                <strong>Решение за человеком</strong>
                Менеджер проверяет черновик, правит и сохраняет. Без этого заказ
                не создаётся.
              </li>
            </ul>
          </div>
          <div className="mk-page-block">
            <h2>Что есть в карточке заказа</h2>
            <ul className="mk-page-facts">
              <li>
                <strong>Состав с ценами</strong>
                Каждая позиция отдельно, сумма считается сама.
              </li>
              <li>
                <strong>Клиент и получатель</strong>
                Кто заказал и кому вручить хранятся отдельно.
              </li>
              <li>
                <strong>Оплата</strong>
                QR-код уходит клиенту в переписку. Менеджер отмечает оплату, и
                неоплаченные заказы видно сразу.
              </li>
              <li>
                <strong>Этапы</strong>
                Новый, у флориста, собран, вручён. Каждый сотрудник видит свою
                часть.
              </li>
            </ul>
            <img
              className="mk-page-screen"
              src={siteUrl("screens/order.jpg")}
              alt="Карточка заказа Tapme Flowers: состав, получатель, сумма и этапы"
              width={1200}
              height={718}
              loading="lazy"
            />
          </div>
        </section>
        <CTA flowers />
      </>
    );

  if (item) {
    const steps = guide?.steps ?? feature?.points ?? solution?.points ?? [];
    const parent =
      group === "help"
        ? "База знаний"
        : group === "solutions"
          ? "Все решения"
          : "Все возможности";
    return (
      <>
        <Intro
          kicker={
            group === "help"
              ? "БАЗА ЗНАНИЙ"
              : group === "solutions"
                ? "РЕШЕНИЯ"
                : "ПРОДУКТ"
          }
          title={item.title}
          description={item.description}
        />
        <div className="mk-wrap mk-section mk-article">
          <a className="mk-text-link" href={siteUrl(group)}>
            <ArrowLeft size={17} /> {parent}
          </a>
          <h2>{guide ? "Пошаговая инструкция" : "Как это работает"}</h2>
          <ol className="mk-steps">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {guide ? (
            <a className="mk-btn mk-btn-dark" href={siteUrl("login")}>
              Войти в CRM <ArrowUpRight size={17} />
            </a>
          ) : (
            <DemoLink />
          )}
        </div>
      </>
    );
  }

  if (path === "product" || path === "solutions" || path === "help") {
    const isProduct = path === "product";
    const isHelp = path === "help";
    const items = isProduct ? features : isHelp ? guides : solutions;
    const cardIcons = isProduct ? icons : isHelp ? guideIcons : solutionIcons;
    return (
      <>
        <Intro
          kicker={isProduct ? "ПРОДУКТ" : isHelp ? "ПОМОЩЬ" : "РЕШЕНИЯ"}
          title={
            isProduct
              ? "Рабочее пространство цветочного магазина"
              : isHelp
                ? "База знаний"
                : "Решения для цветочного бизнеса"
          }
          description={
            isProduct
              ? "Инструменты для команды, которая принимает заказы, собирает букеты и доставляет их."
              : isHelp
                ? "Короткие инструкции по входу, настройке каналов и первым заказам."
                : "От небольшой студии до магазина с несколькими филиалами."
          }
        />
        <section className="mk-wrap mk-section">
          <div
            className={`mk-grid${path === "solutions" ? " mk-grid-three" : ""}`}
          >
            {items.map((entry, i) => (
              <Card
                key={entry.id}
                {...entry}
                icon={cardIcons[i]}
                path={`${path}/${entry.id}`}
              />
            ))}
          </div>
        </section>
        {isHelp ? (
          <section className="mk-wrap mk-section mk-faq-section">
            <div className="mk-section-head">
              <h2>Частые вопросы</h2>
              <a className="mk-text-link" href={siteUrl("support")}>
                Поддержка <ArrowRight size={17} />
              </a>
            </div>
            <FAQ />
          </section>
        ) : (
          <CTA />
        )}
      </>
    );
  }

  if (path === "flowers") return <Flowers />;
  if (path === "demo")
    return (
      <>
        <Intro
          kicker="ИНТЕРАКТИВНОЕ ДЕМО"
          title="Попробуйте Tapme"
          description="Выберите бизнес, откройте сообщение и доведите заказ от ответа клиенту до выдачи."
        />
        <section className="mk-wrap mk-page-demo">
          <InboxDemo waitlistHref={`${siteUrl()}#waitlist`} />
        </section>
        <CTA />
      </>
    );

  if (path === "faq")
    return (
      <>
        <Intro
          kicker="ПОМОЩЬ"
          title="Частые вопросы"
          description="Ответы про доступ, подключение каналов и работу с заказами."
        />
        <section className="mk-wrap mk-section mk-article">
          <FAQ />
          <a className="mk-text-link" href={siteUrl("support")}>
            Перейти в поддержку <ArrowRight size={17} />
          </a>
        </section>
      </>
    );

  if (path === "support")
    return (
      <>
        <Intro
          kicker="ПОМОЩЬ"
          title="Поддержка"
          description="Выберите, с чем нужна помощь. По вопросам учётной записи и прав доступа обратитесь к владельцу магазина."
        />
        <section className="mk-wrap mk-section">
          <div className="mk-grid">
            <Card
              title="Не получается войти"
              description="Проверьте, как получить логин и восстановить доступ."
              path="help/access"
              icon={Headphones}
            />
            <Card
              title="Не приходят сообщения"
              description="Проверьте настройки WhatsApp или Instagram."
              path="help/channels"
              icon={MessageCircle}
            />
            <Card
              title="Вопрос по заказу или доставке"
              description="Узнайте, как открыть ссылку отслеживания. По конкретному заказу свяжитесь с магазином по контактам на этой ссылке."
              path="help/tracking"
              icon={Truck}
            />
            <Card
              title="Другой вопрос"
              description="Посмотрите частые вопросы или откройте базу знаний."
              path="faq"
              icon={BookOpen}
            />
          </div>
        </section>
      </>
    );

  if (path === "company")
    return (
      <>
        <Intro
          kicker="КОМПАНИЯ"
          title="О Tapme"
          description="Мы помогаем бизнесу в Кыргызстане вести переписку с клиентами и заказы в одном месте. Первый продукт — Tapme Flowers, CRM для цветочных магазинов."
        />
        <section className="mk-wrap mk-section mk-article">
          <h2>С чего мы начали: Tapme Flowers</h2>
          <p>
            Цветочный заказ может начаться в WhatsApp, измениться в Instagram и
            закончиться у двери получателя. Мы собрали переписку, состав заказа,
            оплату и доставку в одном рабочем пространстве, чтобы детали
            оставались с заказом на каждом этапе.
          </p>
          <h2>Для всей команды</h2>
          <p>
            Менеджер оформляет заказ, флорист видит, что собрать, а курьер
            получает данные для доставки. Владелец может распределить доступы по
            ролям и филиалам.
          </p>
          <a className="mk-text-link" href={siteUrl("product")}>
            Посмотреть продукт <ArrowRight size={17} />
          </a>
        </section>
        <CTA />
      </>
    );

  return (
    <Intro
      kicker="TAPME"
      title="Страница не найдена"
      description={
        detail
          ? "Откройте нужный раздел с главной страницы."
          : "Проверьте адрес или вернитесь на главную."
      }
    >
      <div className="mk-actions">
        <a className="mk-btn mk-btn-dark" href={siteUrl()}>
          На главную <ArrowRight size={17} />
        </a>
      </div>
    </Intro>
  );
}

export function MarketingSite({ path }: { path: string }) {
  useEffect(() => {
    const isLegal = Object.hasOwn(legalDocuments, path);
    const title =
      (isLegal ? legalDocuments[path].title : undefined) ??
      (Object.hasOwn(titles, path) ? titles[path] : undefined) ??
      features.find(({ id }) => path === `product/${id}`)?.title ??
      solutions.find(({ id }) => path === `solutions/${id}`)?.title ??
      guides.find(({ id }) => path === `help/${id}`)?.title;
    document.title = title
      ? `${title} · Tapme`
      : "Tapme — ИИ-администратор для бизнеса в мессенджерах";
    if (isLegal && legalDocuments[path].draft) {
      const robots = document.createElement("meta");
      robots.name = "robots";
      robots.content = "noindex";
      document.head.append(robots);
      return () => robots.remove();
    }
  }, [path]);

  return (
    <div className="mk">
      <a className="mk-skip" href="#site-content">
        Перейти к содержимому
      </a>
      <Header path={path} />
      <main id="site-content" tabIndex={-1}>
        {path ? <Subpage path={path} /> : <Home />}
      </main>
      <Footer />
    </div>
  );
}
