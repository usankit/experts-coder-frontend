import { useState } from "react";
import { Braces, Code2, Cpu, Lightbulb, Palette, Sparkles } from "lucide-react";
import { about } from "../content";
import { Reveal } from "./Section";

const TECH_LABELS = [
  [Palette, "UI/UX Design"],
  [Code2, "Web Development"],
  [Lightbulb, "Innovation"],
  [Sparkles, "Creative Solutions"],
  [Cpu, "Technology"],
];

export default function About() {
  const [artUnavailable, setArtUnavailable] = useState(false);

  return (
    <section id="about" data-nav="About" className="block about-block">
      <div className="wrap">
        <div className="about-layout">
          <Reveal className="about-copy">
            <p className="kicker">{about.kicker}</p>
            <h2>{about.title}</h2>
            <p className="about-lead">{about.paragraphs[0]}</p>
            <div className="about-description">
              {about.paragraphs.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <ul className="about-values" aria-label="Our values">
              {about.values.map((value) => <li key={value}>{value}</li>)}
            </ul>
          </Reveal>

          <div className="about-visual" aria-hidden="true">
            <div className="about-visual-glow" />
            <div className="about-orbit about-orbit-one" />
            <div className="about-orbit about-orbit-two" />
            {artUnavailable
              ? (
                <div className="about-visual-fallback">
                  <div className="fallback-screen"><Braces size={46} /><span>Ideas into software</span></div>
                  <div className="fallback-base" />
                </div>
              )
              : (
                <img
                  className="about-character"
                  src="/about-developer.svg"
                  width="520"
                  height="500"
                  loading="lazy"
                  decoding="async"
                  alt=""
                  onError={() => setArtUnavailable(true)}
                />
              )}
            {TECH_LABELS.map(([Icon, label], index) => (
              <div key={label} className={`about-float about-float-${index + 1}`}>
                <Icon size={15} strokeWidth={1.8} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
