import { type ReactNode } from "react";
import { Link } from "react-router-dom";

import { GlitchImageLogo } from "@/components/GlitchImageLogo";

export function LegalShell({
  kicker,
  title,
  updated,
  children,
}: {
  kicker: string;
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <main className="record-page legal-page">
      <a className="skip-link" href="#legal-content">
        Skip to main content
      </a>
      <header className="record-nav">
        <Link aria-label="iTE home" to="/">
          <GlitchImageLogo />
        </Link>
        <div>
          <Link to="/docs">Docs</Link>
          <Link to="/support">Support</Link>
        </div>
      </header>
      <article className="legal-article" id="legal-content">
        <p className="legal-kicker">{kicker}</p>
        <h1>{title}</h1>
        {updated ? <p className="legal-updated">Last updated {updated}</p> : null}
        {children}
        <nav className="legal-crosslinks" aria-label="Legal and support documents">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/support">Support</Link>
        </nav>
      </article>
      <footer className="record-footer">
        <p>© {new Date().getFullYear()} iTE</p>
        <a href="https://kiishi.space" rel="noreferrer" target="_blank">
          Kiishi David ↗
        </a>
      </footer>
    </main>
  );
}
