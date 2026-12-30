import { Code2, Map, Palette, Rocket, Search, ShieldCheck } from "lucide-react";
import { steps } from "../content";
import { Reveal, Section } from "./Section";

const ICONS = { search: Search, map: Map, pen: Palette, code: Code2, shield: ShieldCheck, rocket: Rocket };

export default function Process() {
  return (
    <Section
      id="process"
      kicker="Our process"
      title="A clear path from brief to launch."
      lead="Six focused steps, with clear progress at every stage."
      className="process-block"
    >
      <div className="steps">
        {steps.map((step, index) => {
          const Icon = ICONS[step.icon];
          return (
            <Reveal key={step.title} delay={index * 0.05}>
              <article className="card step">
                <div className="step-top">
                  <span className="step-no">{String(index + 1).padStart(2, "0")}</span>
                  <span className="icon" aria-hidden="true">{Icon && <Icon size={18} />}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
