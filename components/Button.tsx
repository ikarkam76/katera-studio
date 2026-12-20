import Link from "next/link";

type Props = {
  href?: string;
  label: string;
  /** "pill" — округла кнопка головної, "box" — прямокутна кнопка внутрішніх сторінок */
  variant?: "pill" | "box";
  external?: boolean;
  type?: "submit" | "button";
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({ href, label, variant = "pill", external, type, disabled, onClick }: Props) {
  const cls = `btn btn-${variant}`;
  const inner = (
    <>
      <span>{label}</span>
      <span aria-hidden>↗</span>
    </>
  );

  if (!href) {
    return (
      <button className={cls} type={type ?? "button"} disabled={disabled} onClick={onClick}>
        {inner}
      </button>
    );
  }
  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}
