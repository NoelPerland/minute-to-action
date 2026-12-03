import Link from "next/link";
import HeroDemo from "./hero-demo";
import ThemeToggle from "./theme-toggle";

export default function Home() {
  return (
    <main className="minutes quiet-home">
      <header className="site-nav">
        <Link className="brand" href="/">Minute to Action</Link>
        <nav aria-label="Main navigation">
          <a href="#how">How it works</a>
          <a href="#example">Example</a>
        </nav>
        <div className="site-actions">
          <ThemeToggle />
          <Link className="button accent" href="/workspace">Open workspace</Link>
        </div>
      </header>

      <section className="product-lead" aria-labelledby="hero-title">
        <h1 id="hero-title">Turn meeting notes into next steps.</h1>
        <p>Paste your notes and get a draft of the decisions, action items, and questions still open.</p>
        <Link className="button accent" href="/workspace">Start with your notes</Link>
      </section>

      <section className="how-it-works" id="how">
        <h2>How it works</h2>
        <dl>
          <div><dt>Paste your notes</dt><dd>Rough notes are fine. You can try it as a guest.</dd></div>
          <div><dt>Review the draft</dt><dd>Edit decisions and tasks. Add owners or dates when you know them.</dd></div>
          <div><dt>Follow up</dt><dd>Track tasks on the action board, or export the handoff as Markdown or CSV.</dd></div>
        </dl>
      </section>

      <section className="product-example" id="example">
        <h2>Try an example</h2>
        <HeroDemo />
      </section>

      <footer className="quiet-footer">
        <p>Built by Noel Perland. Use fictional or non-sensitive notes in the public demo.</p>
        <a href="https://github.com/NoelPerland/minute-to-action" target="_blank" rel="noreferrer">Source and build notes</a>
      </footer>
    </main>
  );
}
