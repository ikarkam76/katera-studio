"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { localeLabels, locales, type Locale, type Dict } from "@/lib/i18n";

export default function Header({ lang, t }: { lang: Locale; t: Pick<Dict, "header" | "nav"> }) {
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);

  // закриваємо меню при переході на іншу сторінку
  useEffect(() => setOpen(false), [pathname]);

  // той самий шлях, але з іншою мовою: /en/contact -> /uk/contact
  const swap = (l: Locale) => pathname.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), `/${l}`);

  return (
    <header className="site-header">
      <div className="header-row">
        <Link href={`/${lang}`} className="wordmark" aria-label={t.header.home}>
          <span className="wordmark-name">KATÉRA</span>
          <span className="wordmark-sub">STUDIO</span>
        </Link>

        <nav className="lang" aria-label="Language">
          {locales.map((l, i) => (
            <span key={l}>
              {i > 0 && <span aria-hidden> / </span>}
              <Link
                href={swap(l)}
                hrefLang={l}
                aria-current={l === lang ? "true" : undefined}
                className={l === lang ? "is-active" : undefined}
              >
                {localeLabels[l]}
              </Link>
            </span>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? t.header.close : t.header.menu}
        </button>
      </div>

      {open && (
        <nav id="site-menu" className="menu" aria-label="Main">
          {t.nav.map((n) => (
            <Link key={n.href} href={`/${lang}${n.href}`} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
