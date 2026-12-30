import { motion, useReducedMotion } from "framer-motion";

export function useFade() {
  const reduce = useReducedMotion();
  return {
    reduce,
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] },
    stagger: reduce ? 0 : 0.06,
  };
}

export function Reveal({ children, className = "", delay = 0 }) {
  const m = useFade();
  return (
    <motion.div
      className={className}
      initial={m.hidden}
      whileInView={m.show}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ ...m.transition, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, nav, kicker, title, lead, children, className = "" }) {
  return (
    <section id={id} data-nav={nav || undefined} className={`block ${className}`.trim()}>
      <div className="wrap">
        <Reveal>
          <div className="block-head">
            {kicker && <p className="kicker">{kicker}</p>}
            <h2>{title}</h2>
            {lead && <p className="lead">{lead}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
