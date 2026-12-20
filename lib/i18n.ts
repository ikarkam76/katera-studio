// Усі тексти сайту англійською та російською. Редагуйте тут.
// Англійські — з макета Figma. Російські перекладені з англійських: звірте з RU-сторінкою Figma.

export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const contacts = {
  email: "hello@katera.example", // замініть на справжні
  socials: {
    instagram: "https://instagram.com/",
    behance: "https://behance.net/",
    linkedin: "https://linkedin.com/",
  },
};

export const socialKeys = ["instagram", "behance", "linkedin"] as const;
export type SocialKey = (typeof socialKeys)[number];
export const stepKeys = ["discover", "define", "create", "deliver"] as const;
export type StepKey = (typeof stepKeys)[number];

const images = [
  "/images/beauty-salon.webp",
  "/images/dream-cafe.webp",
  "/images/kharkiv-zoo.webp",
  "/images/eco-bank.webp",
  "/images/like-at-home.webp",
  "/images/herbal-chapel.webp",
  "/images/umax.webp",
  "/images/web-visual-office.webp",
];

type Step = { eyebrow: string; title: string; lead: string; subtitle: string; text: string; next: string };
type Social = { eyebrow: string; title: string; lead: string; cta: string };

const en = {
  meta: {
    title: "KATÉRA STUDIO · Interiors, branding and web design",
    description: "Independent design studio of Kateryna Klishchenko in Canada: interiors, brand identity and websites.",
  },
  header: { menu: "Menu", close: "Close", home: "KATÉRA STUDIO — home" },
  nav: [
    { label: "Work", href: "#work" },
    { label: "Details", href: "#details" },
    { label: "Expertise", href: "#expertise" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Independent design studio",
    line1: "Beyond",
    line2: "the visual.",
    lead: "Interiors, branding and web design.",
    cta: "Explore my work",
  },
  work: {
    eyebrow: "01 / Portfolio",
    title: "Selected work.",
    items: [
      ["Beauty salon", "Interior / visualization"],
      ["Dream Café", "Interior / academic project"],
      ["Kharkiv Zoo", "Website / concept"],
      ["Eco Bank", "Mobile app / UI"],
      ["Like at Home", "Responsive web design"],
      ["Herbal Chapel", "Brand identity"],
      ["UMAX", "Logo concept"],
      ["Web Visual Office", "Interior / academic project"],
    ],
  },
  details: {
    eyebrow: "02 / Details",
    title: "Two perspectives.",
    a: "Reception",
    b: "Styling area",
    note: "Different views of one design concept.",
  },
  expertise: {
    eyebrow: "03 / Expertise",
    title: "What I create.",
    items: ["Interior design", "Graphic design & branding", "Web design", "UI/UX design"],
  },
  about: {
    eyebrow: "04 / About",
    title: "Design with intention.",
    text: "I’m Kateryna. I design interiors, brand identities and websites.",
    cta: "Let’s work together",
  },
  process: {
    eyebrow: "05 / Process",
    title: "From idea to design.",
    items: ["Discover", "Define", "Create", "Deliver"],
  },
  contactBlock: {
    eyebrow: "06 / Contact",
    title: "Let’s make it happen.",
    text: "Tell me a little about your project.",
    cta: "Start a project",
  },
  socialLabels: { instagram: "Instagram", behance: "Behance", linkedin: "LinkedIn" },
  socialPages: {
    list: ["Interior design", "Brand identity", "Web design"],
    instagram: {
      eyebrow: "Instagram",
      title: "Behind the scenes",
      lead: "I share sketches, interior details and work in progress.",
      cta: "Visit Instagram",
    },
    behance: {
      eyebrow: "Behance",
      title: "My projects",
      lead: "Explore each project from the first sketches to the final design.",
      cta: "Visit Behance",
    },
    linkedin: {
      eyebrow: "LinkedIn",
      title: "Kateryna Klishchenko",
      lead: "I’m a designer based in Canada. I work on interiors, graphics and websites.",
      cta: "Visit LinkedIn",
    },
  } as { list: string[] } & Record<SocialKey, Social>,
  steps: {
    discover: {
      eyebrow: "Discover",
      title: "Let’s talk",
      lead: "Tell me what you want to change, your budget and when you need it.",
      subtitle: "Make a plan",
      text: "We’ll pick references and agree on the scope and timeline.",
      next: "Next · Define",
    },
    define: {
      eyebrow: "Define",
      title: "Choose a style",
      lead: "I’ll gather references and suggest colours, materials or typefaces.",
      subtitle: "Review the idea",
      text: "We’ll discuss what you like and what to change.",
      next: "Next · Create",
    },
    create: {
      eyebrow: "Create",
      title: "Design the first draft",
      lead: "I’ll prepare layouts or renderings and share the first version with you.",
      subtitle: "Refine the details",
      text: "We’ll review the details and agree on the final design.",
      next: "Next · Deliver",
    },
    deliver: {
      eyebrow: "Deliver",
      title: "Prepare the files",
      lead: "I’ll put together the final design in the formats we agreed on.",
      subtitle: "What comes next",
      text: "I’ll explain how to use the files and answer your questions.",
      next: "Start a project",
    },
  } as Record<StepKey, Step>,
  form: {
    eyebrow: "Contact",
    title: "Start a project",
    lead: "Tell me a little about your idea.",
    name: ["Name", "Your name"],
    email: ["Email", "you@example.com"],
    service: ["Service", "Choose a service"],
    budget: ["Budget in CAD", "Optional"],
    details: ["Project details", "What do you need and when?"],
    services: ["Interior design", "Graphic design & branding", "Web design", "UI/UX design"],
    privacy: "I’ll only use your details to reply.",
    submit: "Send inquiry",
    sending: "Sending…",
    success: {
      eyebrow: "Success",
      title: "Thank you!",
      lead: "I received your inquiry and will reply by email.",
      cta: "Back home",
    },
    error: {
      eyebrow: "Error",
      title: "Couldn’t send inquiry",
      lead: "Your details are still in the form. Please try again.",
      cta: "Try again",
    },
  },
};

export type Dict = typeof en;

const ru: Dict = {
  meta: {
    title: "KATÉRA STUDIO · Интерьеры, брендинг и веб-дизайн",
    description: "Независимая дизайн-студия Катерины Клищенко в Канаде: интерьеры, фирменный стиль и сайты.",
  },
  header: { menu: "Меню", close: "Закрыть", home: "KATÉRA STUDIO — главная" },
  nav: [
    { label: "Работы", href: "#work" },
    { label: "Детали", href: "#details" },
    { label: "Услуги", href: "#expertise" },
    { label: "Обо мне", href: "#about" },
    { label: "Процесс", href: "#process" },
    { label: "Контакты", href: "#contact" },
  ],
  hero: {
    eyebrow: "Независимая дизайн-студия",
    line1: "Больше,",
    line2: "чем визуал.",
    lead: "Интерьеры, брендинг и веб-дизайн.",
    cta: "Смотреть работы",
  },
  work: {
    eyebrow: "01 / Портфолио",
    title: "Избранные работы.",
    items: [
      ["Салон красоты", "Интерьер / визуализация"],
      ["Кафе мечты", "Интерьер / учебный проект"],
      ["Харьковский зоопарк", "Сайт / концепт"],
      ["Eco Bank", "Мобильное приложение / UI"],
      ["Like at Home", "Адаптивный веб-дизайн"],
      ["Herbal Chapel", "Фирменный стиль"],
      ["UMAX", "Концепт логотипа"],
      ["Офис Web Visual", "Интерьер / учебный проект"],
    ],
  },
  details: {
    eyebrow: "02 / Детали",
    title: "Два ракурса.",
    a: "Ресепшн",
    b: "Зона укладки",
    note: "Разные виды одной дизайн-концепции.",
  },
  expertise: {
    eyebrow: "03 / Услуги",
    title: "Что я создаю.",
    items: ["Дизайн интерьера", "Графический дизайн и брендинг", "Веб-дизайн", "UI/UX-дизайн"],
  },
  about: {
    eyebrow: "04 / Обо мне",
    title: "Дизайн со смыслом.",
    text: "Я Катерина. Проектирую интерьеры, фирменные стили и сайты.",
    cta: "Давайте работать вместе",
  },
  process: {
    eyebrow: "05 / Процесс",
    title: "От идеи к дизайну.",
    items: ["Знакомство", "Концепция", "Создание", "Передача"],
  },
  contactBlock: {
    eyebrow: "06 / Контакты",
    title: "Воплотим идею вместе.",
    text: "Расскажите немного о своём проекте.",
    cta: "Обсудить проект",
  },
  socialLabels: { instagram: "Instagram", behance: "Behance", linkedin: "LinkedIn" },
  socialPages: {
    list: ["Дизайн интерьера", "Фирменный стиль", "Веб-дизайн"],
    instagram: {
      eyebrow: "Instagram",
      title: "За кадром",
      lead: "Делюсь эскизами, деталями интерьеров и работой в процессе.",
      cta: "Перейти в Instagram",
    },
    behance: {
      eyebrow: "Behance",
      title: "Мои проекты",
      lead: "Каждый проект — от первых эскизов до финального дизайна.",
      cta: "Перейти на Behance",
    },
    linkedin: {
      eyebrow: "LinkedIn",
      title: "Катерина Клищенко",
      lead: "Я дизайнер из Канады. Работаю с интерьерами, графикой и сайтами.",
      cta: "Перейти в LinkedIn",
    },
  },
  steps: {
    discover: {
      eyebrow: "Знакомство",
      title: "Поговорим",
      lead: "Расскажите, что хотите изменить, какой у вас бюджет и сроки.",
      subtitle: "Составим план",
      text: "Подберём референсы и согласуем объём работ и сроки.",
      next: "Далее · Концепция",
    },
    define: {
      eyebrow: "Концепция",
      title: "Выбор стиля",
      lead: "Соберу референсы и предложу цвета, материалы или шрифты.",
      subtitle: "Обсуждение идеи",
      text: "Обсудим, что вам нравится и что стоит изменить.",
      next: "Далее · Создание",
    },
    create: {
      eyebrow: "Создание",
      title: "Первый вариант",
      lead: "Подготовлю планировки или визуализации и покажу первую версию.",
      subtitle: "Доработка деталей",
      text: "Проверим детали и утвердим финальный дизайн.",
      next: "Далее · Передача",
    },
    deliver: {
      eyebrow: "Передача",
      title: "Подготовка файлов",
      lead: "Соберу финальный дизайн в согласованных форматах.",
      subtitle: "Что дальше",
      text: "Объясню, как пользоваться файлами, и отвечу на вопросы.",
      next: "Обсудить проект",
    },
  },
  form: {
    eyebrow: "Контакты",
    title: "Обсудить проект",
    lead: "Расскажите немного о своей идее.",
    name: ["Имя", "Ваше имя"],
    email: ["Email", "you@example.com"],
    service: ["Услуга", "Выберите услугу"],
    budget: ["Бюджет в CAD", "Необязательно"],
    details: ["О проекте", "Что нужно сделать и к какому сроку?"],
    services: ["Дизайн интерьера", "Графический дизайн и брендинг", "Веб-дизайн", "UI/UX-дизайн"],
    privacy: "Ваши данные нужны только для ответа.",
    submit: "Отправить заявку",
    sending: "Отправка…",
    success: {
      eyebrow: "Отправлено",
      title: "Спасибо!",
      lead: "Я получила вашу заявку и отвечу по email.",
      cta: "На главную",
    },
    error: {
      eyebrow: "Ошибка",
      title: "Не удалось отправить заявку",
      lead: "Ваши данные остались в форме. Попробуйте ещё раз.",
      cta: "Попробовать снова",
    },
  },
};

const dicts: Record<Locale, Dict> = { en, ru };
export const getDict = (l: Locale) => dicts[l];
export const projectImages = images;
