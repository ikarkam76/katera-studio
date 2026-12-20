import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { getDict, isLocale } from "@/lib/i18n";

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ContactForm lang={lang} t={getDict(lang).form} />;
}
