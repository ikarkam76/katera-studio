"use client";

import { useState } from "react";
import Button from "@/components/Button";
import SubPage from "@/components/SubPage";
import type { Dict, Locale } from "@/lib/i18n";

type Values = { name: string; email: string; service: string; budget: string; details: string };
const empty: Values = { name: "", email: "", service: "", budget: "", details: "" };
type Status = "form" | "sending" | "success" | "error";

export default function ContactForm({ lang, t }: { lang: Locale; t: Dict["form"] }) {
  // значення зберігаються в стані, тож після помилки форма лишається заповненою
  const [values, setValues] = useState<Values>(empty);
  const [status, setStatus] = useState<Status>("form");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues({ ...values, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(empty);
      setStatus("success");
    } catch {
      setStatus("error");
    }
    window.scrollTo({ top: 0 });
  }

  if (status === "success") {
    const s = t.success;
    return (
      <SubPage eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <div className="sub-action">
          <Button variant="box" href={`/${lang}`} label={s.cta} />
        </div>
      </SubPage>
    );
  }

  if (status === "error") {
    const s = t.error;
    return (
      <SubPage eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <div className="sub-action">
          <Button variant="box" label={s.cta} onClick={() => setStatus("form")} />
        </div>
      </SubPage>
    );
  }

  return (
    <SubPage eyebrow={t.eyebrow} title={t.title} lead={t.lead}>
      <form className="form" onSubmit={submit}>
        <label className="field">
          <span>{t.name[0]}</span>
          <input value={values.name} onChange={set("name")} placeholder={t.name[1]} required autoComplete="name" />
        </label>
        <label className="field">
          <span>{t.email[0]}</span>
          <input
            type="email"
            value={values.email}
            onChange={set("email")}
            placeholder={t.email[1]}
            required
            autoComplete="email"
          />
        </label>
        <label className="field">
          <span>{t.service[0]}</span>
          <select value={values.service} onChange={set("service")} className={values.service ? "" : "is-empty"}>
            <option value="">{t.service[1]}</option>
            {t.services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t.budget[0]}</span>
          <input value={values.budget} onChange={set("budget")} placeholder={t.budget[1]} inputMode="numeric" />
        </label>
        <label className="field">
          <span>{t.details[0]}</span>
          <textarea value={values.details} onChange={set("details")} placeholder={t.details[1]} rows={1} />
        </label>
        <p className="note">{t.privacy}</p>
        <Button variant="box" type="submit" label={status === "sending" ? t.sending : t.submit} disabled={status === "sending"} />
      </form>
    </SubPage>
  );
}
