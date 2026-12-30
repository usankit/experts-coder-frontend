import { motion } from "framer-motion";
import {
  AppWindow, ArrowRight, Cable, Code2, Gauge, Globe, LifeBuoy, Lightbulb, Palette, Server, ShoppingBag,
} from "lucide-react";
import { services } from "../content";
import { Section, useFade } from "./Section";

const ICONS = {
  globe: Globe,
  app: AppWindow,
  bag: ShoppingBag,
  pen: Palette,
  code: Code2,
  server: Server,
  cable: Cable,
  life: LifeBuoy,
  gauge: Gauge,
  bulb: Lightbulb,
};

export default function Services({ onEnquire }) {
  const m = useFade();
  return (
    <Section
      id="services"
      nav="Services"
      kicker="Our services"
      title="What we design, build, and look after."
      lead="Ten ways we help a business show up online and run the software behind it. Choose a starting point and we will shape the scope with you."
    >
      <motion.div
        className="cards cards-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: m.stagger } } }}
      >
        {services.map((service) => {
          const Icon = ICONS[service.icon];
          return (
            <motion.article
              key={service.title}
              className="card service"
              variants={{ hidden: m.hidden, show: { ...m.show, transition: m.transition } }}
              whileHover={m.reduce ? undefined : { y: -6 }}
            >
              <span className="icon" aria-hidden="true">{Icon && <Icon size={22} />}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <button type="button" className="text-link" onClick={() => onEnquire(service.title)}>
                Learn More <ArrowRight size={16} aria-hidden="true" />
              </button>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
