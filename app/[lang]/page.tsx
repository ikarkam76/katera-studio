import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import { getDict, isLocale, projectImages, socialKeys, stepKeys } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);

  return (
    <main className="page home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1 className="hero-title">
            <span>{t.hero.line1}</span>
            <em>{t.hero.line2}</em>
          </h1>
          <p className="lead">{t.hero.lead}</p>
          <Button href="#work" label={t.hero.cta} />
        </div>
        <div className="hero-img img">
          <Image src="/images/beauty-salon.webp" alt={t.work.items[0][0]} fill priority sizes="(max-width: 1099px) 100vw, 716px" />
        </div>
      </section>

      <hr className="divider" />

      <section id="work" className="block">
        <SectionTitle eyebrow={t.work.eyebrow} title={t.work.title} />
        <div className="work-grid">
          {t.work.items.map(([title, category], i) => (
            <figure key={title} className="card">
              <div className="card-img img">
                <Image src={projectImages[i]} alt={title} fill sizes="(max-width: 767px) 100vw, (max-width: 1099px) 50vw, 410px" />
              </div>
              <figcaption>
                <span className="card-title">{title}</span>
                <span className="card-cat">{category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="details" className="block block-tight">
        <SectionTitle eyebrow={t.details.eyebrow} title={t.details.title} />
        <div className="gallery">
          <figure>
            <div className="gallery-img img">
              <Image src="/images/beauty-salon.webp" alt={t.details.a} fill sizes="(max-width: 1099px) 50vw, 632px" />
            </div>
            <figcaption>{t.details.a}</figcaption>
          </figure>
          <figure>
            <div className="gallery-img img">
              <Image src="/images/salon-2.webp" alt={t.details.b} fill sizes="(max-width: 1099px) 50vw, 632px" />
            </div>
            <figcaption>{t.details.b}</figcaption>
          </figure>
        </div>
        <p className="note">{t.details.note}</p>
      </section>

      <section id="expertise" className="block block-tight">
        <SectionTitle eyebrow={t.expertise.eyebrow} title={t.expertise.title} />
        <ul className="rows">
          {t.expertise.items.map((s, i) => (
            <li key={s} className="row">
              <span className="row-num">0{i + 1}</span>
              <span className="row-title">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="about">
        <SectionTitle eyebrow={t.about.eyebrow} title={t.about.title} />
        <p className="lead">{t.about.text}</p>
        <Button href={`/${lang}/contact`} label={t.about.cta} />
      </section>

      <section id="process" className="block block-tight">
        <SectionTitle eyebrow={t.process.eyebrow} title={t.process.title} />
        <ul className="rows">
          {t.process.items.map((s, i) => (
            <li key={s}>
              <Link href={`/${lang}/process/${stepKeys[i]}`} className="row row-link">
                <span className="row-num row-num-lg">0{i + 1}</span>
                <span className="row-title">{s}</span>
                <span className="row-arrow" aria-hidden>
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="block block-tight">
        <SectionTitle eyebrow={t.contactBlock.eyebrow} title={t.contactBlock.title} />
        <p className="lead">{t.contactBlock.text}</p>
        <Button href={`/${lang}/contact`} label={t.contactBlock.cta} />
      </section>

      <hr className="divider" />

      <footer className="home-footer">
        <nav className="socials" aria-label="Social">
          {socialKeys.map((k) => (
            <Link key={k} href={`/${lang}/${k}`}>
              {t.socialLabels[k]} ↗
            </Link>
          ))}
        </nav>
        <p className="copyright">© {new Date().getFullYear()} KATÉRA STUDIO</p>
      </footer>
    </main>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}
