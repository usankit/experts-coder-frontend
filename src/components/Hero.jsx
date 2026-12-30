import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { hero, trust } from "../content";
import { EnquiryForm } from "./Contact";
import { useFade } from "./Section";

export default function Hero() {
  const m = useFade();
  return (
    <section id="home" data-nav="Home" className="hero">
      <div className="wrap hero-grid">
        <motion.div initial={m.hidden} animate={m.show} transition={m.transition}>
          <p className="kicker"><span className="pulse" aria-hidden="true" />{hero.kicker}</p>
          <h1>{hero.title}</h1>
          <p className="lede">{hero.text}</p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#hero-contact-form">
              Discuss Your Project <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#projects">
              Explore Our Work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <ul className="trust">
            {trust.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </motion.div>
        <div className="hero-form">
          <EnquiryForm idp="hero-" title="Have an Idea? Let's Make It Real." button="Send Project Enquiry" />
        </div>
      </div>
      <div className="wrap">
      </div>
    </section>
  );
}

