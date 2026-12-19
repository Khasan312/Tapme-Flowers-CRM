import { operator, operatorEn } from "./content";

type LegalDocument = {
  lang?: "en";
  draft?: boolean;
  title: string;
  notice: string;
  sections: { title: string; paragraphs: string[] }[];
};

// One effective date for every legal page. Set it to the day the pages go live on tapme.kg.
const effectiveRu = "19 декабря 2026 года";
const effectiveEn = "December 19, 2026";

export const legalDocuments: Record<string, LegalDocument> = {
  privacy: {
    title: "Политика конфиденциальности",
    notice: `Действует с ${effectiveRu}.`,
    sections: [
      {
        title: "Владелец сервиса",
        paragraphs: [
          `Tapme — сервис для переписки с клиентами и ведения заказов. В него входит Tapme Flowers — CRM для цветочных магазинов. Политика действует для всех продуктов на этом сайте. Магазином здесь называется любая компания, которая пользуется Tapme. Владелец сервиса — ${operator.name}, ${operator.location}, телефон ${operator.phone}. Запросы о персональных данных принимаются по адресу ${operator.privacyEmail}.`,
        ],
      },
      {
        title: "Кого касается политика",
        paragraphs: [
          "Политика охватывает владельцев магазинов, сотрудников, покупателей, получателей, собеседников в подключённых каналах и посетителей страниц отслеживания.",
          "Магазин определяет, зачем используются сведения его покупателей и получателей. Tapme технически обрабатывает эти сведения по поручению магазина. Для учётных записей, поддержки и безопасности сервиса цели определяет Tapme.",
        ],
      },
      {
        title: "Состав данных",
        paragraphs: [
          "В зависимости от функции обрабатываются учётные данные, роли и доступы, контакты покупателей и получателей, адреса и важные даты, детали заказов и оплаты, отзывы, сообщения и вложения, идентификаторы каналов и технические события.",
          "При импорте контактного файла сервер получает его для разбора. После предварительного просмотра в базу магазина сохраняются выбранные записи. Импорт контактов сам по себе не даёт согласия на рассылку.",
        ],
      },
      {
        title: "Цели обработки",
        paragraphs: [
          "Форма связи на сайте: название компании, сфера деятельности и номер WhatsApp, которые вы оставляете в форме, используются только чтобы связаться с вами о подключении. Форма работает на Google Forms, ответы хранятся в аккаунте Google владельца сервиса. Удалить заявку можно по запросу.",
          "Данные используются для входа и управления доступом, обработки заказов, работы с оплатой и доставкой, ведения переписки и истории, настройки напоминаний, поддержки и обеспечения безопасности.",
          "Магазин учитывает согласие покупателя и отказ от рекламных сообщений. Сервисные сообщения по оформленному заказу обрабатываются отдельно от продвижения.",
        ],
      },
      {
        title: "Подключённые каналы и ИИ",
        paragraphs: [
          "При подключении WhatsApp или Instagram Tapme получает сообщения, доступные вложения, статусы и идентификаторы в пределах разрешений интеграции. Meta обрабатывает данные по своим условиям. Отключение канала очищает активные секреты подключения, при этом история переписки сохраняется. Данные из WhatsApp и Instagram не продаются и не используются для рекламы, профилирования или обучения моделей ИИ.",
          "При включённой функции подготовки заказа сервис отправляет поставщику ИИ Mistral AI (Франция) текст сообщений, текущие поля заказа и сведения каталога. Модель обрабатывает запросы в дата-центрах стран ЕС и ЕАСТ. Tapme использует платный тариф Mistral с отключённым использованием данных для обучения моделей. По условиям Mistral запросы и ответы могут храниться у поставщика ограниченное время для контроля злоупотреблений. Сотрудник проверяет результат перед сохранением заказа.",
        ],
      },
      {
        title: "Доступ, хранение и передача",
        paragraphs: [
          "Доступ получают уполномоченные сотрудники магазина в пределах роли, специалисты с техническим доступом для обслуживания и поставщики, необходимые для подключённых функций.",
          "База данных, файлы (фото заказов и вложения) и резервные копии хранятся на серверах Hetzner Online GmbH в Финляндии (Европейский союз), то есть за пределами Кыргызской Республики. Если магазин подключает WhatsApp или Instagram, сообщения обрабатывает Meta по своим условиям, в том числе за пределами Кыргызской Республики. Если в рабочем пространстве включена подготовка заказа с помощью ИИ, текст переписки передаётся Mistral AI (обработка в странах ЕС и ЕАСТ). Письма на адреса @tapme.kg обрабатывает Google. Передача нужна для оказания услуг по договору с магазином. Магазин сообщает об этом своим покупателям.",
          "Данные магазина — клиенты, заказы, переписка, вложения и фото — хранятся, пока магазин пользуется сервисом. После прекращения доступа магазин в течение 30 дней может запросить выгрузку своих данных, затем они удаляются. Резервные копии базы создаются при обновлении сервиса. Копии старше 30 дней удаляются при следующем обновлении, кроме трёх последних: они сохраняются для восстановления. Обработанные технические события каналов удаляются через 30 дней. Технические журналы серверов ограничены по объёму и регулярно перезаписываются.",
        ],
      },
      {
        title: "Cookies и безопасность",
        paragraphs: [
          "CRM использует технические cookies для входа и защиты запросов. Браузер может сохранять выбранный раздел, настройки уведомлений и черновики. Очистка данных браузера может завершить сеанс и удалить локальные черновики.",
          "На сервере проверяются права и разделяется доступ магазинов и ролей. Пароли хешируются, сохранённые секреты каналов шифруются.",
          `Об уязвимости или инциденте безопасности сообщите на ${operator.securityEmail}.`,
        ],
      },
      {
        title: "Запросы о данных и удалении",
        paragraphs: [
          `Любой человек может запросить доступ к своим данным, их исправление или удаление, а также возразить против обработки. Напишите на ${operator.privacyEmail} или в магазин, которому передавали данные. Аккаунт Tapme для этого не нужен.`,
          "Ответим в течение 7 рабочих дней. Порядок и сроки удаления описаны на странице «Удаление данных».",
          "В запросе достаточно указать связанный магазин или аккаунт, контакт для поиска записи и нужное действие. Пароли, токены и платёжные реквизиты для первичного обращения не нужны.",
        ],
      },
      {
        title: "Ссылки отслеживания",
        paragraphs: [
          "Любой обладатель ссылки может увидеть номер и статус заказа, дату, интервал и способ получения, а также контакты магазина. Имя, телефон и адрес покупателя и получателя на странице не показываются. Магазин может отозвать ссылку.",
        ],
      },
      {
        title: "Изменения политики",
        paragraphs: [
          "Действующая редакция и дата её вступления в силу указаны на этой странице.",
        ],
      },
    ],
  },
  offer: {
    draft: true,
    title: "Публичная оферта",
    notice:
      "Проект условий. Стоимость, порядок оплаты и акцепта подлежат утверждению. Страница пока не принимает оплату и не заключает договор.",
    sections: [
      {
        title: "Предмет договора",
        paragraphs: [
          "Предполагается предоставление магазину доступа к рабочему пространству Tapme для ведения заказов, переписки, клиентской базы и доставки. Состав функций и ограничения определяются условиями выбранного доступа.",
        ],
      },
      {
        title: "Исполнитель и заказчик",
        paragraphs: [
          `Исполнитель — ${operator.name}. Заказчиком выступает магазин или его уполномоченный представитель. Контакты исполнителя приведены в конце документа, реквизиты для договора предоставляются магазину при подключении.`,
        ],
      },
      {
        title: "Стоимость, срок и оплата",
        paragraphs: [
          "В утверждённой редакции будут указаны цена и валюта, период доступа, способы оплаты, порядок продления и условия возврата. Эти условия должны быть доступны магазину до заключения договора.",
        ],
      },
      {
        title: "Подключение и принятие условий",
        paragraphs: [
          "Окончательная редакция определит действие, которым заказчик принимает условия, и порядок подтверждения подключения. Интерактивное демо доступно для ознакомления с интерфейсом.",
        ],
      },
      {
        title: "Обслуживание и прекращение доступа",
        paragraphs: [
          "До запуска платного доступа будут определены условия поддержки и порядок прекращения обслуживания. Сроки выгрузки и удаления данных указаны в приложении 1.",
        ],
      },
      {
        title: "Приложение 1. Обработка персональных данных: предмет и роли",
        paragraphs: [
          "Это приложение — договор поручения обработки по статье 86 Цифрового кодекса Кыргызской Республики. Магазин — держатель персональных данных своих покупателей и получателей. Исполнитель — обработчик: обрабатывает эти данные только по письменным инструкциям магазина. Инструкциями считаются эта оферта, настройки и действия магазина в CRM, а также письма магазина исполнителю.",
          "Цель: ведение заказов, оплат, доставки, переписки, клиентской базы и напоминаний магазина.",
          "Срок: пока магазин пользуется сервисом и ещё 30 дней после прекращения доступа.",
          "Категории людей: покупатели, получатели, собеседники в подключённых каналах, сотрудники магазина.",
          "Виды данных: имя, телефон, имя и идентификатор в WhatsApp или Instagram, адрес доставки, важные даты, состав и оплата заказов, отзывы, сообщения и вложения, учётные данные и роли сотрудников. Особые категории данных сервису не нужны, магазин их не вносит.",
        ],
      },
      {
        title: "Приложение 1. Обязанности исполнителя",
        paragraphs: [
          "Исполнитель ограничивает доступ к данным теми, кому он нужен для работы, и обязывает их соблюдать конфиденциальность; хранит данные магазинов раздельно на уровне прав доступа; ведёт учёт операций обработки и по запросу подтверждает магазину соблюдение этих условий.",
          "Исполнитель не продаёт данные, не использует их для своей рекламы или профилирования и не передаёт для обучения моделей ИИ.",
          "Исполнитель помогает магазину отвечать на запросы людей о доступе, исправлении и удалении данных. О запросе, который пришёл напрямую или через Meta, исполнитель сообщает магазину.",
          "Магазин заранее поручает исполнителю удалять переписку и идентификаторы WhatsApp и Instagram по запросу человека, который подтвердил, что аккаунт принадлежит ему, если закон не требует их сохранить.",
          "О несанкционированном доступе к данным магазина исполнитель сообщает ему без неоправданной задержки, не позднее 72 часов после обнаружения, и описывает, что произошло, какие данные затронуты и какие меры приняты.",
        ],
      },
      {
        title: "Приложение 1. Субобработчики и передача за пределы страны",
        paragraphs: [
          "Принимая оферту, магазин письменно соглашается на привлечение: Hetzner Online GmbH (Финляндия) — сервер, база, файлы и резервные копии; Mistral AI (Франция, обработка в странах ЕС и ЕАСТ) — подготовка черновика заказа, только если функция включена; Google — почта для обращений на адреса @tapme.kg. WhatsApp и Instagram предоставляет Meta по условиям, которые магазин принимает при подключении канала.",
          "Нового субобработчика исполнитель привлекает только после письменного согласия магазина.",
          "Данные передаются за пределы Кыргызской Республики для оказания услуг по этой оферте. Магазин сообщает покупателям о передаче и получает согласие, когда оно требуется. Пример текста: «Для оформления заказа мы используем сервис Tapme. Ваши имя, контакты, адрес и переписка хранятся на сервере в Финляндии, а сообщения WhatsApp и Instagram обрабатывает Meta. Подробнее: политика конфиденциальности Tapme».",
        ],
      },
      {
        title: "Приложение 1. Обязанности магазина и завершение обработки",
        paragraphs: [
          "Магазин обеспечивает законное основание для обработки данных, получает согласие на рекламные сообщения, прекращает их по первому отказу и соблюдает правила WhatsApp и Instagram, включая правила о запрещённых товарах и шаблонах сообщений.",
          "После прекращения доступа магазин в течение 30 дней может запросить выгрузку своих данных. Затем исполнитель удаляет их из рабочей базы и файлового хранилища. Резервные копии удаляются в порядке, описанном в политике конфиденциальности.",
        ],
      },
      {
        title: "Контакты исполнителя",
        paragraphs: [
          operator.name,
          operator.location,
          `Телефон: ${operator.phone}`,
          `Почта: ${operator.supportEmail}`,
        ],
      },
    ],
  },
  terms: {
    title: "Пользовательское соглашение",
    notice: `Действует с ${effectiveRu}.`,
    sections: [
      {
        title: "Доступ к сервису",
        paragraphs: [
          `Сервис предоставляет ${operator.name}. Вопросы по работе сервиса: ${operator.supportEmail}.`,
          "Tapme — сервис для переписки с клиентами и ведения заказов. В него входит Tapme Flowers — CRM для цветочных магазинов. Магазином здесь называется любая компания, которая пользуется Tapme. Учётную запись сотрудника создаёт владелец магазина, который назначает роль и доступ к точкам.",
        ],
      },
      {
        title: "Работа с учётной записью",
        paragraphs: [
          "Храните свои данные для входа в секрете. При утрате доступа сообщите владельцу магазина. Владелец своевременно закрывает доступ сотрудникам, которым он больше не требуется.",
        ],
      },
      {
        title: "Сообщения и данные магазина",
        paragraphs: [
          "Магазин отвечает за содержание сообщений, точность сведений о заказе, допустимость обработки данных покупателей и соблюдение правил подключённых каналов. Ссылки отслеживания передаются тем, кому они предназначены.",
        ],
      },
      {
        title: "Черновики и автоматизация",
        paragraphs: [
          "Если ИИ доступен в рабочем пространстве, он может подготовить черновик по переписке. Сотрудник проверяет состав, получателя, дату и сумму перед сохранением заказа.",
        ],
      },
      {
        title: "Конфиденциальность и условия доступа",
        paragraphs: [
          "Порядок обработки данных описан в политике конфиденциальности. Коммерческие условия будут определяться утверждённой офертой или договором с магазином.",
        ],
      },
    ],
  },
  "data-deletion": {
    title: "Удаление данных",
    notice: `Действует с ${effectiveRu}.`,
    sections: [
      {
        title: "Как отправить запрос",
        paragraphs: [
          `Напишите на ${operator.privacyEmail} с темой «Удаление данных». Аккаунт Tapme для этого не нужен, удаление бесплатное.`,
          "Укажите: название магазина, телефон WhatsApp или имя в Instagram, с которого вы писали, и что нужно удалить — всё или конкретные сведения. Не присылайте пароли, данные карты и фото паспорта.",
        ],
      },
      {
        title: "Если вы покупатель или получатель",
        paragraphs: [
          "Можно обратиться в магазин, где оформлялся заказ, или сразу в Tapme. Магазин решает, как используются данные его клиентов, поэтому мы сообщим ему о вашем запросе.",
          "Мы удалим переписку, вложения, имя, телефон, идентификаторы WhatsApp и Instagram, адреса и важные даты. Суммы и состав заказов могут остаться у магазина для учёта, но без сведений, по которым вас можно узнать.",
          "Сообщения в самих приложениях WhatsApp и Instagram хранит Meta. Удалить их можно в этих приложениях.",
        ],
      },
      {
        title: "Если вы сотрудник магазина",
        paragraphs: [
          `Владелец магазина может закрыть вам доступ в настройках CRM. Чтобы удалить данные учётной записи, напишите на ${operator.privacyEmail} и укажите логин и магазин.`,
        ],
      },
      {
        title: "Если вы владелец магазина",
        paragraphs: [
          "Отключить WhatsApp или Instagram можно в разделе «Настройки» → «Каналы». Ключи подключения будут удалены, а история переписки останется в CRM, пока вы не попросите её удалить.",
          `Чтобы удалить данные магазина полностью, напишите на ${operator.privacyEmail} с почты или телефона, указанных при подключении. Перед удалением можно запросить выгрузку.`,
        ],
      },
      {
        title: "Подтверждение и сроки",
        paragraphs: [
          "Чтобы никто не удалил данные за вас, мы попросим подтвердить номер или аккаунт: например, отправить с него короткое сообщение магазину.",
          "Ответим в течение 7 рабочих дней. После подтверждения удалим данные из рабочей базы и файлового хранилища без неоправданной задержки, не позднее 30 дней, и сообщим о результате. Если часть данных нужно сохранить по закону, объясним, какую и почему.",
          "В резервных копиях данные могут оставаться до удаления этих копий. Если базу придётся восстановить из копии, мы повторим удаление.",
        ],
      },
    ],
  },
  "en/privacy": {
    lang: "en",
    title: "Privacy Policy",
    notice: `Effective ${effectiveEn}. This is a translation of the Russian version.`,
    sections: [
      {
        title: "Who we are",
        paragraphs: [
          `Tapme is a service for customer messaging and order management. It includes Tapme Flowers, a CRM for flower shops. This policy covers all products on this website. "Shop" means any business that uses Tapme. Tapme is operated by ${operatorEn.name}, ${operatorEn.location}, phone ${operator.phone}. Send personal data requests to ${operator.privacyEmail}.`,
        ],
      },
      {
        title: "Who this policy covers",
        paragraphs: [
          "This policy covers shop owners, staff, buyers, recipients, people who message a shop through a connected channel, and visitors to order tracking pages.",
          "The shop decides why its buyers' and recipients' data is used. Tapme processes that data on the shop's behalf. Tapme decides the purposes only for user accounts, support and service security.",
        ],
      },
      {
        title: "Data we process",
        paragraphs: [
          "Depending on the features used: account details, roles and access rights, buyer and recipient contacts, addresses and important dates, order and payment details, feedback, messages and attachments, channel identifiers and technical events.",
          "When a shop imports a contact file, the server receives it for parsing. After a preview, the selected records are saved to the shop's database. Importing contacts does not in itself give consent to marketing messages.",
        ],
      },
      {
        title: "Why we process it",
        paragraphs: [
          "Website contact form: the company name, line of business and WhatsApp number you leave in the form are used only to contact you about onboarding. The form runs on Google Forms and the answers are stored in the service owner's Google account. You can ask us to delete your entry.",
          "We use data for sign-in and access control, orders, payments and delivery, messaging and its history, reminders, support and security.",
          "The shop records a buyer's consent to, or refusal of, marketing messages. Service messages about a placed order are handled separately from marketing.",
        ],
      },
      {
        title: "WhatsApp, Instagram and AI",
        paragraphs: [
          "When a shop connects WhatsApp or Instagram, Tapme receives messages, available attachments, statuses and identifiers within the permissions granted to the integration. Meta processes data under its own terms. Disconnecting a channel clears the active connection secrets; message history is kept. WhatsApp and Instagram data is not sold and is not used for advertising, profiling or training AI models.",
          "When order drafting is enabled, the service sends message text, current order fields and catalogue details to the AI provider Mistral AI (France). The model processes requests in data centres in EU and EFTA countries. Tapme uses a paid Mistral plan with the use of data for model training turned off. Under Mistral's terms, requests and responses may be stored by the provider for a limited time for abuse monitoring. A staff member checks the result before saving the order.",
        ],
      },
      {
        title: "Access, storage and transfers",
        paragraphs: [
          "Access is given to authorised shop staff within their role, specialists with technical access for maintenance, and the providers needed for connected features.",
          "The database, files (order photos and attachments) and backups are stored on servers of Hetzner Online GmbH in Finland (European Union), outside the Kyrgyz Republic. If a shop connects WhatsApp or Instagram, Meta processes messages under its own terms, including outside the Kyrgyz Republic. If AI order drafting is enabled, message text is sent to Mistral AI (processed in EU and EFTA countries). Email to @tapme.kg addresses is processed by Google. These transfers are needed to provide the service under the contract with the shop. The shop informs its buyers about them.",
          "Shop data (customers, orders, messages, attachments and photos) is kept while the shop uses the service. After access ends, the shop has 30 days to request an export, and then the data is deleted. Database backups are made when the service is updated. Backups older than 30 days are deleted at the next update, except the three most recent, which are kept for recovery. Processed technical channel events are deleted after 30 days. Server logs are limited in size and regularly overwritten.",
        ],
      },
      {
        title: "Cookies and security",
        paragraphs: [
          "The CRM uses technical cookies for sign-in and request protection. The browser may store the selected section, notification settings and drafts. Clearing browser data may end the session and delete local drafts.",
          "The server checks permissions and separates access between shops and roles. Passwords are hashed and stored channel secrets are encrypted.",
          `Report a vulnerability or security incident to ${operator.securityEmail}.`,
        ],
      },
      {
        title: "Your requests and data deletion",
        paragraphs: [
          `Anyone can ask for access to, correction of or deletion of their data, or object to its processing. Write to ${operator.privacyEmail} or to the shop you dealt with. No Tapme account is needed.`,
          "We reply within 7 business days. The steps and time limits for deletion are described on the Data Deletion page.",
        ],
      },
      {
        title: "Tracking links",
        paragraphs: [
          "Anyone with a tracking link can see the order number and status, date, time slot, delivery method and the shop's contacts. Names, phone numbers and addresses of the buyer and recipient are not shown. The shop can revoke the link.",
        ],
      },
      {
        title: "Changes to this policy",
        paragraphs: [
          "The current version and its effective date are shown on this page.",
        ],
      },
    ],
  },
  "en/data-deletion": {
    lang: "en",
    title: "Data Deletion",
    notice: `Effective ${effectiveEn}.`,
    sections: [
      {
        title: "How to request deletion",
        paragraphs: [
          `Email ${operator.privacyEmail} with the subject "Data deletion". You do not need a Tapme account, and deletion is free.`,
          "Include the shop's name, the WhatsApp number or Instagram username you wrote from, and what to delete: everything or specific details. Do not send passwords, card details or a photo of your passport.",
        ],
      },
      {
        title: "If you are a buyer or recipient",
        paragraphs: [
          "You can contact the shop that took the order or write to Tapme directly. The shop decides how its customers' data is used, so we will tell it about your request.",
          "We will delete messages, attachments, your name, phone number, WhatsApp and Instagram identifiers, addresses and important dates. The shop may keep order amounts and contents for its accounts, without details that identify you.",
          "Messages inside the WhatsApp and Instagram apps are stored by Meta. You can delete them in those apps.",
        ],
      },
      {
        title: "If you work at a shop",
        paragraphs: [
          `The shop owner can close your access in the CRM settings. To delete your account data, email ${operator.privacyEmail} with your login and the shop's name.`,
        ],
      },
      {
        title: "If you own a shop",
        paragraphs: [
          "You can disconnect WhatsApp or Instagram in the CRM under Settings → Channels («Настройки» → «Каналы»). The connection keys are deleted; message history stays in the CRM until you ask us to delete it.",
          `To delete all of your shop's data, contact ${operator.privacyEmail} from the email or phone number given when you signed up. You can request an export first.`,
        ],
      },
      {
        title: "Verification and timing",
        paragraphs: [
          "So that nobody else can delete your data, we will ask you to confirm the number or account, for example by sending the shop a short message from it.",
          "We reply within 7 business days. After confirmation we delete the data from the live database and file storage without undue delay, within 30 days at most, and tell you the result. If the law requires some data to be kept, we will explain what and why.",
          "Data may remain in backups until those backups are deleted. If the database has to be restored from a backup, we will repeat the deletion.",
        ],
      },
    ],
  },
};
