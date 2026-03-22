import Link from "next/link";
import { ReactNode } from "react";

export function SectionIntro({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      {body ? <p className="page-copy">{body}</p> : null}
    </div>
  );
}

export function PageShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const shellClassName = className
    ? `site-shell page-shell ${className}`
    : "site-shell page-shell";

  return <main className={shellClassName}>{children}</main>;
}

export function CtaRow() {
  return (
    <div className="hero-actions">
      <Link href="/programs" className="button button-solid">
        Explore Programs
      </Link>
      <Link href="/donate" className="button button-outline">
        Support the Mission
      </Link>
    </div>
  );
}
