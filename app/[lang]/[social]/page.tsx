import { notFound } from "next/navigation";
import Button from "@/components/Button";
import SubPage from "@/components/SubPage";
import { contacts, getDict, isLocale, locales, socialKeys, type SocialKey } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => socialKeys.map((social) => ({ lang, social })));
}

export default async function SocialPage({ params }: { params: Promise<{ lang: string; social: string }> }) {
  const { lang, social } = await params;
  if (!isLocale(lang) || !(socialKeys as readonly string[]).includes(social)) notFound();
  const t = getDict(lang);
  const p = t.socialPages[social as SocialKey];

  return (
    <SubPage eyebrow={p.eyebrow} title={p.title} lead={p.lead}>
      <ul className="sub-list">
        {t.socialPages.list.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="sub-action">
        <Button variant="box" href={contacts.socials[social as SocialKey]} external label={p.cta} />
      </div>
    </SubPage>
  );
}
