import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { api } from "./api";
import { products, seo } from "./content";
import About from "./components/About";
import Effects from "./components/Effects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Technologies from "./components/Technologies";
import Why from "./components/Why";
import { Section } from "./components/Section";

export default function Site() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [preset, setPreset] = useState("");
  const [project, setProject] = useState(null);

  const clearPreset = useCallback(() => setPreset(""), []);

  useEffect(() => {
    document.title = seo.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", seo.description);
    const keywords = document.querySelector('meta[name="keywords"]');
    if (keywords) keywords.setAttribute("content", seo.keywords);
  }, []);

  useEffect(() => {
    let id = localStorage.getItem("ec_id");
    if (!id) localStorage.setItem("ec_id", id = Math.random().toString(36).slice(2) + Date.now());
    api("/api/visit", { visitor: id, path: location.pathname, referrer: document.referrer.slice(0, 300) }).catch(() => {});
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.dataset.nav)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    document.querySelectorAll("[data-nav]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("nav-open");
    };
  }, [menuOpen]);

  function enquire(service) {
    setPreset(service || "");
    setMenuOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("service")?.focus(), 450);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        <Effects />
        <a className="skip" href="#main">Skip to content</a>
        <Navbar active={active} open={menuOpen} setOpen={setMenuOpen} />
        <main id="main">
          <Hero />
          <Technologies />
          <About />
          <Services onEnquire={enquire} />
          <Process />
          <Projects active={project} setActive={setProject} onEnquire={enquire} />
          {products.length > 0 && (
            <Section id="products" kicker="Products" title="Products in progress.">
              <div className="cards cards-2">
                {products.map((item) => (
                  <article key={item.name} className="card">
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                    {item.status && <p>{item.status}</p>}
                    {item.link && <a href={item.link}>View product</a>}
                  </article>
                ))}
              </div>
            </Section>
          )}
          <Why />
          <Contact preset={preset} onPresetUsed={clearPreset} />
        </main>
        <Footer onEnquire={enquire} />
      </div>
    </MotionConfig>
  );
}
