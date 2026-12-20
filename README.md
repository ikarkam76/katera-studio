# KATÉRA STUDIO — сайт-візитка (Next.js, EN/RU)

Зроблено за макетом Figma «KATÉRA STUDIO — Portfolio | White · EN – RU».

## Запуск на macOS

Потрібен Node.js 20.9+ (`node -v`).

```bash
cd katera-studio
npm install
npm run dev        # http://localhost:3000 → відкриється /en
```

Продакшн-збірка: `npm run build && npm start`.

## Сторінки

| Адреса | Що це |
|---|---|
| `/en`, `/ru` | Головна |
| `/en/instagram`, `/behance`, `/linkedin` | Сторінки соцмереж (кнопка веде на профіль) |
| `/en/process/discover` … `/deliver` | Етапи роботи, кнопка «Next» веде на наступний |
| `/en/contact` | Форма заявки; після відправки показує «Thank you!» або «Couldn’t send inquiry» |

Перемикач EN / RU у шапці відкриває ту саму сторінку іншою мовою. Шапка закріплена вгорі.

## Що де міняти

| Що | Де |
|---|---|
| Усі тексти обох мов, посилання на соцмережі, email | `lib/i18n.ts` |
| Фото | `public/images/` |
| Кольори, шрифти, відступи | `app/globals.css` (змінні в `:root`) |
| Шрифти Google (Cormorant Garamond + Manrope) | `app/[lang]/layout.tsx` |
| Обробка форми | `app/api/contact/route.ts` |

## Перед публікацією

- Російські тексти перекладені з англійської версії макета. Звірте їх із RU-сторінкою Figma.
- Фото — демонстраційні з першого макета. «Two perspectives» має показувати два різні фото салону,
  зараз друге — це кадрування першого (`public/images/salon-2.webp`).
- Замініть посилання соцмереж, email і домен (`metadataBase` у `app/[lang]/layout.tsx`).
- Форма поки пише заявку в лог сервера. Щоб листи приходили на пошту, підключіть сервіс розсилки
  (наприклад, Resend) у місці з `TODO` в `app/api/contact/route.ts`.

## Деплой

Найпростіше — Vercel: залийте папку в GitHub і імпортуйте репозиторій на vercel.com.
