import { motion } from "framer-motion";
import { Box, Heart, LayoutGrid } from "lucide-react";
import { Reveal, Section, useFade } from "./Section";

const POINTS = [
  [LayoutGrid, "Balanced UI", "Focused on readability and ease of use."],
  [Box, "Subtle 3D Integration", "Anatomy-inspired 3D visuals for context and engagement."],
  [Heart, "Human-Centered UX", "Turning complex metrics into meaningful actions."],
];

export default function Why() {
  const m = useFade();
  const canHover = typeof window !== "undefined"
    && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <Section id="why" kicker="Why choose us" title="Thoughtful by design.">
      <div className="why-grid">
        {POINTS.map(([Icon, title, text], index) => (
          <Reveal key={title} delay={index * 0.04}>
            <motion.article
              className="card why-card"
              whileHover={m.reduce || !canHover ? undefined : { y: -6 }}
            >
              <span className="why-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.8} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
