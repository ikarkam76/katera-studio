// Спільний каркас внутрішніх сторінок (соцмережі, етапи, форма): підпис, заголовок, лід, вміст, копірайт.

export default function SubPage({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <main className="page sub">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="sub-title">{title}</h1>
      <p className="lead">{lead}</p>
      {children}
      <footer className="sub-footer">
        <p className="copyright">© {new Date().getFullYear()} KATÉRA STUDIO</p>
      </footer>
    </main>
  );
}
