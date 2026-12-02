import Link from "next/link";
import HeroDemo from "./hero-demo";

export default function Home() {
  return (
    <main className="minutes quiet-home">
      <header className="site-nav">
        <Link className="brand" href="/" aria-label="Minute to Action home">
          <span className="brand-icon" aria-hidden="true">m/</span>
          Minute to Action
        </Link>
        <Link className="header-link" href="/workspace">Open workspace</Link>
      </header>

      <section className="product-lead" aria-labelledby="hero-title">
        <h1 id="hero-title">Turn meeting notes<br className="desktop-break" /> into next steps.</h1>
        <p>Paste your notes. Review the decisions, who owns each action, and what’s still open.</p>
        <Link className="button accent" href="/workspace">Start with your notes</Link>
      </section>

      <div className="product-example">
        <HeroDemo />
      </div>

      <section className="journal-showcase" aria-labelledby="journal-title">
        <div className="journal-heading">
          <h2 id="journal-title">A place to follow up.</h2>
          <p>Reopen a meeting to edit the draft, see tasks across meetings on the action board, or export the handoff as Markdown or CSV.</p>
        </div>
        <figure>
          <img src="/workspace-preview.png" width="1440" height="1000" alt="The workspace showing an editable launch meeting, its decisions, and an action assigned to Maya" loading="lazy" />
          <figcaption>Workspace shown with a fictional meeting.</figcaption>
        </figure>
      </section>

      <footer className="quiet-footer">
        <p>Built by Noel Perland. Use fictional or non-sensitive notes in the public demo.</p>
        <a href="https://github.com/NoelPerland/minute-to-action" target="_blank" rel="noreferrer">Source and build notes</a>
      </footer>
    </main>
  );
}
