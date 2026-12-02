"use client";
import { useState } from "react";

const results = [
  { label: "Decision", text: "Publish the landing page first.", detail: "Agreed in the notes" },
  { label: "Action", text: "Finish mobile navigation.", detail: "Maya · Friday" },
  { label: "Open question", text: "When should the blog launch?", detail: "No owner or date agreed" },
];

export default function HeroDemo() {
  const [active, setActive] = useState(0);
  return <div className="transform-demo" aria-label="Interactive example of notes becoming a plan">
    <div className="demo-source"><h2>The conversation</h2><p>“Let’s <mark data-active={active === 0}>publish the landing page first</mark>. <mark data-active={active === 1}>Maya can finish navigation by Friday</mark>. We still need <mark data-active={active === 2}>a decision on the blog</mark>.”</p></div>
    <div className="demo-result"><div className="demo-tabs" aria-label="Explore structured output">{results.map((item, index) => <button type="button" key={item.label} aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>)}</div><div className="demo-result-body" key={active} aria-live="polite"><strong>{results[active].text}</strong><p>{results[active].detail}</p></div></div>
    <p className="demo-disclaimer">Interactive example, not live AI. Try each label to see what comes out of the notes. Process your own notes in the workspace.</p>
  </div>;
}
