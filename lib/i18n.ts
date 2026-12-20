// Усі тексти сайту англійською та українською. Редагуйте тут.
// Англійські — з макета Figma, українські перекладені з них.

export const locales = ["en", "uk"] as const;
// як мова підписана в перемикачі
export const localeLabels: Record<Locale, string> = { en: "EN", uk: "UA" };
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

const uk: Dict = {
  meta: {
    title: "KATÉRA STUDIO · Інтер’єри, брендинг і вебдизайн",
    description: "Незалежна дизайн-студія Катерини Кліщенко в Канаді: інтер’єри, фірмовий стиль і сайти.",
  },
  header: { menu: "Меню", close: "Закрити", home: "KATÉRA STUDIO — головна" },
  nav: [
    { label: "Роботи", href: "#work" },
    { label: "Деталі", href: "#details" },
    { label: "Послуги", href: "#expertise" },
    { label: "Про мене", href: "#about" },
    { label: "Процес", href: "#process" },
    { label: "Контакти", href: "#contact" },
  ],
  hero: {
    eyebrow: "Незалежна дизайн-студія",
    line1: "Більше,",
    line2: "ніж візуал.",
    lead: "Інтер’єри, брендинг і вебдизайн.",
    cta: "Переглянути роботи",
  },
  work: {
    eyebrow: "01 / Портфоліо",
    title: "Вибрані роботи.",
    items: [
      ["Салон краси", "Інтер’єр / візуалізація"],
      ["Кафе мрії", "Інтер’єр / навчальний проєкт"],
      ["Харківський зоопарк", "Сайт / концепт"],
      ["Eco Bank", "Мобільний застосунок / UI"],
      ["Like at Home", "Адаптивний вебдизайн"],
      ["Herbal Chapel", "Фірмовий стиль"],
      ["UMAX", "Концепт логотипа"],
      ["Офіс Web Visual", "Інтер’єр / навчальний проєкт"],
    ],
  },
  details: {
    eyebrow: "02 / Деталі",
    title: "Два ракурси.",
    a: "Рецепція",
    b: "Зона укладання",
    note: "Різні види однієї дизайн-концепції.",
  },
  expertise: {
    eyebrow: "03 / Послуги",
    title: "Що я створюю.",
    items: ["Дизайн інтер’єру", "Графічний дизайн і брендинг", "Вебдизайн", "UI/UX-дизайн"],
  },
  about: {
    eyebrow: "04 / Про мене",
    title: "Дизайн зі змістом.",
    text: "Я Катерина. Проєктую інтер’єри, фірмові стилі та сайти.",
    cta: "Працюймо разом",
  },
  process: {
    eyebrow: "05 / Процес",
    title: "Від ідеї до дизайну.",
    items: ["Знайомство", "Концепція", "Створення", "Передача"],
  },
  contactBlock: {
    eyebrow: "06 / Контакти",
    title: "Втілимо ідею разом.",
    text: "Розкажіть трохи про свій проєкт.",
    cta: "Обговорити проєкт",
  },
  socialLabels: { instagram: "Instagram", behance: "Behance", linkedin: "LinkedIn" },
  socialPages: {
    list: ["Дизайн інтер’єру", "Фірмовий стиль", "Вебдизайн"],
    instagram: {
      eyebrow: "Instagram",
      title: "За кадром",
      lead: "Ділюся ескізами, деталями інтер’єрів і роботою в процесі.",
      cta: "Перейти в Instagram",
    },
    behance: {
      eyebrow: "Behance",
      title: "Мої проєкти",
      lead: "Кожен проєкт — від перших ескізів до фінального дизайну.",
      cta: "Перейти на Behance",
    },
    linkedin: {
      eyebrow: "LinkedIn",
      title: "Катерина Кліщенко",
      lead: "Я дизайнерка з Канади. Працюю з інтер’єрами, графікою та сайтами.",
      cta: "Перейти в LinkedIn",
    },
  },
  steps: {
    discover: {
      eyebrow: "Знайомство",
      title: "Поговорімо",
      lead: "Розкажіть, що хочете змінити, який у вас бюджет і терміни.",
      subtitle: "Складемо план",
      text: "Доберемо референси й погодимо обсяг робіт і терміни.",
      next: "Далі · Концепція",
    },
    define: {
      eyebrow: "Концепція",
      title: "Вибір стилю",
      lead: "Зберу референси й запропоную кольори, матеріали або шрифти.",
      subtitle: "Обговорення ідеї",
      text: "Обговоримо, що вам подобається і що варто змінити.",
      next: "Далі · Створення",
    },
    create: {
      eyebrow: "Створення",
      title: "Перший варіант",
      lead: "Підготую планування або візуалізації й покажу першу версію.",
      subtitle: "Доопрацювання деталей",
      text: "Перевіримо деталі й затвердимо фінальний дизайн.",
      next: "Далі · Передача",
    },
    deliver: {
      eyebrow: "Передача",
      title: "Підготовка файлів",
      lead: "Зберу фінальний дизайн в узгоджених форматах.",
      subtitle: "Що далі",
      text: "Поясню, як користуватися файлами, і відповім на запитання.",
      next: "Обговорити проєкт",
    },
  },
  form: {
    eyebrow: "Контакти",
    title: "Обговорити проєкт",
    lead: "Розкажіть трохи про свою ідею.",
    name: ["Ім’я", "Ваше ім’я"],
    email: ["Email", "you@example.com"],
    service: ["Послуга", "Оберіть послугу"],
    budget: ["Бюджет у CAD", "Необов’язково"],
    details: ["Про проєкт", "Що потрібно зробити і до якого терміну?"],
    services: ["Дизайн інтер’єру", "Графічний дизайн і брендинг", "Вебдизайн", "UI/UX-дизайн"],
    privacy: "Ваші дані потрібні лише для відповіді.",
    submit: "Надіслати заявку",
    sending: "Надсилання…",
    success: {
      eyebrow: "Надіслано",
      title: "Дякую!",
      lead: "Я отримала вашу заявку й відповім на email.",
      cta: "На головну",
    },
    error: {
      eyebrow: "Помилка",
      title: "Не вдалося надіслати заявку",
      lead: "Ваші дані залишилися у формі. Спробуйте ще раз.",
      cta: "Спробувати знову",
    },
  },
};

const dicts: Record<Locale, Dict> = { en, uk };
export const getDict = (l: Locale) => dicts[l];
export const projectImages = images;
