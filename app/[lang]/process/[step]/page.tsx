import { notFound } from "next/navigation";
import Button from "@/components/Button";
import SubPage from "@/components/SubPage";
import { getDict, isLocale, locales, stepKeys, type StepKey } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => stepKeys.map((step) => ({ lang, step })));
}

export default async function StepPage({ params }: { params: Promise<{ lang: string; step: string }> }) {
  const { lang, step } = await params;
  if (!isLocale(lang) || !(stepKeys as readonly string[]).includes(step)) notFound();
  const t = getDict(lang);
  const s = t.steps[step as StepKey];
  const i = stepKeys.indexOf(step as StepKey);
  // після останнього етапу кнопка веде на форму
  const next = i < stepKeys.length - 1 ? `/${lang}/process/${stepKeys[i + 1]}` : `/${lang}/contact`;

  return (
    <SubPage eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
      <div className="sub-section">
        <h2 className="sub-subtitle">{s.subtitle}</h2>
        <p className="lead">{s.text}</p>
        <Button variant="box" href={next} label={s.next} />
      </div>
    </SubPage>
  );
}
