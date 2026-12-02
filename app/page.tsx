import Link from "next/link";
import HeroDemo from "./hero-demo";

export default function Home() {
  return <main className="minutes magazine-home">
    <header className="site-nav">
      <Link className="brand" href="/" aria-label="Minute to Action home"><span className="brand-icon">m/</span><span>Minute to Action</span></Link>
      <nav aria-label="Main"><a href="#method">The method</a><a href="#journal">The journal</a><Link className="button dark" href="/workspace">Open workspace <span aria-hidden="true">↗</span></Link></nav>
    </header>
    <section className="editorial-hero" aria-labelledby="hero-title">
      <div className="editorial-copy"><h1 id="hero-title">From said<br /><em>to done.</em></h1><div className="hero-bottom"><p>Keep the decisions.<br />Name the next move.<br />Leave the loose ends visible.</p><Link className="button dark" href="/workspace">Bring your notes <span aria-hidden="true">↗</span></Link></div></div>
      <HeroDemo />
    </section>
    <section className="editorial-method" id="method" aria-labelledby="method-title">
      <div className="method-heading"><h2 id="method-title">A conversation,<br /><em>with somewhere to go.</em></h2><p>Turn rough notes into editable decisions, named actions and open questions. No recording, calendar access or automatic sending.</p></div>
      <div className="method-list"><div><h3>Bring the rough notes.</h3><p>Paste the scraps, shorthand and half-finished thoughts from a real conversation.</p></div><div><h3>Make the meaning explicit.</h3><p>Review decisions, actions, owners and dates. Missing details stay missing.</p></div><div><h3>Give the work a home.</h3><p>Save the meeting, move tasks across statuses and export a useful handoff.</p></div></div>
    </section>
    <section className="journal-showcase" id="journal" aria-labelledby="journal-title">
      <div className="journal-heading"><h2 id="journal-title">Context in the journal.<br /><em>Momentum on the board.</em></h2><p>Return to the conversation or go straight to the next action. Both stay connected.</p><Link className="button dark" href="/workspace">Explore the workspace <span aria-hidden="true">↗</span></Link></div>
      <figure><img src="/workspace-preview.png" width="1440" height="1000" alt="Minute to Action workspace showing a fictional launch meeting, editable decisions, owners and next steps" loading="lazy" /><figcaption>The working journal, shown with a fictional meeting.</figcaption></figure>
    </section>
    <section className="editorial-details" aria-label="What stays in your control"><div><h2>Drafts you can change.</h2><p>AI makes a first pass. Every decision and action remains editable before you use it.</p></div><div><h2>Loose ends stay visible.</h2><p>Unknown owners and dates stay unassigned. Open questions are not quietly turned into facts.</p></div><div><h2>Your work leaves with you.</h2><p>Export a Markdown handoff or CSV action list. Guest work lasts up to 30 days in this browser.</p></div></section>
    <footer className="editorial-footer"><Link className="footer-call" href="/workspace">Less recap.<br /><em>More follow-through.</em><span aria-hidden="true">↗</span></Link><div className="footer-meta"><Link className="brand" href="/"><span className="brand-icon">m/</span>Minute to Action</Link><p>A working journal by Noel Perland.<br />Use fictional or non-sensitive notes in this public demo.</p><div><a href="#method">The method ↗</a><Link href="/workspace">Open workspace ↗</Link><a href="https://github.com/NoelPerland/minute-to-action" target="_blank" rel="noreferrer">Source & engineering notes ↗</a></div></div></footer>
  </main>;
}
