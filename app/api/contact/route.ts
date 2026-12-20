import { NextResponse } from "next/server";

// Приймає заявку з форми. Зараз лише перевіряє поля й пише заявку в лог сервера.
// Щоб заявки приходили на пошту, підключіть сервіс розсилки (напр. Resend)
// у місці, позначеному TODO, і задайте змінні з .env.example.

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  const field = (k: string, max = 2000) => String(data[k] ?? "").trim().slice(0, max);
  const message = {
    name: field("name", 200),
    email: field("email", 200),
    service: field("service", 200),
    budget: field("budget", 200),
    details: field("details"),
    lang: field("lang", 5),
  };

  if (!message.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email)) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required" }, { status: 400 });
  }

  // TODO: надіслати лист, наприклад:
  // await resend.emails.send({ from: "...", to: process.env.CONTACT_TO!, subject: `New project: ${message.name}`, ... })
  console.log("New contact request", message);

  return NextResponse.json({ ok: true });
}
